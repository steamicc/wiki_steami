---
title: Snake
sidebar_position: 11
description: 'Le serpent grandit dans un écran rond, sans coins où se cacher.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Snake

Le serpent avance sur une grille de 32 × 32 cases, limitée au disque de l'écran rond. Il mange les pommes rouges et grandit ; il perd s'il touche son corps ou le bord du cercle.

**Matériel** : une carte, V1a, V1b ou V1c. Une case fait 4 pixels sur l'écran de 128 pixels et 7 sur celui de 240 pixels.

**Ce qu'on observe** : MENU démarre la partie et la relance après la partie perdue. A fait tourner le serpent à droite, B à gauche. Le score s'affiche en bas. La première pomme n'apparaît jamais sous la tête, le serpent peut entrer dans la case que sa queue quitte au même moment, et la partie s'arrête s'il remplit tout le cercle. Il n'y a pas de pause.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : SERPENT ROND au centre, puis MENU : jouer et A/B : tourner en gris](/img/software/micropython/activites/snake-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : SERPENT ROND au centre, puis MENU : jouer et A/B : tourner en gris](/img/software/micropython/activites/snake-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/snake/main.py

```

**Dossier** : <LienSample id="activites/snake" />.

**En Arduino** : [Snake](/docs/software/arduino/projets/jeux/snake).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/micropython/explorer/led-boutons/boutons).
