---
title: Visages
sidebar_position: 7
description: 'Afficher un visage content, triste ou surpris.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import EssayerExemple from '@site/src/components/EssayerExemple';

# Visages

```cpp file=.external/arduino-steami-sample/examples/ecran/visages/visages.ino

```

<EssayerExemple id="ecran/visages" source="sample" />

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : un visage souriant en gros carrés jaunes](/img/software/arduino/jumelles/ecran-visages-v1c.webp)

</Release>
</ReleaseTabs>

![Les sept visages de l'exemple ScreenFaces, capturés l'un après l'autre sur l'écran d'une V1c, de gauche à droite : souriant, triste, surpris à la bouche ronde, endormi aux yeux en traits, en colère aux sourcils froncés, un cœur et une tête de mort](/img/software/arduino/steami-board-screen-faces-seven.webp)

Écran pendant l'exemple ScreenFaces de la bibliothèque, qui montre les sept visages l'un après l'autre.

`face()` dessine un visage en pixel art, centré : une grille de 8 × 8 carrés pleins, jaune par défaut : `SteamiRgb(255, 255, 0)`, le jaune des yeux affichés au démarrage (gris presque blanc, niveau 14 sur 15, sur l'écran de 128 pixels des V1a et V1b). `SteamiFace` nomme sept visages intégrés : `HAPPY`, `SAD`, `SURPRISED`, `SLEEPING`, `ANGRY`, `LOVE` (un cœur) et `SKULL` (une tête de mort). Un dessin personnel est un tableau de 8 octets, un par ligne de haut en bas, dont chaque bit allume un carré, le bit de poids fort (`0x80`) à gauche : `SOURIRE` ci-dessus est le visage `HAPPY`. Une couleur en second argument remplace le jaune : le programme dessine le cœur `LOVE` en rouge avec `face(SteamiFace::LOVE, STEAMI_RED)`. Dans le programme, A passe au visage suivant, B au précédent, et le dessin `SOURIRE` vient après les six visages intégrés. Avec `true` en second argument, `face(SteamiFace::HAPPY, true)` dessine un visage plus petit et un peu remonté, qui laisse la place à un titre et à un sous-titre. Exemple à essayer : [ScreenFaces](../../../reference/exemples/steami-board/ecran/visages.md).
