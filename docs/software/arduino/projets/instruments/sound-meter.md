---
title: Sonomètre
sidebar_position: 8
description: 'Le niveau sonore sur une jauge verte, jaune ou rouge.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Sonomètre

Le microphone mesure le son sur des fenêtres de 200 ms. À chaque fenêtre, l'écran montre le niveau sur une jauge de 30 à 100 dB SPL, verte, jaune à partir de 60 dB puis rouge à partir de 80 dB, avec le niveau le plus fort depuis le départ. La mesure est une estimation en dB SPL, d'environ 30 (une pièce calme, le bruit du microphone) à 100 (la saturation numérique) au volume par défaut. Elle n'est pas pondérée A : un grondement grave paraît plus fort que sur un sonomètre en dB(A).

**Matériel** : une carte, V1a, V1b ou V1c. Sur une V1a ou une V1b, les trois couleurs de la jauge deviennent des niveaux de gris.

**Ce qu'on observe** : la jauge suit le bruit ambiant et change de couleur avec lui ; le niveau maximal reste affiché. Le moniteur série donne les deux valeurs à chaque fenêtre. Sans microphone, l'écran l'indique.

**En MicroPython** : [Sonomètre](/docs/software/micropython/projets/instruments/sound-meter).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : SON en haut d'une jauge en arc graduée de 30 à 100, remplie en vert jusqu'en haut à gauche, le niveau 58 en grands chiffres, dB SPL en dessous et max 84 en bas](/img/software/arduino/activites/sound-meter-v1c.webp)

</Release>
</ReleaseTabs>

```cpp file=.external/arduino-steami-sample/examples/activites/sound-meter/sound-meter.ino

```

<EssayerExemple id="activites/sound-meter" source="sample" />

**Pour comprendre la mesure** : [Le niveau sonore](/docs/software/arduino/explorer/son/microphone/niveau).
