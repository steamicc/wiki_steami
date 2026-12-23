---
title: Dino Steam
sidebar_position: 12
description: 'Une course sans fin : sauter au-dessus des cactus.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets dino -->

# Dino Steam

Une course sans fin : le personnage STeaMi saute par-dessus des cactus qui arrivent de plus en plus vite. Chaque cactus passé donne un point.

**Matériel** : une carte, V1a, V1b ou V1c. Un pixel du personnage fait 1 pixel sur l'écran de 128 pixels et 2 sur celui de 240 pixels.

**Ce qu'on observe** : MENU démarre la partie, la met en pause et la relance après la partie perdue. A fait un petit saut, B un grand saut ; un bouton tenu enchaîne les sauts. La collision reste celle du programme MicroPython : le personnage perd déjà quand son pied passe jusqu'à 3 unités au-dessus du cactus.

Comme dans le programme MicroPython : « Pause » s'affiche dès l'appui sur MENU et la partie reprend à l'appui suivant ; l'appui qui démarre la partie ne la met pas aussitôt en pause ; un appui bref sur A ou B entre deux images n'est pas perdu.

**En MicroPython** : [Dino Steam](/docs/software/micropython/projets/jeux/dino-steam).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Dino Steam au centre, puis MENU : jouer et A/B : sauter](/img/software/arduino/activites/dino-steam-v1c.webp)

</Release>
</ReleaseTabs>

```cpp file=.external/arduino-steami-sample/examples/activites/dino-steam/dino-steam.ino

```

<EssayerExemple id="activites/dino-steam" source="sample" />

**Pour comprendre** : [Boutons et D-PAD](/docs/software/arduino/explorer/led-boutons/boutons).
