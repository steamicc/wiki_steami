---
title: LEDs
sidebar_position: 1
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import EssayerExemple from '@site/src/components/EssayerExemple';
import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore activites -->

Installation de la bibliothèque STeaMi, origine des croquis et bouton **Essayer sur la carte** : voir [LED, boutons et pads](/docs/software/arduino/explorer/led-boutons).

<TOCInline toc={toc} />

La classe `SteamiLed` de la bibliothèque pilote la LED RGB, sur les trois releases. Cet exemple de la bibliothèque, **Fichier → Exemples → STeaMi → STEAMI_BOARD → Led** dans l'Arduino IDE, allume le rouge, le vert puis le bleu, puis fait clignoter le bleu ; ses messages sont en anglais :

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Led/Led.ino

```

Cet exemple se téléverse depuis la page [Exemples STEAMI_BOARD](/docs/software/arduino/reference/exemples/steami-board/entrees-sorties/led), qui le présente en détail.

- `on(couleur)` allume une couleur, et laisse les deux autres comme elles sont : deux couleurs allumées ensemble se mélangent (le rouge et le bleu donnent du magenta, les trois du blanc) ;
- `off(couleur)` éteint une couleur, et `off()` éteint les trois ;
- `toggle(couleur)` allume une couleur éteinte, ou éteint une couleur allumée. Il lit l'état de la broche : il suit aussi les changements faits par un autre objet `SteamiLed` ou par `digitalWrite()`.

Les couleurs se nomment `SteamiLed::RED`, `SteamiLed::GREEN` et `SteamiLed::BLUE`. Chaque couleur est allumée ou éteinte, sans intensité. `SteamiLed` n'a pas de `begin()` : sa déclaration ne touche pas à la carte, et le premier appel met les trois broches en sortie. Tous les objets `SteamiLed` pilotent la même LED.

Le plus court des programmes fait clignoter la LED bleue, 500 ms allumée puis 500 ms éteinte :

```cpp file=.external/arduino-steami-sample/examples/io/led/led.ino

```

<EssayerExemple id="io/led" source="sample" />

## Avec les broches

La LED RGB a trois canaux, `LED_RED`, `LED_GREEN` et `LED_BLUE`, et la LED bleue Bluetooth s'appelle `LED_BLE`. Elles s'utilisent comme n'importe quelle broche, avec `pinMode()` et `digitalWrite()`, et sont actives à l'état haut : `HIGH` allume, `LOW` éteint. Le programme suivant affiche les sept couleurs que donnent les trois canaux, allumés ou éteints, puis éteint la LED :

```cpp file=.external/arduino-steami-sample/examples/io/sept-couleurs/sept-couleurs.ino

```

<EssayerExemple id="io/sept-couleurs" source="sample" />

Le croquis `io/leds-boutons` allume ou éteint chaque canal avec les boutons A (rouge), B (vert) et MENU (bleu) :

```cpp file=.external/arduino-steami-sample/examples/io/leds-boutons/leds-boutons.ino

```

<EssayerExemple id="io/leds-boutons" source="sample" />

## Allumer les LED une fois {#led-basic-toggle}

Le croquis allume les trois LED de la carte l'une après l'autre, une seule fois : bleue, rouge puis verte, une demi-seconde chacune. Tout se passe dans `setup()`, et `loop()` ne fait rien : le bouton RESET relance la séquence. Le croquis [Clignoter une LED](/docs/software/arduino/apprendre/premiers-programmes) fait la même chose en boucle.

**Matériel** : une carte, V1a, V1b ou V1c.

**Ce qu'on observe** : les LED bleue, rouge et verte s'allument chacune une demi-seconde, puis tout reste éteint. Rien ne s'affiche à l'écran ni dans le moniteur série.

Les LED se désignent toujours par leur nom, `LED_RED`, `LED_GREEN` et `LED_BLUE` : en MicroPython, `pyb.LED(1)` est la rouge, alors qu'en Arduino `LED1` est la bleue.

**En MicroPython** : <LienSample id="activites/led-basic-toggle" />.

```cpp file=.external/arduino-steami-sample/examples/activites/led-basic-toggle/led-basic-toggle.ino

```

<EssayerExemple id="activites/led-basic-toggle" source="sample" />

## Faire clignoter les LED {#led-blink}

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

<a id="pwm-servo-sweep"></a>Le balayage d'un servomoteur branché sur le connecteur edge a sa propre page : [Servomoteur](/docs/software/arduino/apprendre/montages#pwm-servo-sweep).
