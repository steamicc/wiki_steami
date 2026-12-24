---
title: Visages
sidebar_position: 7
description: 'Afficher un visage content, triste ou surpris.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Visages

```python file=.external/micropython-steami-lib/lib/steami_screen/examples/face_gallery.py

```

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : un visage souriant en gros carrés presque blancs, le premier de la galerie](/img/software/micropython/jumelles/ecran-face-gallery-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : un visage souriant en gros carrés jaunes, le premier de la galerie](/img/software/micropython/jumelles/ecran-face-gallery-v1c.webp)

</Release>
</ReleaseTabs>

`face(nom)` dessine un visage en pixel art, centré : une grille de 8 × 8 carrés pleins, jaune par défaut : `(255, 255, 0)`, le jaune des yeux affichés au démarrage. Sur l'écran couleur de la V1c, il s'affiche dans le jaune de la palette de 16 couleurs, `(255, 255, 85)` ; sur l'écran de 128 pixels des V1a et V1b, en gris presque blanc (niveau 14 sur 15). `color=` choisit une autre couleur. Sept visages sont intégrés : `"happy"`, `"sad"`, `"surprised"`, `"sleeping"`, `"angry"`, `"love"` (un cœur) et `"skull"` (une tête de mort). Avec `compact=True`, le visage est plus petit et un peu remonté, pour laisser la place à un titre et à un sous-titre. Le programme ci-dessus est expliqué dans [Exemples STEAMI_SCREEN](../../../reference/exemples/steami-board/ecran/visages.md).

Un dessin personnel est une suite de 8 octets, un par ligne de haut en bas, dont chaque bit allume un carré, le bit de poids fort (`0x80`) à gauche. Ce programme fait défiler six des sept visages intégrés (sans la tête de mort), le cœur en rouge, puis un dessin personnel, `SOURIRE` : le bouton A passe au suivant, le bouton B au précédent, et la console écrit le nom du visage à chaque changement.

```python file=.external/micropython-steami-sample/examples/ecran/visages/main.py

```

**Dossier** : <LienSample id="ecran/visages" />.
