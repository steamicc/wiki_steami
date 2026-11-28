---
title: Entrées et sorties
sidebar_position: 5.3
---

import EssayerExemple from '@site/src/components/EssayerExemple';

# Entrées et sorties

Les croquis de cette page viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), où chacun est compilé pour la STeaMi. Ils y sont republiés sous licence GPL-3.0. Le bouton **Téléverser** sous un croquis envoie sur la carte le programme compilé. Chaque programme affiche ses mesures dans le moniteur série, à 115200 bauds.

Avant de commencer, installer la bibliothèque STeaMi : voir [Avant de commencer](./capteurs#avant-de-commencer) sur la page Capteurs.

## Boutons et D-PAD

```cpp file=.external/arduino-steami-sample/examples/CAPTEURS/Boutons/Boutons.ino

```

<EssayerExemple id="CAPTEURS/Boutons" source="sample" />

`SteamiButtons` lit les sept boutons de la carte : `SteamiButton::A`, `B` et `MENU`, reliés au microcontrôleur, et les quatre flèches du D-PAD, `UP`, `DOWN`, `LEFT` et `RIGHT`, reliées à l'extenseur MCP23009E.

| Méthode               | Rôle                                                                                                                                                                                       |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `isPressed(bouton)`   | `true` tant que le bouton est enfoncé                                                                                                                                                      |
| `wasPressed(bouton)`  | `true` une fois par appui : l'appui est consommé, l'appel suivant renvoie `false` jusqu'au prochain appui                                                                                  |
| `wasReleased(bouton)` | de même, `true` une fois par relâchement                                                                                                                                                   |
| `getPresses(bouton)`  | le nombre d'appuis depuis le `getPresses()` précédent pour ce bouton (ou depuis `begin()`), et remet ce compte à 0 ; il plafonne à 255, comme `get_presses()` sur la carte micro:bit       |
| `waitForPress()`      | attend, sans limite, un nouvel appui et renvoie le bouton ; `waitForPress(3000)` renvoie `SteamiButton::NONE` après 3 secondes sans appui. Les appuis faits avant l'appel ne comptent pas. |

Si l'extenseur du D-PAD ne répond pas, `begin()` renvoie `false` avec le message `E10`, mais A, B et MENU fonctionnent quand même ; les flèches restent alors relâchées.

`wasPressed()` et `wasReleased()` sont des drapeaux : plusieurs appuis entre deux appels n'en donnent qu'un. `getPresses()` compte chaque appui, indépendamment de `wasPressed()` et de `waitForPress()`. Un bouton déjà enfoncé au démarrage du programme ne compte pas comme un appui.

Un contact mécanique rebondit : pendant quelques millisecondes, il s'ouvre et se ferme plusieurs fois. La bibliothèque prend un changement tout de suite, puis ignore les rebonds des 20 ms qui suivent, si bien qu'un appui ne compte qu'une fois.

L'exemple [**STeaMi → STEAMI_BOARD → Buttons**](./exemples/steami-board#buttons) affiche chaque appui et chaque relâchement des sept boutons.

### Les appuis brefs entre deux appels

Un croquis ne lit pas toujours les boutons à temps : il dessine sur l'écran, attend une mesure, ou fait un `delay()`. Depuis la v0.46.7 de la bibliothèque (PR [#322](https://github.com/steamicc/arduino-steami-lib/pull/322) d'arduino-steami-lib, arrivée en v0.46.0 pour A, B et MENU, puis [#346](https://github.com/steamicc/arduino-steami-lib/pull/346), en v0.46.7, pour `getPresses()` et le D-PAD), `SteamiButtons` retrouve quand même, à l'appel suivant, un appui bref fait entre deux appels, quel que soit le temps écoulé :

- **A, B et MENU** : `begin()` met une interruption sur les deux fronts de chaque broche, qui fait l'anti-rebond au moment du front. Un appui bref donne, à l'appel suivant, `wasPressed()` et `wasReleased()` à `true`, et `isPressed()` à `false`. `getPresses()` compte chacun des appuis faits entre deux appels.
- **D-PAD** : l'extenseur n'a pas d'interruption vers le microcontrôleur (sa broche `INT_EXPANDER`, PB0, partage la ligne d'interruption EXTI 0 avec MENU, PA0). Chaque appel lit le registre de capture de l'extenseur, qui garde le premier changement arrivé depuis la lecture précédente. Quand une lecture trouve un changement, l'appel relit l'extenseur 20 ms plus tard et ne garde que le niveau d'alors, pour ignorer les rebonds : cet appel dure 20 ms de plus, 40 ms au plus. Un appui bref sur une flèche donne alors la même chose que sur A. En revanche, **deux appuis sur les flèches entre deux lectures n'en donnent qu'un** : l'extenseur ne garde que le premier changement.

Ce croquis lit les boutons une seule fois par seconde. Pendant chaque seconde, taper plusieurs fois sur A, puis sur UP :

```cpp sample=BOUTONS/AppuisBoucleLente
#include <SteamiButtons.h>

SteamiButtons boutons;

void setup() {
  Serial.begin(115200);
  boutons.begin();
  Serial.println("Taper plusieurs fois sur A ou sur UP");
}

void loop() {
  delay(1000);  // une boucle lente : la carte fait autre chose pendant ce temps
  uint8_t a = boutons.getPresses(SteamiButton::A);
  uint8_t haut = boutons.getPresses(SteamiButton::UP);
  Serial.print("A : ");
  Serial.print(a);
  Serial.print(" appui(s), UP : ");
  Serial.print(haut);
  Serial.println(" appui(s)");
}
```

Chaque ligne donne tous les appuis sur A de la seconde écoulée, mais au plus un appui sur UP : un croquis qui doit compter les appuis rapides sur une flèche lit les boutons souvent, toutes les 5 ms par exemple, comme le premier croquis de cette page.

Avec plusieurs objets `SteamiButtons` dans un même croquis, les appuis brefs faits entre deux appels vont à celui qui a été démarré ou appelé en dernier. Un seul objet suffit, partagé par tout le croquis.

Un croquis qui met sa propre interruption (`attachInterrupt()`) sur `A_BUTTON`, `B_BUTTON` ou `MENU_BUTTON`, ou sur une autre broche de la même ligne EXTI (0 pour MENU, 7 pour A, 8 pour B), remplace celle de `SteamiButtons` : ce bouton n'est alors lu qu'à chaque appel. Avec le cœur STM32duino 3.1, un `detachInterrupt()` sur une broche des lignes EXTI 5 à 9 (P1, P2, P7, P10, P12, les broches Jacdac) coupe aussi les interruptions de A et de B, jusqu'au `attachInterrupt()` suivant.

### Le D-PAD et les callbacks de l'extenseur

À partir de la v0.47.0 de la bibliothèque (PR [#348](https://github.com/steamicc/arduino-steami-lib/pull/348) d'arduino-steami-lib), `SteamiButtons` suit les quatre flèches avec `watchChanges()`, une méthode du driver MCP23009E : un suivi que les callbacks du croquis ne remplacent pas. Le croquis peut donc enregistrer ses propres callbacks sur une flèche, avec `interruptOnFalling()` (appui), `interruptOnRising()` (relâchement) ou `interruptOnChange()` (les deux) de l'extenseur partagé `Steami.mcp23009e()`, sans gêner `SteamiButtons`. Les numéros des flèches sont dans `SteamiMCP23009E_const.h` : `MCP23009_BTN_UP` (GP7), `MCP23009_BTN_DOWN` (GP5), `MCP23009_BTN_LEFT` (GP6) et `MCP23009_BTN_RIGHT` (GP4).

```cpp
// À partir de la v0.47.0 : un compteur global, et dans setup(), après boutons.begin() :
uint32_t appuisHaut = 0;
if (SteamiMCP23009E* e = Steami.mcp23009e()) {  // nullptr si l'extenseur ne répond pas
  e->interruptOnFalling(MCP23009_BTN_UP, [] { appuisHaut++; });
}
```

Sans interruption vers le microcontrôleur, ces callbacks sont appelés pendant les appels de `SteamiButtons` (ou d'un `poll()` de l'extenseur) : la boucle du croquis doit continuer à lire les boutons.

Le callback voit les mêmes appuis que `wasPressed()`, mais sans anti-rebond : il est appelé à chaque passage à 0 que trouve une lecture de l'extenseur, et un rebond de la flèche peut l'appeler une fois de plus. Le nombre du callback peut donc dépasser celui de `SteamiButtons`. Pour compter les appuis, préférer `wasPressed()` ou `getPresses()`. `disableInterrupt()` retire seulement les callbacks du croquis : `SteamiButtons` continue à suivre la flèche. Après un `reset()` de l'extenseur, ou un `powerOn()` qui suit un `powerOff()`, l'appel suivant de `SteamiButtons` remet en place le suivi des flèches (tant que l'extenseur est éteint, elles sont lues relâchées).

Avant la v0.47.0, `SteamiButtons` suit les flèches avec des callbacks `interruptOnChange()` ordinaires : un `interruptOnChange()` (ou un `MCP23009Pin::irq()`) du croquis sur une flèche les remplace, un `disableInterrupt()` les retire, un `reset()` ou un `powerOff()` de l'extenseur les retire des quatre flèches, et la flèche concernée ne répond plus à `SteamiButtons`.

### Avec le driver MCP23009E

Les boutons A, B et MENU se lisent aussi avec `digitalRead()`, sans bibliothèque (voir [Premiers programmes](./premiers-programmes)). Les quatre boutons directionnels passent par le circuit d'extension MCP23009E, présent sur toutes les releases. Driver : bibliothèque STeaMi.

```cpp file=.external/arduino-steami-sample/examples/CAPTEURS/BoutonsDriverMcp23009e/BoutonsDriverMcp23009e.ino

```

<EssayerExemple id="CAPTEURS/BoutonsDriverMcp23009e" source="sample" />

Ce programme lit le niveau des broches : il affiche le nom d'un bouton tant qu'il reste enfoncé, sans anti-rebond. Pour compter chaque appui une seule fois, utiliser `SteamiButtons`.

La bibliothèque fournit aussi des jeux prêts à téléverser, dans **STeaMi → MCP23009E** : **SimonGame**, **ReactionTimer**, **MorseCode** et **MusicPlayer**.

Exemples à essayer sur la carte : [Exemples MCP23009E](./exemples/mcp23009e).
