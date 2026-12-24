---
title: Sonomètre
sidebar_position: 8
description: 'Le niveau sonore sur une jauge verte, jaune ou rouge.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Sonomètre

Le microphone mesure le son sur des fenêtres de 200 ms (`set_window(200)`). À chaque fenêtre, l'écran montre le niveau sur une jauge de 30 à 100 dB SPL, verte, jaune à partir de 60 dB puis rouge à partir de 80 dB, avec le niveau le plus fort depuis le départ. La mesure est une estimation en dB SPL, d'environ 30 (une pièce calme, le bruit du microphone) à 100 (la saturation numérique) au volume par défaut. Elle n'est pas pondérée A : un grondement grave paraît plus fort que sur un sonomètre en dB(A).

**Matériel** : une carte, V1a, V1b ou V1c. Sur une V1a ou une V1b, les trois couleurs de la jauge deviennent des niveaux de gris.

**Ce qu'on observe** : la jauge suit le bruit ambiant et change de couleur avec lui ; le niveau maximal reste affiché. La console donne les deux valeurs à chaque fenêtre.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : SON en haut d'une jauge en arc graduée de 30 à 100, remplie sur un peu moins de la moitié, le niveau 62 en grands chiffres, dB SPL en dessous et max 62 en bas](/img/software/micropython/activites/sound-meter-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : SON en haut d'une jauge en arc graduée de 30 à 100, remplie en vert sur un peu moins de la moitié, le niveau 59 en grands chiffres, dB SPL en dessous et max 59 en bas](/img/software/micropython/activites/sound-meter-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/sound-meter/main.py

```

**Dossier** : <LienSample id="activites/sound-meter" />.

**En Arduino** : [Sonomètre](/docs/software/arduino/projets/instruments/sound-meter).

**Pour comprendre la mesure** : [Le niveau sonore](/docs/software/micropython/explorer/son/microphone/niveau).
