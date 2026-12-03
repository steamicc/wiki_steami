---
title: Son
sidebar_position: 2
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore activites -->

Son

Quatre activités avec le microphone de la carte, présent sur les trois releases, et la classe `SteamiMicrophone` (voir [Microphone](../capteurs/microphone)). Les textes à l'écran et les messages du moniteur série sont en anglais, comme dans les programmes MicroPython.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Sonomètre {#sound-meter}

Le microphone mesure le son sur des fenêtres de 200 ms. À chaque fenêtre, l'écran montre le niveau sur une jauge de 30 à 100 dB SPL, verte, jaune à partir de 60 dB puis rouge à partir de 80 dB, avec le niveau le plus fort depuis le départ. La mesure est une estimation en dB SPL, d'environ 30 (une pièce calme, le bruit du microphone) à 100 (la saturation numérique) au volume par défaut. Elle n'est pas pondérée A : un grondement grave paraît plus fort que sur un sonomètre en dB(A).

**Matériel** : une carte, V1a, V1b ou V1c. Sur une V1a ou une V1b, les trois couleurs de la jauge deviennent des niveaux de gris.

**Ce qu'on observe** : la jauge suit le bruit ambiant et change de couleur avec lui ; le niveau maximal reste affiché. Le moniteur série donne les deux valeurs à chaque fenêtre. Sans microphone, l'écran l'indique.

**En MicroPython** : [sound/sound_meter](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/sound/sound_meter).

```cpp file=.external/arduino-steami-sample/examples/activites/sound-meter/sound-meter.ino

```

<EssayerExemple id="activites/sound-meter" source="sample" />

## Interrupteur à claquement {#clap-led}

Chaque claquement de mains allume ou éteint la LED bleue. Le microphone mesure le son sur des fenêtres courtes de 10 ms : un claquement, son fort de quelques millisecondes, ressort du bruit de fond. Une fenêtre plus forte que 80 dB SPL (`CLAP_DB`) compte comme un claquement. Ensuite, le croquis ignore le son pendant 300 ms (`HOLD_OFF_MS`), pour que l'écho du même claquement ne compte pas deux fois.

**Matériel** : une carte, V1a, V1b ou V1c.

**Ce qu'on observe** : un claquement de mains près de la carte allume la LED bleue, le suivant l'éteint. L'écran montre ON ou OFF et le nombre de claquements. Il n'est redessiné qu'après un claquement, pendant la pause de 300 ms : dessiner une image prend plus longtemps qu'une fenêtre, et un claquement fait pendant le dessin serait manqué. Dans une pièce bruyante, monter `CLAP_DB` ; pour un claquement lointain, le baisser.

**En MicroPython** : [sound/clap_led](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/sound/clap_led).

```cpp file=.external/arduino-steami-sample/examples/activites/clap-led/clap-led.ino

```

<EssayerExemple id="activites/clap-led" source="sample" />

## Accordeur {#tuner}

`frequency()` enregistre 512 échantillons (32 ms) et trouve leur fréquence la plus forte avec une FFT. Le croquis la convertit en la note la plus proche de la gamme tempérée (la 4 = A4 = 440 Hz) et en écart en cents (100 cents font un demi-ton).

**Matériel** : une carte, V1a, V1b ou V1c, et une source de son : siffler, chanter ou jouer une note près de la carte.

**Ce qu'on observe** : l'écran montre la note (`A4`, `C#5`…), la fréquence et l'écart en cents ; la note passe au vert quand l'écart est de 5 cents au plus. Sous 50 dB SPL (`MIN_DB`), la fréquence la plus forte d'un son faible n'est que du bruit : l'écran montre « -- ».

**En MicroPython** : [sound/tuner](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/sound/tuner).

```cpp file=.external/arduino-steami-sample/examples/activites/tuner/tuner.ino

```

<EssayerExemple id="activites/tuner" source="sample" />

## Auto-test du buzzer {#buzzer-self-test}

La carte écoute son propre buzzer. Le croquis joue 2000, 3000 et 4000 Hz avec `tone()` et, pour chaque son, mesure la fréquence la plus forte entendue par le microphone, placé à côté du buzzer. Un son réussit quand la fréquence mesurée est à 2 % près de celle jouée. Les sons restent entre 2000 et 4000 Hz, la plage utile du buzzer, un petit piézo qui résonne vers 3 kHz : pour un son plus grave, une harmonique sort plus fort que le son lui-même (1000 Hz s'entend à 3000 Hz). Quand la fréquence mesurée est un multiple de celle jouée, le croquis dit quelle harmonique il a entendue. Le test tourne une fois ; le bouton RESET le relance.

**Matériel** : une carte, V1a, V1b ou V1c.

**Ce qu'on observe** : trois bips, puis un écran PASS ou FAIL. Le moniteur série donne, pour chaque son, la fréquence mesurée, le niveau et le verdict (« FAIL (too quiet) » quand le microphone n'entend rien d'assez fort).

Écart avec le programme MicroPython : la tolérance est de 2 % au lieu de 1 %. Avec le cœur STM32duino, l'horloge du microphone vient de l'oscillateur interne de 16 MHz, précis à environ 1 %, et non du quartz de la carte.

**En MicroPython** : [sound/buzzer_self_test](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/sound/buzzer_self_test).

```cpp file=.external/arduino-steami-sample/examples/activites/buzzer-self-test/buzzer-self-test.ino

```

<EssayerExemple id="activites/buzzer-self-test" source="sample" />
