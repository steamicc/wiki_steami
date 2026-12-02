---
title: Entrées et sorties
sidebar_position: 5.3
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore frequence duree melodie -->

# Entrées et sorties

Les croquis de cette page viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), où chacun est compilé pour la STeaMi. Ils y sont republiés sous licence GPL-3.0. Le bouton **Téléverser** sous un croquis envoie sur la carte le programme compilé. Chaque programme affiche ses mesures dans le moniteur série, à 115200 bauds.

Avant de commencer, installer la bibliothèque STeaMi : voir [Avant de commencer](./capteurs#avant-de-commencer) sur la page Capteurs.

Cette page présente les entrées et les sorties de la carte : les sept boutons, la LED RGB, le buzzer, les pads pour pinces crocodile de l'extenseur et les broches du connecteur edge, en entrée, en sortie, en entrée analogique et en PWM. Les boutons, les LEDs, le buzzer, les pads et le connecteur edge sont câblés de la même façon sur les trois releases (voir [Révisions de la carte](/docs/hardware/revisions)) : les programmes de cette page tournent tels quels sur la V1a, la V1b et la V1c. Les noms de broches (`P0`, `LED_RED`, `SPEAKER`…) viennent de la variante STeaMi du cœur STM32duino. Le même contenu existe en [MicroPython](../micropython/io).

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Boutons et D-PAD

```cpp file=.external/arduino-steami-sample/examples/io/boutons/boutons.ino

```

<EssayerExemple id="io/boutons" source="sample" />

`SteamiButtons` lit les sept boutons de la carte : `SteamiButton::A`, `B` et `MENU`, reliés au microcontrôleur, et les quatre flèches du D-PAD, `UP`, `DOWN`, `LEFT` et `RIGHT`, reliées à l'extenseur MCP23009E.

| Méthode               | Rôle                                                                                                                                                                                                                                |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `isPressed(bouton)`   | `true` tant que le bouton est enfoncé                                                                                                                                                                                               |
| `wasPressed(bouton)`  | `true` une fois par appui : l'appui est consommé, l'appel suivant renvoie `false` jusqu'au prochain appui                                                                                                                           |
| `wasReleased(bouton)` | de même, `true` une fois par relâchement                                                                                                                                                                                            |
| `getPresses(bouton)`  | le nombre d'appuis depuis le `getPresses()` précédent pour ce bouton, et remet ce compte à 0 (un appui fait entre `begin()` et le premier appel n'est pas compté) ; il plafonne à 255, comme `get_presses()` sur la carte micro:bit |
| `waitForPress()`      | attend, sans limite, un nouvel appui et renvoie le bouton ; `waitForPress(3000)` renvoie `SteamiButton::NONE` après 3 secondes sans appui. Les appuis faits avant l'appel ne comptent pas.                                          |

Si l'extenseur du D-PAD ne répond pas, `begin()` renvoie `false` avec le message `E10`, mais A, B et MENU fonctionnent quand même ; les flèches restent alors relâchées.

`wasPressed()` et `wasReleased()` sont des drapeaux : plusieurs appuis entre deux appels n'en donnent qu'un. `getPresses()` compte chaque appui, indépendamment de `wasPressed()` et de `waitForPress()`. Un bouton déjà enfoncé au démarrage du programme ne compte pas comme un appui.

Un contact mécanique rebondit : pendant quelques millisecondes, il s'ouvre et se ferme plusieurs fois. La bibliothèque prend un changement tout de suite, puis ignore les rebonds des 20 ms qui suivent, si bien qu'un appui ne compte qu'une fois.

L'exemple [**STeaMi → STEAMI_BOARD → Buttons**](./exemples/steami-board#buttons) affiche chaque appui et chaque relâchement des sept boutons.

### Attendre un appui

`waitForPress()` attend un nouvel appui sur l'un des sept boutons et renvoie son identifiant. Les appuis faits avant l'appel sont oubliés, et un bouton déjà enfoncé doit d'abord être relâché. Ce programme s'arrête après 10 secondes sans appui, ou sur MENU :

```cpp sample=io/attendre-un-appui
#include <SteamiButtons.h>

SteamiButtons boutons;

const SteamiButton liste[] = {SteamiButton::A, SteamiButton::B, SteamiButton::MENU,
                              SteamiButton::UP, SteamiButton::DOWN,
                              SteamiButton::LEFT, SteamiButton::RIGHT};
const char* noms[] = {"A", "B", "MENU", "HAUT", "BAS", "GAUCHE", "DROITE"};

void setup() {
  Serial.begin(115200);
  boutons.begin();
  Serial.println("Appuyer sur un bouton (MENU pour finir)");
}

void loop() {
  SteamiButton bouton = boutons.waitForPress(10000);
  if (bouton == SteamiButton::NONE) {
    Serial.println("Aucun appui depuis 10 s : fin");
    while (true) {
      delay(1000);
    }
  }
  for (uint8_t i = 0; i < 7; i++) {
    if (bouton == liste[i]) {
      Serial.print("Bouton ");
      Serial.println(noms[i]);
    }
  }
  if (bouton == SteamiButton::MENU) {
    Serial.println("MENU : fin");
    while (true) {
      delay(1000);
    }
  }
}
```

Au bout du délai, `waitForPress(10000)` renvoie `SteamiButton::NONE`.

### Les appuis brefs entre deux appels

Un croquis ne lit pas toujours les boutons à temps : il dessine sur l'écran, attend une mesure, ou fait un `delay()`. Depuis la v0.46.7 de la bibliothèque (PR [#322](https://github.com/steamicc/arduino-steami-lib/pull/322) d'arduino-steami-lib, arrivée en v0.46.0 pour A, B et MENU, puis [#346](https://github.com/steamicc/arduino-steami-lib/pull/346), en v0.46.7, pour `getPresses()` et le D-PAD), `SteamiButtons` retrouve quand même, à l'appel suivant, un appui bref fait entre deux appels, quel que soit le temps écoulé :

- **A, B et MENU** : `begin()` met une interruption sur les deux fronts de chaque broche, qui fait l'anti-rebond au moment du front. Un appui bref donne, à l'appel suivant, `wasPressed()` et `wasReleased()` à `true`, et `isPressed()` à `false`. `getPresses()` compte chacun des appuis faits entre deux appels.
- **D-PAD** : l'extenseur n'a pas d'interruption vers le microcontrôleur (sa broche `INT_EXPANDER`, PB0, partage la ligne d'interruption EXTI 0 avec MENU, PA0). Chaque appel lit le registre de capture de l'extenseur, qui garde le premier changement arrivé depuis la lecture précédente. Quand une lecture trouve un changement, l'appel relit l'extenseur 20 ms plus tard et ne garde que le niveau d'alors, pour ignorer les rebonds : cet appel dure 20 ms de plus, 40 ms au plus. Un appui bref sur une flèche donne alors la même chose que sur A. En revanche, **deux appuis sur les flèches entre deux lectures n'en donnent qu'un** : l'extenseur ne garde que le premier changement.

Ce croquis lit les boutons une seule fois par seconde. Pendant chaque seconde, taper plusieurs fois sur A, puis sur UP :

```cpp file=.external/arduino-steami-sample/examples/io/appuis-boucle-lente/appuis-boucle-lente.ino

```

<EssayerExemple id="io/appuis-boucle-lente" source="sample" />

Chaque ligne donne tous les appuis sur A de la seconde écoulée, mais au plus un appui sur UP : un croquis qui doit compter les appuis rapides sur une flèche lit les boutons souvent, toutes les 5 ms par exemple, comme le premier croquis de cette page.

Avec plusieurs objets `SteamiButtons` dans un même croquis, les appuis brefs faits entre deux appels vont à celui qui a été démarré ou appelé en dernier. Un seul objet suffit, partagé par tout le croquis.

Un croquis qui met sa propre interruption (`attachInterrupt()`) sur `A_BUTTON`, `B_BUTTON` ou `MENU_BUTTON`, ou sur une autre broche de la même ligne EXTI (0 pour MENU, 7 pour A, 8 pour B), remplace celle de `SteamiButtons` : ce bouton n'est alors lu qu'à chaque appel. Avec le cœur STM32duino 3.1, un `detachInterrupt()` sur une broche des lignes EXTI 5 à 9 (P1, P2, P7, P10, P12, les broches Jacdac) coupe aussi les interruptions de A et de B, jusqu'au `attachInterrupt()` suivant.

### Compter les tapes

Ce croquis compte les tapes brèves sur les sept boutons pendant 20 secondes, en direct à l'écran. Après un compte à rebours 3-2-1, l'écran donne une ligne par bouton (A, B, MENU, HAUT, BAS, GAUCHE et DROITE), en gris tant que le bouton n'a aucune tape, et les secondes restantes en bas. À la fin, le titre devient `Total :` suivi du nombre de tapes, et les lignes gardent les totaux. Un appui sur MENU recommence au compte à rebours ; les autres boutons ne font rien. Le moniteur série reçoit une ligne à chaque nouvelle tape (`A : 5`, le total du bouton, suivi de `(+2)` quand une même lecture en trouve deux), puis les totaux. Le croquis n'utilise ni LED ni buzzer.

```cpp file=.external/arduino-steami-sample/examples/io/compteur-de-tapes/compteur-de-tapes.ino

```

<EssayerExemple id="io/compteur-de-tapes" source="sample" />

Les comptes viennent de `getPresses()` : chaque appel rend les appuis faits sur ce bouton depuis l'appel précédent, si bien que plusieurs tapes entre deux lectures comptent toutes, là où `wasPressed()` n'en rendrait qu'une. Juste avant les 20 secondes, un `getPresses()` par bouton oublie les tapes faites pendant le compte à rebours. Dessiner l'écran prend du temps : le croquis ne le redessine que quand un compte change ou que la seconde affichée change, lit les boutons toutes les 5 ms environ entre deux dessins, et une dernière fois après la fin des 20 secondes, pour garder les tapes faites pendant le dernier dessin. Pendant un dessin, A, B et MENU ne perdent aucune tape ; en revanche, deux tapes sur les flèches pendant un même dessin n'en donnent qu'une (voir [Les appuis brefs entre deux appels](#les-appuis-brefs-entre-deux-appels)).

### Le D-PAD et les callbacks de l'extenseur

À partir de la v0.47.0 de la bibliothèque (PR [#348](https://github.com/steamicc/arduino-steami-lib/pull/348) d'arduino-steami-lib), `SteamiButtons` suit les quatre flèches avec `watchChanges()`, une méthode du driver MCP23009E : un suivi que les callbacks du croquis ne remplacent pas. Le croquis peut donc enregistrer ses propres callbacks sur une flèche, avec `interruptOnFalling()` (appui), `interruptOnRising()` (relâchement) ou `interruptOnChange()` (les deux) de l'extenseur partagé `Steami.mcp23009e()`, sans gêner `SteamiButtons`. Les numéros des flèches sont dans `SteamiMCP23009E_const.h` : `MCP23009_BTN_UP` (GP7), `MCP23009_BTN_DOWN` (GP5), `MCP23009_BTN_LEFT` (GP6) et `MCP23009_BTN_RIGHT` (GP4).

```cpp file=.external/arduino-steami-sample/examples/io/callbacks-dpad/callbacks-dpad.ino

```

<EssayerExemple id="io/callbacks-dpad" source="sample" />

Le programme compte les appuis sur HAUT de deux façons : un callback enregistré avec `interruptOnFalling()` sur l'extenseur partagé `Steami.mcp23009e()`, après `boutons.begin()`, et `wasPressed()`. Il écrit les deux nombres à chaque changement. Le callback modifie un compteur `volatile`. Il ne crée pas son propre `SteamiMCP23009E` : l'extenseur partagé suffit.

Sans interruption vers le microcontrôleur, ces callbacks sont appelés pendant les appels de `SteamiButtons` (ou d'un `poll()` de l'extenseur) : la boucle du croquis doit continuer à lire les boutons.

Le callback voit les mêmes appuis que `wasPressed()`, mais sans anti-rebond : il est appelé à chaque passage à 0 que trouve une lecture de l'extenseur, et un rebond de la flèche peut l'appeler une fois de plus. Le nombre du callback peut donc dépasser celui de `SteamiButtons`. Pour compter les appuis, préférer `wasPressed()` ou `getPresses()`. `disableInterrupt()` retire seulement les callbacks du croquis : `SteamiButtons` continue à suivre la flèche. Après un `reset()` de l'extenseur, ou un `powerOn()` qui suit un `powerOff()`, l'appel suivant de `SteamiButtons` remet en place le suivi des flèches (tant que l'extenseur est éteint, elles sont lues relâchées).

Avant la v0.47.0, `SteamiButtons` suit les flèches avec des callbacks `interruptOnChange()` ordinaires : un `interruptOnChange()` (ou un `MCP23009Pin::irq()`) du croquis sur une flèche les remplace, un `disableInterrupt()` les retire, un `reset()` ou un `powerOff()` de l'extenseur les retire des quatre flèches, et la flèche concernée ne répond plus à `SteamiButtons`.

### Avec le driver MCP23009E

Les boutons A, B et MENU se lisent aussi avec `digitalRead()`, sans bibliothèque (voir [Premiers programmes](./premiers-programmes)). Les quatre boutons directionnels passent par le circuit d'extension MCP23009E, présent sur toutes les releases. Driver : bibliothèque STeaMi.

```cpp file=.external/arduino-steami-sample/examples/io/driver-mcp23009e/driver-mcp23009e.ino

```

<EssayerExemple id="io/driver-mcp23009e" source="sample" />

Ce programme lit le niveau des broches : il affiche le nom d'un bouton tant qu'il reste enfoncé, sans anti-rebond. Pour compter chaque appui une seule fois, utiliser `SteamiButtons`.

La bibliothèque fournit aussi des jeux prêts à téléverser, dans **STeaMi → MCP23009E** : **SimonGame**, **ReactionTimer**, **MorseCode** et **MusicPlayer**.

Exemples à essayer sur la carte : [Exemples MCP23009E](./exemples/mcp23009e).

## LEDs

La LED RGB a trois canaux, `LED_RED`, `LED_GREEN` et `LED_BLUE`, et la LED bleue Bluetooth s'appelle `LED_BLE`. Elles s'utilisent comme n'importe quelle broche, avec `pinMode()` et `digitalWrite()`, et sont actives à l'état haut : `HIGH` allume, `LOW` éteint. Le programme suivant affiche les sept couleurs que donnent les trois canaux, allumés ou éteints, puis éteint la LED :

```cpp sample=io/sept-couleurs
const char* noms[] = {"rouge", "vert", "bleu", "jaune", "cyan", "magenta", "blanc"};
const uint8_t canaux[][3] = {
  {1, 0, 0}, {0, 1, 0}, {0, 0, 1}, {1, 1, 0}, {0, 1, 1}, {1, 0, 1}, {1, 1, 1}};

void setup() {
  Serial.begin(115200);
  pinMode(LED_RED, OUTPUT);
  pinMode(LED_GREEN, OUTPUT);
  pinMode(LED_BLUE, OUTPUT);
  for (uint8_t i = 0; i < 7; i++) {
    Serial.println(noms[i]);
    digitalWrite(LED_RED, canaux[i][0] ? HIGH : LOW);
    digitalWrite(LED_GREEN, canaux[i][1] ? HIGH : LOW);
    digitalWrite(LED_BLUE, canaux[i][2] ? HIGH : LOW);
    delay(800);
  }
  digitalWrite(LED_RED, LOW);
  digitalWrite(LED_GREEN, LOW);
  digitalWrite(LED_BLUE, LOW);
  Serial.println("Fin");
}

void loop() {
}
```

Le croquis `io/leds-boutons` allume ou éteint chaque canal avec les boutons A (rouge), B (vert) et MENU (bleu) :

```cpp file=.external/arduino-steami-sample/examples/io/leds-boutons/leds-boutons.ino

```

<EssayerExemple id="io/leds-boutons" source="sample" />

## Buzzer

Le buzzer de la carte (un transducteur piézo, sur la broche `SPEAKER`) se pilote avec les fonctions `tone()` et `noTone()` d'Arduino :

- `tone(SPEAKER, frequence)` joue un signal carré à cette fréquence, en hertz, jusqu'au prochain `tone()` ou `noTone()` ;
- `tone(SPEAKER, frequence, duree_ms)` s'arrête seul au bout de cette durée, en millisecondes, **sans bloquer** : le programme continue pendant le son ;
- `noTone(SPEAKER)` coupe le son.

Un nouveau `tone()` remplace le son en cours. Pour enchaîner des notes, attendre la fin de chacune avec `delay()` avant la suivante :

```cpp sample=io/au-clair-de-la-lune
const int DO = 262, RE = 294, MI = 330;  // fréquences en hertz
const int AIR[] = {DO, DO, DO, RE, MI, RE, DO, MI, RE, RE, DO};  // Au clair de la lune
const int TEMPS[] = {1, 1, 1, 1, 2, 2, 1, 1, 1, 1, 4};  // durées en temps de 300 ms

void setup() {
  Serial.begin(115200);
  Serial.println("Au clair de la lune");
  for (uint8_t i = 0; i < 11; i++) {
    tone(SPEAKER, AIR[i], TEMPS[i] * 300 - 50);  // s'arrête seul, 50 ms avant la fin du temps
    delay(TEMPS[i] * 300);                       // 50 ms de silence entre deux notes
  }
  noTone(SPEAKER);
  Serial.println("Fin");
}

void loop() {
}
```

Le croquis `io/melodie` joue une mélodie joyeuse (bouton A), triste (bouton B) ou épique (bouton MENU) :

```cpp file=.external/arduino-steami-sample/examples/io/melodie/melodie.ino

```

<EssayerExemple id="io/melodie" source="sample" />

## Pads {#pads}

Les quatre pads pour pinces crocodile P24, P25, P28 et P29 ne sont pas des broches du microcontrôleur : ce sont les GPIO 0 à 3 de l'extenseur MCP23009E. Ils se pilotent avec l'extenseur partagé `Steami.mcp23009e()`, avec les constantes `STEAMI_PAD_*` de la bibliothèque :

| Pad | Constante        | GPIO de l'extenseur |
| --- | ---------------- | ------------------- |
| P28 | `STEAMI_PAD_P28` | GP0                 |
| P29 | `STEAMI_PAD_P29` | GP1                 |
| P24 | `STEAMI_PAD_P24` | GP2                 |
| P25 | `STEAMI_PAD_P25` | GP3                 |

Les sorties de l'extenseur sont à drain ouvert : elles tirent le courant vers la masse (25 mA au plus par broche) mais n'en fournissent pas. Une LED se branche donc entre le 3V3 et le pad, et s'allume quand le pad est mis à 0. En entrée, `MCP23009_PULLUP` active la résistance de tirage : le pad lit 1 en l'air, 0 relié à la masse.

Cet exemple de la bibliothèque allume une LED branchée sur P28 tant que P24 est relié à la masse, et fait un bip bref (100 ms) à chaque contact. Câblage : une LED en série avec une résistance de 220 Ω, entre le 3V3 (anode) et P28 (cathode), et un fil à pince crocodile entre P24 et un pad GND.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Pads/Pads.ino

```

<EssayerExemple id="STEAMI_BOARD/Pads" />

`Steami.mcp23009e()` renvoie `nullptr` si l'extenseur ne répond pas : le programme s'arrête alors avec un message. Sans câblage, il affiche `P24 open: LED off` et attend. L'exemple est dans **Fichier → Exemples → STeaMi → STEAMI_BOARD → Pads** de l'Arduino IDE, et ses messages sont en anglais.

## Broches du connecteur edge

Le connecteur edge, au format micro:bit, expose les broches `P0` à `P16` du microcontrôleur, plus P19 et P20 (bus I²C externe). Elles se pilotent par leur nom, `P0`, avec les fonctions habituelles d'Arduino. Leur rôle et la broche du STM32WB55 qui correspond à chacune sont donnés dans [Broches du connecteur edge](/docs/hardware/pin-mapping/edge-connector). Les anneaux de P0, P1, P2, 3V3 et GND acceptent une pince crocodile ; les autres broches demandent un adaptateur pour connecteur edge.

Quelques broches sont déjà utilisées sur la carte :

- **P5 et P11** sont les broches des boutons A et B (PA7 et PA8), avec leurs résistances de tirage sur la carte : un appui sur le bouton met la broche à 0. Ne pas les utiliser en sortie, ni dans un programme qui utilise `SteamiButtons`.
- **P13, P14 et P15** portent le bus SPI externe, **P19 et P20** le bus I²C externe : voir [Communication](./communication).

### Sortie numérique

`pinMode(P0, OUTPUT)` met la broche en sortie : `digitalWrite(P0, HIGH)` la met à 3,3 V, `digitalWrite(P0, LOW)` à 0 V. Câblage : une LED en série avec une résistance de 220 Ω, entre P0 (anode) et GND (cathode).

```cpp sample=io/sortie-numerique
void setup() {
  Serial.begin(115200);
  pinMode(P0, OUTPUT);
  Serial.println("La LED de P0 clignote 10 fois");
  for (uint8_t i = 0; i < 10; i++) {
    digitalWrite(P0, HIGH);
    delay(250);
    digitalWrite(P0, LOW);
    delay(250);
  }
  Serial.println("Fin");
}

void loop() {
}
```

Une broche du microcontrôleur fournit au plus quelques milliampères : une LED avec sa résistance, oui ; un moteur ou un relais, non (passer par un transistor ou une carte de puissance).

### Entrée numérique

`pinMode(P1, INPUT_PULLUP)` met la broche en entrée avec la résistance de tirage interne : elle lit `HIGH` en l'air et `LOW` reliée à la masse. `INPUT_PULLDOWN` fait l'inverse, et `INPUT` seul la laisse flotter. Câblage : un fil à pince crocodile sur P1, à toucher au pad GND.

```cpp sample=io/entree-numerique
void setup() {
  Serial.begin(115200);
  pinMode(P1, INPUT_PULLUP);
  Serial.println("Relier P1 à GND, pendant 15 secondes");
  int dernier = -1;
  unsigned long debut = millis();
  while (millis() - debut < 15000) {
    int niveau = digitalRead(P1);
    if (niveau != dernier) {
      Serial.println(niveau == LOW ? "P1 relié à GND" : "P1 en l'air");
      dernier = niveau;
    }
    delay(20);
  }
  Serial.println("Fin");
}

void loop() {
}
```

Pour réagir à un changement sans lire la broche en boucle, utiliser une interruption (`attachInterrupt()`).

### Entrée analogique

`analogRead()` mesure la tension d'une broche analogique : P0 à P4 et P10. Par défaut, elle donne un nombre sur 10 bits (0 à 1023) ; `analogReadResolution(16)` le donne sur 16 bits, comme `read_u16()` en MicroPython, de 0 (0 V) vers 65535 (la tension d'alimentation du microcontrôleur, environ 3,3 V). La valeur maximale réellement lue est à confirmer. Câblage : un potentiomètre, ses deux bornes extrêmes sur 3V3 et GND, son curseur sur P2.

```cpp sample=io/entree-analogique
void setup() {
  Serial.begin(115200);
  analogReadResolution(16);
  for (uint8_t i = 0; i < 20; i++) {
    int brut = analogRead(P2);
    Serial.print(brut);
    Serial.print("  ");
    Serial.print(brut * 3.3 / 65535, 2);
    Serial.println(" V");
    delay(500);
  }
  Serial.println("Fin");
}

void loop() {
}
```

La tension sur une broche ne doit jamais dépasser 3,3 V. Une broche en l'air donne une valeur qui dérive : relier P2 à GND donne une valeur proche de 0, et à 3V3 une valeur proche du maximum.

### Sortie PWM

`analogWrite()` produit un signal carré dont le rapport cyclique se règle : de quoi faire varier la luminosité d'une LED. `analogWriteResolution(16)` donne une valeur de 0 à 65535, comme `duty_u16()` en MicroPython, et `analogWriteFrequency(1000)` règle la fréquence à 1000 Hz ; la fréquence réellement obtenue est à confirmer. Seules les broches reliées à un canal de timer du microcontrôleur donnent un PWM, dont P10. P10 a son propre timer : le PWM sur P10 est indépendant du buzzer. Câblage : une LED en série avec une résistance de 220 Ω, entre P10 (anode) et GND (cathode), avec un adaptateur pour connecteur edge.

```cpp sample=io/pwm
void setup() {
  Serial.begin(115200);
  analogWriteResolution(16);
  analogWriteFrequency(1000);
  Serial.println("La LED de P10 s'allume et s'éteint peu à peu");
  for (uint8_t i = 0; i < 3; i++) {
    for (long niveau = 0; niveau < 65536; niveau += 4096) {  // la LED s'allume peu à peu
      analogWrite(P10, niveau);
      delay(30);
    }
    for (long niveau = 65535; niveau >= 0; niveau -= 4096) {  // puis s'éteint peu à peu
      analogWrite(P10, niveau);
      delay(30);
    }
  }
  analogWrite(P10, 0);
  Serial.println("Fin");
}

void loop() {
}
```

Pour un servomoteur, utiliser la bibliothèque `Servo` du cœur STM32duino.

## Voir aussi

- [Premiers programmes](./premiers-programmes) : la LED RGB, les boutons et le buzzer
- [Entrées et sorties en MicroPython](../micropython/io) : la page jumelle
- [Communication](./communication) : bus I²C et SPI du connecteur edge, liaisons série
- [Boutons](/docs/hardware/pin-mapping/buttons), [LEDs](/docs/hardware/pin-mapping/leds) et [Broches du connecteur edge](/docs/hardware/pin-mapping/edge-connector) : le câblage de la carte
