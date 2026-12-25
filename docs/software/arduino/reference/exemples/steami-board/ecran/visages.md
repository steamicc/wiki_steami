---
title: 'Exemple ScreenFaces : visages'
sidebar_position: 12
sidebar_label: 'Visages'
description: 'Exemple ScreenFaces de la bibliothèque STeaMi : afficher les seize visages et signes intégrés, en grand puis en plus petit.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemple ScreenFaces : visages

Exemple **ScreenFaces** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : afficher les seize visages et signes intégrés, d'abord en grand, puis en plus petit.

## Ce qu'on observe

Treize visages et trois signes défilent en jaune, un par seconde, seuls sur l'écran :

- les visages `HAPPY` (souriant), `SAD` (triste), `SURPRISED` (surpris), `SLEEPING` (endormi), `ANGRY` (en colère), `LOVE` (yeux en cœur), `SKULL` (tête de mort), `NEUTRAL` (neutre), `WINK` (clin d'œil), `JOY` (rieur), `SILLY` (langue tirée), `CONFUSED` (perplexe) et `COOL` (lunettes de soleil) ;
- les signes `YES` (coche), `NO` (croix) et `HEART` (cœur).

Le premier tour les montre en grand, au centre ; le tour suivant, plus petits et un peu remontés ; puis les tours alternent. La console écrit le nom affiché et sa taille, par exemple `Showing face: HAPPY Compact: False`. Sur une V1a ou une V1b, les dessins s'affichent en niveaux de gris sur l'écran de 128 pixels.

<ReleaseTabs>
<Release releases="v1c">

<video src="/img/software/arduino/screen-faces-v1c.webm" autoPlay loop muted playsInline width="360" aria-label="Vidéo de l'écran d'une V1c pendant le programme : seize dessins jaunes se suivent, treize visages puis une coche, une croix et un cœur, d'abord en grand, puis en plus petit">
Vidéo de l'écran d'une V1c pendant le programme : seize dessins jaunes se suivent, treize visages puis une coche, une croix et un cœur, d'abord en grand, puis en plus petit.
</video>

</Release>
</ReleaseTabs>

![Les seize dessins intégrés, huit par ligne : souriant, triste, surpris, endormi, en colère, amoureux aux yeux en cœur, tête de mort et neutre, puis clin d'œil, rieur, farceur qui tire la langue, perplexe, lunettes de soleil, coche, croix et cœur](/img/software/arduino/visages.webp)

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/ScreenFaces/ScreenFaces.ino

```

<EssayerExemple id="STEAMI_BOARD/ScreenFaces" />

## Comment ça marche

Le widget est décrit dans [Visages](../../../../explorer/ecran/widgets/visages.md). `FACES` liste les seize dessins, et `LABELS` le texte écrit dans la console pour chacun. `compact` change de valeur au début de chaque tour de la liste : il vaut `true` avant le premier tour, donc `false` pendant ce tour.

- `face(FACES[i], compact)` dessine un visage ou un signe au centre de l'écran. Il est fait d'arcs et de barres, comme les yeux affichés au démarrage, et sa taille suit celle de l'écran. Il est jaune par défaut ; `face(SteamiFace::HAPPY, STEAMI_GREEN)` le dessine en vert.
- Avec `compact` à `true`, le dessin est réduit aux huit onzièmes et un peu remonté, pour laisser de la place à un titre et à un sous-titre, que cet exemple n'écrit pas.
- `face(dessin)` dessine un dessin personnel de 8 × 8 carrés, un tableau de 8 octets. Par exemple, `{0x00, 0x24, 0x24, 0x00, 0x00, 0x42, 0x3C, 0x00}` est un visage souriant en gros carrés.

## En MicroPython

Le même programme s'appelle [Visages](../../../../../micropython/reference/exemples/steami-board/ecran/visages.md) en MicroPython (`face_gallery.py`), avec les mêmes lignes dans la console.
