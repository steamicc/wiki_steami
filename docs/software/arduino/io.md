---
title: Entrées et sorties
sidebar_position: 7
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

import EssayerExemple from '@site/src/components/EssayerExemple';
import TOCInline from '@theme/TOCInline';
import DiagrammeCliquable from '@site/src/components/DiagrammeCliquable';

<!-- cspell:ignore frequence duree melodie -->

# Entrées et sorties

Les croquis de cette page, sauf les exemples **Led** et **Pads** de la bibliothèque, viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), où chacun est compilé pour la STeaMi. Ils y sont republiés sous licence GPL-3.0. Le bouton **Essayer sur la carte** au-dessus du croquis envoie sur la carte le programme compilé. Chaque programme affiche ses mesures dans le moniteur série, à 115200 bauds.

Avant de commencer, installer la bibliothèque STeaMi : voir [Avant de commencer](./capteurs#avant-de-commencer) sur la page Capteurs.

Cette page présente les entrées et les sorties de la carte : les sept boutons, la LED RGB, le buzzer, les pads pour pinces crocodile de l'extenseur et les broches du connecteur edge, en entrée, en sortie, en entrée analogique et en PWM. Les boutons, les LEDs, le buzzer, les pads et le connecteur edge sont câblés de la même façon sur les trois releases (voir [Révisions de la carte](/docs/hardware/revisions)) : les programmes de cette page tournent tels quels sur la V1a, la V1b et la V1c. Les noms de broches (`P0`, `LED_RED`, `SPEAKER`…) viennent de la variante STeaMi du cœur STM32duino. Le même contenu existe en [MicroPython](../micropython/io).

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

<DiagrammeCliquable consigne="Cliquer sur une étiquette pour ouvrir sa page." src="/img/diagrams/carte-v1c-entrees-sorties.svg" width={1000} height={1060} alt="Carte STeaMi V1c. Face avant : boutons A, B et MENU, pavé directionnel D-PAD, LED RGB, pastilles crocodile et connecteur de bord micro:bit. Face arrière, en petit : buzzer." />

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

```cpp file=.external/arduino-steami-sample/examples/io/attendre-un-appui/attendre-un-appui.ino

```

<EssayerExemple id="io/attendre-un-appui" source="sample" />

Au bout du délai, `waitForPress(10000)` renvoie `SteamiButton::NONE`.

### Les appuis brefs entre deux appels

Un croquis ne lit pas toujours les boutons à temps : il dessine sur l'écran, attend une mesure, ou fait un `delay()`. `SteamiButtons` retrouve quand même, à l'appel suivant, un appui bref fait entre deux appels, quel que soit le temps écoulé :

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

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Tapes en titre, une ligne par bouton (A, B, MENU, HAUT, BAS, GAUCHE, DROITE) à 0, et reste 17 s en jaune en bas](/img/software/arduino/jumelles/io-compteur-de-tapes-v1c.png)

</Release>
</ReleaseTabs>

Les comptes viennent de `getPresses()` : chaque appel rend les appuis faits sur ce bouton depuis l'appel précédent, si bien que plusieurs tapes entre deux lectures comptent toutes, là où `wasPressed()` n'en rendrait qu'une. Juste avant les 20 secondes, un `getPresses()` par bouton oublie les tapes faites pendant le compte à rebours. Dessiner l'écran prend du temps : le croquis ne le redessine que quand un compte change ou que la seconde affichée change, lit les boutons toutes les 5 ms environ entre deux dessins, et une dernière fois après la fin des 20 secondes, pour garder les tapes faites pendant le dernier dessin. Pendant un dessin, A, B et MENU ne perdent aucune tape ; en revanche, deux tapes sur les flèches pendant un même dessin n'en donnent qu'une (voir [Les appuis brefs entre deux appels](#les-appuis-brefs-entre-deux-appels)).

### Le D-PAD et les callbacks de l'extenseur

`SteamiButtons` suit les quatre flèches avec `watchChanges()`, une méthode du driver MCP23009E : un suivi que les callbacks du croquis ne remplacent pas. Le croquis peut donc enregistrer ses propres callbacks sur une flèche, avec `interruptOnFalling()` (appui), `interruptOnRising()` (relâchement) ou `interruptOnChange()` (les deux) de l'extenseur partagé `Steami.mcp23009e()`, sans gêner `SteamiButtons`. Les numéros des flèches sont dans `SteamiMCP23009E_const.h` : `MCP23009_BTN_UP` (GP7), `MCP23009_BTN_DOWN` (GP5), `MCP23009_BTN_LEFT` (GP6) et `MCP23009_BTN_RIGHT` (GP4).

```cpp file=.external/arduino-steami-sample/examples/io/callbacks-dpad/callbacks-dpad.ino

```

<EssayerExemple id="io/callbacks-dpad" source="sample" />

Le programme compte les appuis sur HAUT de deux façons : un callback enregistré avec `interruptOnFalling()` sur l'extenseur partagé `Steami.mcp23009e()`, après `boutons.begin()`, et `wasPressed()`. Il écrit les deux nombres à chaque changement. Le callback modifie un compteur `volatile`. Il ne crée pas son propre `SteamiMCP23009E` : l'extenseur partagé suffit.

Sans interruption vers le microcontrôleur, ces callbacks sont appelés pendant les appels de `SteamiButtons` (ou d'un `poll()` de l'extenseur) : la boucle du croquis doit continuer à lire les boutons.

Le callback voit les mêmes appuis que `wasPressed()`, mais sans anti-rebond : il est appelé à chaque passage à 0 que trouve une lecture de l'extenseur, et un rebond de la flèche peut l'appeler une fois de plus. Le nombre du callback peut donc dépasser celui de `SteamiButtons`. Pour compter les appuis, préférer `wasPressed()` ou `getPresses()`. `disableInterrupt()` retire seulement les callbacks du croquis : `SteamiButtons` continue à suivre la flèche. Après un `reset()` de l'extenseur, ou un `powerOn()` qui suit un `powerOff()`, l'appel suivant de `SteamiButtons` remet en place le suivi des flèches (tant que l'extenseur est éteint, elles sont lues relâchées).

### Avec le driver MCP23009E

Les boutons A, B et MENU se lisent aussi avec `digitalRead()`, sans bibliothèque (voir [Premiers programmes](./premiers-programmes)). Les quatre boutons directionnels passent par le circuit d'extension MCP23009E, présent sur toutes les releases. Driver : bibliothèque STeaMi.

```cpp file=.external/arduino-steami-sample/examples/io/driver-mcp23009e/driver-mcp23009e.ino

```

<EssayerExemple id="io/driver-mcp23009e" source="sample" />

Ce programme lit le niveau des broches : il affiche le nom d'un bouton tant qu'il reste enfoncé, sans anti-rebond. Pour compter chaque appui une seule fois, utiliser `SteamiButtons`.

Des jeux prêts à téléverser, tirés du dépôt arduino-steami-sample, utilisent aussi le D-PAD : [SimonGame](./exemples/mcp23009e#simongame), [ReactionTimer](./exemples/mcp23009e#reactiontimer), [MorseCode](./exemples/mcp23009e#morsecode) et [MusicPlayer](./exemples/mcp23009e#musicplayer).

Exemples à essayer sur la carte : [Exemples MCP23009E](./exemples/mcp23009e).

## LEDs

La classe `SteamiLed` de la bibliothèque pilote la LED RGB, sur les trois releases. Cet exemple de la bibliothèque, **Fichier → Exemples → STeaMi → STEAMI_BOARD → Led** dans l'Arduino IDE, allume le rouge, le vert puis le bleu, puis fait clignoter le bleu ; ses messages sont en anglais :

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Led/Led.ino

```

Cet exemple se téléverse depuis la page [Exemples STEAMI_BOARD](./exemples/steami-board#led), qui le présente en détail.

- `on(couleur)` allume une couleur, et laisse les deux autres comme elles sont : deux couleurs allumées ensemble se mélangent (le rouge et le bleu donnent du magenta, les trois du blanc) ;
- `off(couleur)` éteint une couleur, et `off()` éteint les trois ;
- `toggle(couleur)` allume une couleur éteinte, ou éteint une couleur allumée. Il lit l'état de la broche : il suit aussi les changements faits par un autre objet `SteamiLed` ou par `digitalWrite()`.

Les couleurs se nomment `SteamiLed::RED`, `SteamiLed::GREEN` et `SteamiLed::BLUE`. Chaque couleur est allumée ou éteinte, sans intensité. `SteamiLed` n'a pas de `begin()` : sa déclaration ne touche pas à la carte, et le premier appel met les trois broches en sortie. Tous les objets `SteamiLed` pilotent la même LED.

### Avec les broches

La LED RGB a trois canaux, `LED_RED`, `LED_GREEN` et `LED_BLUE`, et la LED bleue Bluetooth s'appelle `LED_BLE`. Elles s'utilisent comme n'importe quelle broche, avec `pinMode()` et `digitalWrite()`, et sont actives à l'état haut : `HIGH` allume, `LOW` éteint. Le programme suivant affiche les sept couleurs que donnent les trois canaux, allumés ou éteints, puis éteint la LED :

```cpp file=.external/arduino-steami-sample/examples/io/sept-couleurs/sept-couleurs.ino

```

<EssayerExemple id="io/sept-couleurs" source="sample" />

Le croquis `io/leds-boutons` allume ou éteint chaque canal avec les boutons A (rouge), B (vert) et MENU (bleu) :

```cpp file=.external/arduino-steami-sample/examples/io/leds-boutons/leds-boutons.ino

```

<EssayerExemple id="io/leds-boutons" source="sample" />

### Allumer les LED une fois {#led-basic-toggle}

Le croquis allume les trois LED de la carte l'une après l'autre, une seule fois : bleue, rouge puis verte, une demi-seconde chacune. Tout se passe dans `setup()`, et `loop()` ne fait rien : le bouton RESET relance la séquence. Le croquis [Clignoter une LED](./premiers-programmes) fait la même chose en boucle.

**Matériel** : une carte, V1a, V1b ou V1c.

**Ce qu'on observe** : les LED bleue, rouge et verte s'allument chacune une demi-seconde, puis tout reste éteint. Rien ne s'affiche à l'écran ni dans le moniteur série.

Les LED se désignent toujours par leur nom, `LED_RED`, `LED_GREEN` et `LED_BLUE` : en MicroPython, `pyb.LED(1)` est la rouge, alors qu'en Arduino `LED1` est la bleue.

**En MicroPython** : <LienSample id="activites/led-basic-toggle" />.

```cpp file=.external/arduino-steami-sample/examples/activites/led-basic-toggle/led-basic-toggle.ino

```

<EssayerExemple id="activites/led-basic-toggle" source="sample" />

### Faire clignoter les LED {#led-blink}

Le croquis fait clignoter en boucle chaque LED seule (rouge, verte, bleue), puis chaque paire (rouge et verte, rouge et bleue, verte et bleue), puis les trois ensemble. Chaque étape dure une seconde : une demi-seconde allumée, une demi-seconde éteinte.

**Matériel** : une carte, V1a, V1b ou V1c.

**Ce qu'on observe** : l'écran affiche « LED Allumée(s) » et, au centre, la ou les couleurs allumées (« - LED Rouge »…, puis « Toutes les LEDs »). Le texte est centré ligne par ligne et passe à la ligne entre deux mots quand il est trop large. Sur une V1a ou une V1b, « Allumée » s'affiche sans accent.

**En MicroPython** : <LienSample id="activites/led-blink" />.

**L'animation** montre, à chaque étape, la LED RGB et l'écran de la carte :

<ReleaseTabs>
<Release releases="v1c">

<video src="/img/software/arduino/activites/led-blink-v1c.webm" autoPlay loop muted playsInline width="480" aria-label="Vidéo de la V1c pendant le programme : la LED RGB passe par le rouge, le vert, le bleu, le jaune, le magenta, le cyan puis le blanc, et l'écran rond affiche LED Allumée(s) puis la ou les couleurs allumées">
Vidéo de la V1c pendant le programme : la LED RGB passe par le rouge, le vert, le bleu, le jaune, le magenta, le cyan puis le blanc, et l'écran rond affiche LED Allumée(s) puis la ou les couleurs allumées.
</video>

</Release>
</ReleaseTabs>

```cpp file=.external/arduino-steami-sample/examples/activites/led-blink/led-blink.ino

```

<EssayerExemple id="activites/led-blink" source="sample" />

<a id="pwm-servo-sweep"></a>Le balayage d'un servomoteur branché sur le connecteur edge a sa propre page : [Servomoteur](./activites/servomoteur#pwm-servo-sweep).

## Buzzer

Le buzzer de la carte (un transducteur piézo, sur la broche `SPEAKER`) se pilote avec les fonctions `tone()` et `noTone()` d'Arduino :

- `tone(SPEAKER, frequence)` joue un signal carré à cette fréquence, en hertz, jusqu'au prochain `tone()` ou `noTone()` ;
- `tone(SPEAKER, frequence, duree_ms)` s'arrête seul au bout de cette durée, en millisecondes, **sans bloquer** : le programme continue pendant le son ;
- `noTone(SPEAKER)` coupe le son.

Un nouveau `tone()` remplace le son en cours. Pour enchaîner des notes, attendre la fin de chacune avec `delay()` avant la suivante :

```cpp file=.external/arduino-steami-sample/examples/io/au-clair-de-la-lune/au-clair-de-la-lune.ino

```

<EssayerExemple id="io/au-clair-de-la-lune" source="sample" />

Le croquis `io/melodie` joue une mélodie joyeuse (bouton A), triste (bouton B) ou épique (bouton MENU) :

```cpp file=.external/arduino-steami-sample/examples/io/melodie/melodie.ino

```

<EssayerExemple id="io/melodie" source="sample" />

## Pads {#pads}

Les quatre pads pour pinces crocodile P24, P25, P28 et P29 ne sont pas des broches du microcontrôleur : ce sont les GPIO 0 à 3 de l'extenseur MCP23009E. Ils se pilotent avec la classe `SteamiPad`, qui utilise l'extenseur partagé avec `SteamiButtons`. Chaque pad se désigne par une constante `STEAMI_PAD_*` de la bibliothèque :

| Pad | Constante        | GPIO de l'extenseur |
| --- | ---------------- | ------------------- |
| P28 | `STEAMI_PAD_P28` | GP0                 |
| P29 | `STEAMI_PAD_P29` | GP1                 |
| P24 | `STEAMI_PAD_P24` | GP2                 |
| P25 | `STEAMI_PAD_P25` | GP3                 |

Les sorties de l'extenseur sont à drain ouvert : elles tirent le courant vers la masse (25 mA au plus par broche) mais n'en fournissent pas. Une LED se branche donc entre le 3V3 et le pad, et s'allume quand le pad est mis à 0.

- `SteamiPad contact(STEAMI_PAD_P24);` crée l'objet d'un pad, sans toucher à la carte. Au démarrage de la carte, chaque pad est une entrée.
- `setInput()` met le pad en entrée, avec la résistance de tirage de l'extenseur : il lit 1 en l'air, 0 relié à la masse. `setInput(false)` la retire.
- `setOutput()` met le pad en sortie, relâché : une LED branchée depuis le 3V3 reste éteinte jusqu'au premier `write(false)`.
- `read()` lit le niveau du pad, 0 ou 1.
- `write(false)` tire le pad vers la masse, `write(true)` le relâche. Sur un pad en entrée, `write()` le met d'abord en sortie : le niveau est écrit avant la direction, et le pad part à ce niveau, sans impulsion.

`setInput()`, `setOutput()` et `write()` renvoient `false` si l'extenseur ne répond pas, et `read()` renvoie 0. Comme les autres classes, `SteamiPad` a `begin()`, `isAvailable()` et `error()`.

Cet exemple de la bibliothèque allume une LED branchée sur P28 tant que P24 est relié à la masse, et fait un bip bref (100 ms) à chaque contact. Câblage : une LED en série avec une résistance de 220 Ω, entre le 3V3 (anode) et P28 (cathode), et un fil à pince crocodile entre P24 et un pad GND.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Pads/Pads.ino

```

<EssayerExemple id="STEAMI_BOARD/Pads" />

Si l'extenseur ne répond pas, `setInput()` renvoie `false` : le programme affiche `No pad expander: no answer` et ne fait plus rien. Sans câblage, il affiche `P24 open: LED off` et attend. L'exemple est dans **Fichier → Exemples → STeaMi → STEAMI_BOARD → Pads** de l'Arduino IDE, et ses messages sont en anglais ; il est présenté dans [Exemples STEAMI_BOARD](./exemples/steami-board#pads).

### Les pads avec le driver MCP23009E

L'extenseur partagé `Steami.mcp23009e()` pilote aussi les pads directement, avec les constantes `STEAMI_PAD_*` comme numéros de GPIO : `setup(STEAMI_PAD_P24, MCP23009_DIR_INPUT, MCP23009_PULLUP)` met un pad en entrée avec la résistance de tirage, `getLevel()` le lit et `setLevel()` le pilote. `Steami.mcp23009e()` renvoie `nullptr` si l'extenseur ne répond pas : le tester avant de l'utiliser. Le driver est présenté avec les boutons, dans [Avec le driver MCP23009E](#avec-le-driver-mcp23009e). Sa classe `MCP23009Pin` règle une broche de l'extenseur et s'utilise comme une broche ordinaire : l'exemple [PadsPins](./exemples/mcp23009e#padspins) allume la LED de P28 tant que P24 est relié à la masse, avec le même câblage.

## Broches du connecteur edge

Le connecteur edge, au format micro:bit, expose les broches `P0` à `P16` du microcontrôleur, plus P19 et P20 (bus I²C externe). Elles se pilotent par leur nom, `P0`, avec les fonctions habituelles d'Arduino. Leur rôle et la broche du STM32WB55 qui correspond à chacune sont donnés dans [Broches du connecteur edge](/docs/hardware/pin-mapping/edge-connector). Les anneaux de P0, P1, P2, 3V3 et GND acceptent une pince crocodile ; les autres broches demandent un adaptateur pour connecteur edge.

Quelques broches sont déjà utilisées sur la carte :

- **P5 et P11** sont les broches des boutons A et B (PA7 et PA8), avec leurs résistances de tirage sur la carte : un appui sur le bouton met la broche à 0. Ne pas les utiliser en sortie, ni dans un programme qui utilise `SteamiButtons`.
- **P13, P14 et P15** portent le bus SPI externe, **P19 et P20** le bus I²C externe : voir [Communication](./communication).

### Sortie numérique

`pinMode(P0, OUTPUT)` met la broche en sortie : `digitalWrite(P0, HIGH)` la met à 3,3 V, `digitalWrite(P0, LOW)` à 0 V. Câblage : une LED en série avec une résistance de 220 Ω, entre P0 (anode) et GND (cathode).

```cpp file=.external/arduino-steami-sample/examples/io/sortie-numerique/sortie-numerique.ino

```

<EssayerExemple id="io/sortie-numerique" source="sample" />

Une broche du microcontrôleur fournit au plus quelques milliampères : une LED avec sa résistance, oui ; un moteur ou un relais, non (passer par un transistor ou une carte de puissance).

### Entrée numérique

`pinMode(P1, INPUT_PULLUP)` met la broche en entrée avec la résistance de tirage interne : elle lit `HIGH` en l'air et `LOW` reliée à la masse. `INPUT_PULLDOWN` fait l'inverse, et `INPUT` seul la laisse flotter. Câblage : un fil à pince crocodile sur P1, à toucher au pad GND.

```cpp file=.external/arduino-steami-sample/examples/io/entree-numerique/entree-numerique.ino

```

<EssayerExemple id="io/entree-numerique" source="sample" />

Pour réagir à un changement sans lire la broche en boucle, utiliser une interruption (`attachInterrupt()`, voir [Mémoire, timers et veille](./avance#attachinterrupt--interruption-sur-une-broche)).

### Entrée analogique

`analogRead()` mesure la tension d'une broche analogique : P0 à P4 et P10. Par défaut, elle donne un nombre sur 10 bits (0 à 1023) ; `analogReadResolution(16)` le donne sur 16 bits, comme `read_u16()` en MicroPython, de 0 (0 V) vers 65535 (la tension d'alimentation du microcontrôleur, environ 3,3 V). La valeur maximale réellement lue est à confirmer. Câblage : un potentiomètre, ses deux bornes extrêmes sur 3V3 et GND, son curseur sur P2.

```cpp file=.external/arduino-steami-sample/examples/io/entree-analogique/entree-analogique.ino

```

<EssayerExemple id="io/entree-analogique" source="sample" />

La tension sur une broche ne doit jamais dépasser 3,3 V. Une broche en l'air donne une valeur qui dérive : relier P2 à GND donne une valeur proche de 0, et à 3V3 une valeur proche du maximum.

### Sortie PWM

`analogWrite()` produit un signal carré dont le rapport cyclique se règle : de quoi faire varier la luminosité d'une LED. `analogWriteResolution(16)` donne une valeur de 0 à 65535, comme `duty_u16()` en MicroPython, et `analogWriteFrequency(1000)` règle la fréquence à 1000 Hz ; la fréquence réellement obtenue est à confirmer. Seules les broches reliées à un canal de timer du microcontrôleur donnent un PWM, dont P10. P10 est la seule broche du connecteur sur le timer TIM16 : son PWM est indépendant du buzzer. Câblage : une LED en série avec une résistance de 220 Ω, entre P10 (anode) et GND (cathode), avec un adaptateur pour connecteur edge.

```cpp file=.external/arduino-steami-sample/examples/io/pwm/pwm.ino

```

<EssayerExemple id="io/pwm" source="sample" />

Pour un servomoteur, utiliser la bibliothèque `Servo` du cœur STM32duino. Elle prend aussi TIM16 : ne pas utiliser `analogWrite(P10)` dans un croquis qui pilote un servomoteur.

## Voir aussi

- La même page [en MicroPython](../micropython/io) et [en blocs](../blocs/io).
- [Premiers programmes](./premiers-programmes) : la LED RGB, les boutons et le buzzer
- [Entrées et sorties en MicroPython](../micropython/io) : la page jumelle
- [Communication](./communication) : bus I²C et SPI du connecteur edge, liaisons série
- [Boutons](/docs/hardware/pin-mapping/buttons), [LEDs](/docs/hardware/pin-mapping/leds) et [Broches du connecteur edge](/docs/hardware/pin-mapping/edge-connector) : le câblage de la carte
