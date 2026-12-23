---
title: 'Exemple face_gallery.py : visages'
sidebar_position: 12
sidebar_label: 'Visages'
description: "Exemple face_gallery.py de la bibliothèque steami_screen de MicroPython : les sept visages intégrés défilent à l'écran, en grand puis en compact."
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore ddap celsius minmax pullup -->

# Exemple face_gallery.py : visages

Exemple `face_gallery.py` de la bibliothèque `steami_screen` ([micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami_screen/examples)).

**Objectif** : faire défiler les sept visages intégrés, en grand puis en compact, pour les voir tous.

## Ce qu'on observe

Les sept visages intégrés défilent, un par seconde, seuls sur l'écran, en pixel art jaune : `HAPPY` (souriant), `SAD` (triste), `SURPRISED` (surpris), `SLEEPING` (endormi), `ANGRY` (en colère), `LOVE` (un cœur) et `SKULL` (une tête de mort). Le premier tour les montre en grand, au centre ; le tour suivant, plus petits et un peu remontés ; puis les tours alternent. La console écrit le visage affiché et sa taille, par exemple `Showing face: HAPPY Compact: False`. Sur une V1a ou une V1b, les visages s'affichent en niveaux de gris sur l'écran de 128 pixels.

<ReleaseTabs>
<Release releases="v1c">

<video src="/img/software/micropython/face-gallery-v1c.webm" autoPlay loop muted playsInline width="360" aria-label="Vidéo de la V1c pendant le programme : l'écran rond montre les sept visages jaunes l'un après l'autre, souriant, triste, surpris, endormi, en colère, un cœur et une tête de mort, d'abord en grand, puis en plus petit">
Vidéo de la V1c pendant le programme : l'écran rond montre les sept visages jaunes l'un après l'autre, souriant, triste, surpris, endormi, en colère, un cœur et une tête de mort, d'abord en grand, puis en plus petit.
</video>

</Release>
</ReleaseTabs>

## Le programme

```python file=.external/micropython-steami-lib/lib/steami_screen/examples/face_gallery.py

```

## Comment ça marche

`faces` associe le nom de chaque visage, que comprend `face()`, au texte écrit dans la console. `compact` change de valeur au début de chaque tour de la liste : il vaut `True` avant la boucle, donc `False` au premier tour.

- `face("happy")` dessine l'un des sept visages intégrés, centré : une grille de 8 × 8 carrés pleins, de 11 pixels de côté sur l'écran de 128 et de 20 sur celui de 240. Il est jaune par défaut, comme les yeux affichés au démarrage ; `color=GREEN` le dessinerait en vert.
- Avec `compact=True`, les carrés font 8 pixels de côté (15 sur l'écran de 240), et le visage est remonté d'un demi-carré, pour laisser de la place à un titre et à un sous-titre, que cet exemple n'écrit pas.
- `face()` accepte aussi un visage personnel : une suite de 8 octets, un par ligne de haut en bas, dont chaque bit allume un carré, le bit de poids fort (`0x80`) à gauche. Le widget est décrit dans [Visages](../../../../explorer/ecran/widgets/visages.md).

## En Arduino

Le même exemple s'appelle [ScreenFaces](../../../../../arduino/reference/exemples/steami-board/ecran/visages.md) dans la bibliothèque Arduino : c'est le même programme, avec les sept visages, une seconde chacun, en grand puis en compact, et les mêmes lignes dans la console.
