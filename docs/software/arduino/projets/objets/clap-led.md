---
title: Interrupteur à claquement
sidebar_position: 7
description: "Taper dans les mains allume la LED, recommencer l'éteint."
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Interrupteur à claquement

Chaque claquement de mains allume ou éteint la LED bleue. Le microphone mesure le son sur des fenêtres courtes de 10 ms : un claquement, son fort de quelques millisecondes, ressort du bruit de fond. Une fenêtre plus forte que 80 dB SPL (`CLAP_DB`) compte comme un claquement. Ensuite, le croquis ignore le son pendant 300 ms (`HOLD_OFF_MS`), pour que l'écho du même claquement ne compte pas deux fois.

**Matériel** : une carte, V1a, V1b ou V1c.

**Ce qu'on observe** : un claquement de mains près de la carte allume la LED bleue, le suivant l'éteint. L'écran montre ON ou OFF et le nombre de claquements. Il n'est redessiné qu'après un claquement, pendant la pause de 300 ms : dessiner une image prend plus longtemps qu'une fenêtre, et un claquement fait pendant le dessin serait manqué. Dans une pièce bruyante, monter `CLAP_DB` ; pour un claquement lointain, le baisser.

**En MicroPython** : [Interrupteur à claquement](/docs/software/micropython/projets/objets/clap-led).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : CLAQUEMENTS en haut, OFF en grands caractères, puis Nombre : 0 et Taper des mains](/img/software/arduino/activites/clap-led-v1c.webp)

</Release>
</ReleaseTabs>

```cpp file=.external/arduino-steami-sample/examples/activites/clap-led/clap-led.ino

```

<EssayerExemple id="activites/clap-led" source="sample" />

**Pour comprendre** : [Compter des claquements](/docs/software/arduino/explorer/son/microphone/claquements).
