---
title: Dessiner
sidebar_position: 1
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import TOCInline from '@theme/TOCInline';

# Dessiner

Les blocs de dessin placent des formes et du texte sur l'écran, dans un repère de 128 × 128. Pour afficher une mesure sans calculer de coordonnées, les [widgets](./widgets/index.md) se placent seuls sur l'écran rond.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Coordonnées et mise à l'échelle

Les positions et les tailles se donnent dans un repère de 128 × 128, quelle que soit la carte : x de 0 (à gauche) à 127 (à droite), y de 0 (en haut) à 127 (en bas). Le point (64, 64) est le centre. Le code produit passe chaque valeur par `steami_screen.u()`, qui la convertit en pixels de l'écran : sur la V1c, de 240 pixels, le dessin garde la même place.

Le bloc **écrire le texte … (pixels de l'écran)** et le bloc **convertir … du repère 128 en pixels de l'écran** travaillent, eux, en vrais pixels.

### Les formes

<Blocs sample="ecran/formes" alt="Programme en blocs : au démarrage, effacer l'écran, tracer un cercle en x 64 y 64 de rayon 40, tracer un rectangle en x 34 y 34 de largeur 60 et hauteur 60, tracer une ligne de (24, 64) à (104, 64), dessiner un triangle (64, 24), (29, 84), (99, 84) vide, actualiser l'écran" />

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : un cercle, un carré, une ligne horizontale et un triangle, centrés, en blanc](/img/software/blocs/ecran-formes-v1b.png)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : un cercle, un carré, une ligne horizontale et un triangle, centrés, en blanc](/img/software/blocs/ecran-formes-v1c.png)

</Release>
</ReleaseTabs>

D'autres blocs tracent un arc et mettent un pixel à l'état allumé ou éteint.

## Le texte

<Blocs sample="ecran/texte" alt="Programme en blocs : au démarrage, effacer l'écran, afficher le texte Bonjour en x 40 y 60" />

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : Bonjour écrit en blanc, à gauche du centre](/img/software/blocs/ecran-texte-v1b.png)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Bonjour écrit en blanc, à gauche du centre](/img/software/blocs/ecran-texte-v1c.png)

</Release>
</ReleaseTabs>

Les blocs **largeur du texte** et **hauteur du texte** donnent la place que prend un texte, pour le centrer. **centre de l'écran** et **largeur de l'écran** donnent les dimensions de l'écran.

## Les couleurs

Les blocs de dessin ont une entrée **couleur** : **afficher le texte**, **écrire le texte** (en pixels de l'écran ou à une position nommée), **tracer une ligne**, **tracer un cercle**, **tracer un rectangle**, **dessiner un triangle**, **dessiner la valeur** et **dessiner une jauge**. Sans couleur, ils dessinent en blanc.

Deux blocs donnent une couleur, à brancher dans cette entrée ou à ranger dans une variable :

- **couleur …** : une des couleurs nommées, blanc, gris clair, gris, gris foncé, noir, rouge, vert, bleu ou jaune ;
- **couleur rouge … vert … bleu …** : une couleur quelconque, chaque composante de 0 à 255.

Sur l'écran de la V1c, la couleur s'affiche telle quelle, ou comme la plus proche de sa palette de 16 couleurs (voir [Les couleurs en MicroPython](../../micropython/ecran/dessiner.md#les-couleurs)). Sur l'écran en niveaux de gris de la V1a et de la V1b, chaque couleur devient un gris d'après sa luminosité : le jaune donne un gris clair, le bleu un gris foncé. Le même programme tourne ainsi sur les trois releases.

**remplir l'écran** choisit un fond blanc ou noir, et **mettre le pixel** allume (blanc) ou éteint (noir) un point. Pour un fond de couleur, tracer un rectangle plein de la taille de l'écran.
