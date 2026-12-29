---
title: 'Exemple drawing_demo.py : formes'
sidebar_position: 1
sidebar_label: 'Formes'
description: 'Exemple drawing_demo.py de la bibliothèque steami_screen de MicroPython : une galerie de formes dessinée avec les fonctions de dessin de Screen.'
---

<!-- cspell:ignore ddap celsius minmax pullup -->

# Exemple drawing_demo.py : formes

Exemple `drawing_demo.py` de la bibliothèque `steami_screen` ([micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami_screen/examples)).

**Objectif** : dessiner une scène de formes et de texte avec les fonctions de dessin de `Screen`, placées à partir du centre et du rayon de l'écran pour que le même code serve sur les deux écrans.

## Ce qu'on observe

L'écran affiche une galerie de formes, centrée sur la partie ronde de la carte. Un cercle gris foncé suit le bord de l'écran, et une jauge en arc de cercle, ouverte vers le bas, est remplie de vert sur sa moitié gauche. En haut, `STeaMi` s'écrit en blanc et, juste en dessous, `20°C é` en jaune. Au milieu, un rectangle bleu dans un cadre gris clair, à gauche, fait face à un disque rouge, à droite. En bas, un trait gris horizontal passe au-dessus d'un triangle jaune pointe en haut. Sur une V1a ou une V1b, la même scène s'affiche en niveaux de gris, à la taille de l'écran, et la seconde ligne s'écrit `20°C e`, sans accent.

![Écran rond d'une V1c pendant l'exemple drawing_demo.py : à gauche un arc vert, prolongé à droite par le fond gris de la jauge ; STeaMi en blanc et 20°C é en jaune ; un rectangle bleu et un disque rouge au-dessus d'un trait gris ; en bas un triangle jaune](/img/software/micropython/exemples/formes.webp)

L'image ne change plus ensuite. Après la ligne de la release, la console écrit toutes les deux secondes le temps mis à envoyer l'image à l'écran, en microsecondes : `show(): <durée> us`, environ 74 000 sur une V1c. Si l'écran ne démarre pas, elle écrit `No screen:` suivi du texte de `error()`, par exemple `No screen: unknown board`, et le programme s'arrête.

## Le programme

```python file=.external/micropython-steami-lib/lib/steami_screen/examples/drawing_demo.py

```

## Comment ça marche

L'exemple dessine avec les fonctions de dessin de `Screen`, en pixels réels (voir [Les formes](../../../../explorer/ecran/dessiner/formes.md)). `draw_gallery()` place chaque forme à partir du centre `(cx, cy)` et du rayon `r` de l'écran, avec des fractions du rayon : le même code dessine la même scène sur les deux écrans. `s`, égal à `screen.k`, ne règle que la jauge : son épaisseur (6 × s) et son écart au bord de l'écran (4 × s).

- `circle(x, y, rayon, couleur)` trace un cercle ; avec `fill=True`, un disque plein.
- `arc(x, y, rayon, début, étendue, couleur, épaisseur)` trace un morceau d'anneau. Les angles sont en degrés : 0 en haut, comme midi sur une montre, en tournant dans le sens des aiguilles. `rayon` est le bord extérieur, et l'épaisseur va vers l'intérieur. La jauge part de 225°, en bas à gauche : le fond, gris très foncé (`GRID_DARK`, importé de `steami_screen.const`), s'étend sur 270° jusqu'en bas à droite ; le vert, sur 135°, s'arrête en haut. Sur une V1c, `arc()` fait dessiner tout l'anneau d'un coup par `arc_rows()`, une méthode de la classe interne `GC9A01Display`, ce qui est plus rapide. Un programme n'a pas à l'appeler : `arc()` suffit, et marche sur toutes les cartes.
- `text(texte, at=(x, y), color=…)` écrit un texte dont le coin en haut à gauche du premier caractère est `(x, y)`. `text_width(texte)` donne sa largeur en pixels, 8 par caractère sur les deux écrans, en comptant les caractères et non les octets : `°` et `é` occupent deux octets chacun en UTF-8, mais un seul caractère. Le programme s'en sert pour centrer les deux textes. `text_height()` donne la hauteur d'une ligne, 16 pixels sur une V1c et 8 sur une V1a ou une V1b : la seconde ligne commence une ligne et demie sous la première. `°` a son propre dessin sur les deux écrans.
- `rect(x, y, w, h, couleur)` trace le contour d'un rectangle de `w` pixels de large et `h` de haut, dont le coin en haut à gauche est `(x, y)` ; avec `fill=True`, un rectangle plein. Le rectangle bleu est plein, 2 pixels à l'intérieur du cadre gris clair.
- `triangle(x0, y0, x1, y1, x2, y2, couleur, fill=True)` remplit le triangle de ces trois sommets, et `line(x1, y1, x2, y2, couleur)` trace un segment.

Ce qui dépasse de l'écran est coupé, sans erreur. `draw_gallery()` dessine la scène une seule fois et l'envoie avec `show()` ; la boucle renvoie ensuite la même image toutes les deux secondes, seulement pour mesurer `show()` avec `ticks_us()` et `ticks_diff()`. Toutes les couleurs de la scène sont dans la palette de la V1c : elles s'y affichent telles quelles.

## En Arduino

Le même exemple s'appelle [Drawing](../../../../../arduino/reference/exemples/steami-board/ecran/formes.md) dans la bibliothèque Arduino : la même scène, dessinée avec les fonctions de dessin de `Screen`.
