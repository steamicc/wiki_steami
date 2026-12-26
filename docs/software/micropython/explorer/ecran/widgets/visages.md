---
title: Visages
sidebar_position: 7
description: 'Afficher un visage content, triste ou surpris, un cœur, une coche ou une croix.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Visages

```python file=.external/micropython-steami-lib/lib/steami_screen/examples/face_gallery.py

```

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : un visage souriant presque blanc, le premier de la galerie](/img/software/micropython/jumelles/ecran-face-gallery-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : un visage souriant jaune, le premier de la galerie](/img/software/micropython/jumelles/ecran-face-gallery-v1c.webp)

</Release>
</ReleaseTabs>

![Les seize dessins intégrés, huit par ligne : souriant, triste, surpris, endormi, en colère, amoureux aux yeux en cœur, tête de mort et neutre, puis clin d'œil, rieur, farceur qui tire la langue, perplexe, lunettes de soleil, coche, croix et cœur](/img/software/micropython/visages.webp)

`face(nom)` dessine un visage ou un signe au centre de l'écran, dans le style des yeux affichés au démarrage. Le programme ci-dessus les montre tous ; il est expliqué dans [Exemples STEAMI_SCREEN](../../../reference/exemples/steami-board/ecran/visages.md).

| Nom           | Dessin                                    |
| ------------- | ----------------------------------------- |
| `"happy"`     | visage souriant                           |
| `"sad"`       | visage triste                             |
| `"surprised"` | visage surpris, bouche ronde              |
| `"sleeping"`  | visage endormi                            |
| `"angry"`     | visage en colère, sourcils froncés        |
| `"love"`      | visage amoureux, yeux en cœur             |
| `"neutral"`   | visage neutre, bouche droite              |
| `"wink"`      | clin d'œil                                |
| `"joy"`       | visage qui rit, bouche ouverte            |
| `"silly"`     | visage qui tire la langue                 |
| `"confused"`  | visage perplexe, bouche de travers        |
| `"cool"`      | visage à lunettes de soleil               |
| `"skull"`     | tête de mort, à dessiner sur un fond noir |
| `"yes"`       | coche                                     |
| `"no"`        | croix                                     |
| `"heart"`     | cœur                                      |

- **Couleur** : jaune par défaut, en gris presque blanc sur l'écran des V1a et V1b. `color=` en choisit une autre : `face("heart", color=RED)` dessine un cœur rouge.
- **Taille** : avec `compact=True`, le dessin est plus petit et un peu remonté, pour laisser la place à un titre et à un sous-titre.

## Un dessin personnel

À la place d'un nom, `face()` accepte une grille de 8 × 8 carrés : une suite de 8 octets, un par ligne de haut en bas. Chaque bit à 1 allume un carré, le bit de poids fort (`0x80`) à gauche.

Ce programme fait défiler les seize dessins intégrés, le cœur en rouge, puis un dessin personnel, `SOURIRE`. Le bouton A passe au suivant, le bouton B au précédent, et la console écrit le nom à chaque changement.

```python file=.external/micropython-steami-sample/examples/ecran/visages/main.py

```

**Dossier** : <LienSample id="ecran/visages" />.
