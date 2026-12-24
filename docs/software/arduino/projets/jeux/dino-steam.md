---
title: Dino Steam
sidebar_position: 12
description: 'Une course sans fin : sauter au-dessus des cactus.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets dino -->

# Dino Steam

Faire sauter le personnage STeaMi par-dessus les cactus, qui arrivent de plus en plus vite. Chaque cactus passé donne un point.

**Matériel** : la carte seule.

## Jouer

[![Le bouton A fait un petit saut et le bouton B un grand saut. Pendant ce temps, le cactus avance vers le personnage](/img/diagrams/projet-dino.svg)](pathname:///img/diagrams/projet-dino.svg)

1. Appuyer sur le **bouton MENU** pour commencer.
2. Quand un cactus approche, sauter : petit saut avec le **bouton A**, grand saut avec le **bouton B**.
3. Continuer le plus longtemps possible : la course accélère.
4. Appuyer sur le **bouton MENU** pour faire une pause, ou pour rejouer après avoir perdu.

## À l'écran

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Dino Steam au centre, puis MENU : jouer et A/B : sauter](/img/software/arduino/activites/dino-steam-v1c.webp)

</Release>
</ReleaseTabs>

Au démarrage, le titre et les commandes. Pendant la partie, le personnage, le cactus et le score.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/activites/dino-steam/dino-steam.ino

```

<EssayerExemple id="activites/dino-steam" source="sample" />

## Comprendre le croquis

- **Comment le personnage saute-t-il ?** Le bouton lui donne une vitesse vers le haut. À chaque image, la **gravité** diminue un peu cette vitesse : il ralentit, s'arrête en l'air, puis retombe.
- **Quelle différence entre les deux sauts ?** La vitesse de départ. Le grand saut va plus haut, mais dure plus longtemps : le personnage risque de retomber trop tard pour le cactus suivant.
- **Quand la partie est-elle perdue ?** Quand le personnage et le cactus se touchent. Le croquis est un peu sévère : frôler le haut du cactus suffit.

**En MicroPython** : [Dino Steam](/docs/software/micropython/projets/jeux/dino-steam).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/arduino/explorer/led-boutons/boutons).
