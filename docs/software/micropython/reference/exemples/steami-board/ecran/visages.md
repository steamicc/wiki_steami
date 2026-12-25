---
title: 'Exemple face_gallery.py : visages'
sidebar_position: 12
sidebar_label: 'Visages'
description: "Exemple face_gallery.py de la bibliothèque steami_screen de MicroPython : les seize visages et signes intégrés défilent à l'écran, en grand puis en compact."
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore ddap celsius minmax pullup -->

# Exemple face_gallery.py : visages

Exemple `face_gallery.py` de la bibliothèque `steami_screen` ([micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami_screen/examples)).

**Objectif** : faire défiler les seize visages et signes intégrés, en grand puis en compact, pour les voir tous.

## Ce qu'on observe

Treize visages et trois signes défilent en jaune, un par seconde, seuls sur l'écran :

- les visages `HAPPY` (souriant), `SAD` (triste), `SURPRISED` (surpris), `SLEEPING` (endormi), `ANGRY` (en colère), `LOVE` (yeux en cœur), `SKULL` (tête de mort), `NEUTRAL` (neutre), `WINK` (clin d'œil), `JOY` (rieur), `SILLY` (langue tirée), `CONFUSED` (perplexe) et `COOL` (lunettes de soleil) ;
- les signes `YES` (coche), `NO` (croix) et `HEART` (cœur).

Le premier tour les montre en grand, au centre ; le tour suivant, plus petits et un peu remontés ; puis les tours alternent. La console écrit le nom affiché et sa taille, par exemple `Showing face: HAPPY Compact: False`. Sur une V1a ou une V1b, les dessins s'affichent en niveaux de gris sur l'écran de 128 pixels.

<ReleaseTabs>
<Release releases="v1c">

<video src="/img/software/micropython/face-gallery-v1c.webm" autoPlay loop muted playsInline width="360" aria-label="Vidéo de l'écran d'une V1c pendant le programme : seize dessins jaunes se suivent, treize visages puis une coche, une croix et un cœur, d'abord en grand, puis en plus petit">
Vidéo de l'écran d'une V1c pendant le programme : seize dessins jaunes se suivent, treize visages puis une coche, une croix et un cœur, d'abord en grand, puis en plus petit.
</video>

</Release>
</ReleaseTabs>

![Les seize dessins, huit par ligne, dans l'ordre du programme : souriant, triste, surpris, endormi, en colère, amoureux, tête de mort et neutre, puis clin d'œil, rieur, farceur, perplexe, lunettes de soleil, coche, croix et cœur](/img/software/micropython/visages.webp)

## Le programme

```python file=.external/micropython-steami-lib/lib/steami_screen/examples/face_gallery.py

```

## Comment ça marche

`faces` associe le nom de chaque dessin, que comprend `face()`, au texte écrit dans la console. `compact` change de valeur au début de chaque tour de la liste : il vaut `True` avant la boucle, donc `False` au premier tour.

- `face("happy")` dessine le visage souriant au centre de l'écran. Il est fait d'arcs et de barres, comme les yeux affichés au démarrage, et sa taille suit celle de l'écran. Il est jaune par défaut ; `color=GREEN` le dessinerait en vert.
- Avec `compact=True`, le dessin est réduit aux huit onzièmes et un peu remonté, pour laisser de la place à un titre et à un sous-titre, que cet exemple n'écrit pas.
- `face()` accepte aussi un dessin personnel de 8 × 8 carrés, décrit dans [Visages](../../../../explorer/ecran/widgets/visages.md).

## En Arduino

Le même exemple s'appelle [ScreenFaces](../../../../../arduino/reference/exemples/steami-board/ecran/visages.md) dans la bibliothèque Arduino : c'est le même programme, avec les mêmes dessins, une seconde chacun, en grand puis en compact, et les mêmes lignes dans la console.
