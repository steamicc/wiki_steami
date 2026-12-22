---
title: 'Exemple ScreenFaces : visages'
sidebar_position: 12
sidebar_label: 'Visages'
description: 'Exemple ScreenFaces de la bibliothèque STeaMi : afficher les sept visages intégrés en pixel art, en grand puis en plus petit.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemple ScreenFaces : visages

Exemple **ScreenFaces** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : afficher les sept visages intégrés en pixel art, d'abord en grand, puis en plus petit.

## Ce qu'on observe

Les sept visages intégrés défilent, un par seconde, seuls sur l'écran, en pixel art jaune : `HAPPY` (souriant), `SAD` (triste), `SURPRISED` (surpris), `SLEEPING` (endormi), `ANGRY` (en colère), `LOVE` (un cœur) et `SKULL` (une tête de mort). Le premier tour les montre en grand, au centre ; le tour suivant, plus petits et un peu remontés ; puis les tours alternent. La console écrit le visage affiché et sa taille, par exemple `Showing face: HAPPY Compact: False`. Sur une V1a ou une V1b, les visages s'affichent en niveaux de gris sur l'écran de 128 pixels.

<ReleaseTabs>
<Release releases="v1c">

<video src="/img/software/arduino/screen-faces-v1c.webm" autoPlay loop muted playsInline width="360" aria-label="Vidéo de la V1c pendant le programme : l'écran rond montre les sept visages jaunes l'un après l'autre, souriant, triste, surpris, endormi, en colère, un cœur et une tête de mort, d'abord en grand, puis en plus petit">
Vidéo de la V1c pendant le programme : l'écran rond montre les sept visages jaunes l'un après l'autre, souriant, triste, surpris, endormi, en colère, un cœur et une tête de mort, d'abord en grand, puis en plus petit.
</video>

</Release>
</ReleaseTabs>

![Les sept visages de l'exemple ScreenFaces, capturés l'un après l'autre sur l'écran d'une V1c, de gauche à droite : souriant, triste, surpris à la bouche ronde, endormi aux yeux en traits, en colère aux sourcils froncés, un cœur et une tête de mort](/img/software/arduino/steami-board-screen-faces-seven.webp)

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/ScreenFaces/ScreenFaces.ino

```

<EssayerExemple id="STEAMI_BOARD/ScreenFaces" />

## Comment ça marche

Le widget est décrit dans [Visages](../../../../explorer/ecran/widgets/visages.md). `FACES` liste les sept visages, dans l'ordre de `SteamiFace`, et `LABELS` le texte écrit dans la console pour chacun. `compact` change de valeur au début de chaque tour de la liste : il vaut `true` avant le premier tour, donc `false` pendant ce tour.

- `face(FACES[i], compact)` dessine l'un des sept visages intégrés, centré : une grille de 8 × 8 carrés pleins, de 11 pixels de côté sur l'écran de 128 et de 20 sur celui de 240. Il est jaune par défaut, comme les yeux affichés au démarrage ; `face(SteamiFace::HAPPY, STEAMI_GREEN)` le dessine en vert.
- Avec `compact` à `true`, les carrés font 8 pixels de côté (15 sur l'écran de 240), et le visage est remonté d'un demi-carré, pour laisser de la place à un titre et à un sous-titre, que cet exemple n'écrit pas.
- `face(dessin)` dessine un visage personnel : un tableau de 8 octets, un par ligne de haut en bas, dont chaque bit allume un carré, le bit de poids fort (`0x80`) à gauche. Par exemple, `{0x00, 0x24, 0x24, 0x00, 0x00, 0x42, 0x3C, 0x00}` est le visage souriant.

## En MicroPython

Le même programme s'appelle [Visages](../../../../../micropython/reference/exemples/steami-board/ecran/visages.md) en MicroPython (`face_gallery.py`), avec les mêmes lignes dans la console.
