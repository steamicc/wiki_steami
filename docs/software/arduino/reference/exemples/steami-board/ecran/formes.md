---
title: 'Exemple Drawing : formes'
sidebar_position: 1
sidebar_label: 'Formes'
description: 'Exemple Drawing de la bibliothèque STeaMi : dessiner une galerie de formes et de texte avec SteamiDisplay, le même programme sur les trois releases.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemple Drawing : formes

Exemple **Drawing** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : dessiner une galerie de formes et de texte avec `SteamiDisplay`, en plaçant tout à partir du centre de l'écran, pour que le même programme donne la même scène sur les trois releases.

## Ce qu'on observe

L'écran affiche une galerie de formes, centrée sur la partie ronde de la carte. Un cercle gris foncé suit le bord de l'écran, et une jauge en arc de cercle, ouverte vers le bas, est remplie de vert sur sa moitié gauche. En haut, `STeaMi` s'écrit en blanc et, juste en dessous, `20°C é` en jaune. Au milieu, un rectangle bleu dans un cadre gris clair, à gauche, fait face à un disque rouge, à droite. En bas, un trait gris horizontal passe au-dessus d'un triangle jaune pointe en haut. Sur une V1c, ces formes sont en couleur ; sur une V1a ou une V1b, la même scène s'affiche en niveaux de gris, à la taille de l'écran, et la seconde ligne s'écrit `20°C e`, sans accent.

L'image ne change plus ensuite. Après la ligne de la release, par exemple `[STeaMi] Board V1c (read from the board config, revision 131)`, la console écrit toutes les deux secondes le temps mis à envoyer l'image à l'écran, en microsecondes : `show(): <durée> us`.

![Écran rond d'une V1c pendant l'exemple Drawing : à gauche, un arc vert clair, prolongé à droite par le fond gris très foncé de la jauge ; en haut, STeaMi en blanc et 20°C é en jaune ; au milieu, un rectangle bleu à gauche et un disque rouge à droite, au-dessus d'un trait gris ; en bas, un triangle jaune pointe en haut](/img/software/arduino/steami-board-screen-drawing.webp)

Sur la capture, le fond gris très foncé de la jauge prolonge l'arc vert à droite.

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Drawing/Drawing.ino

```

<EssayerExemple id="STEAMI_BOARD/Drawing" />

## Comment ça marche

Les fonctions de dessin, les couleurs et le texte sont décrits dans [Dessiner](../../../../explorer/ecran/dessiner/index.md). Cette page ne garde que ce que l'exemple ajoute.

`SteamiDisplay screen;` crée la classe de l'écran, sans toucher au matériel. `screen.begin()` choisit l'écran de la release : le GC9A01 sur une V1c (voir les [exemples GC9A01](../../gc9a01.md)), le SSD1327 sur une V1a ou une V1b (voir les [exemples SSD1327](../../ssd1327.md)). Il démarre l'écran avec une image en mémoire vive, de 115 200 octets d'un seul bloc sur une V1c et de 8 192 octets sur une V1a ou une V1b. C'est pourquoi l'exemple appelle `screen.begin()` au tout début de `setup()`, tant que la mémoire est encore libre.

Le programme place chaque forme à partir du centre (`centerX()`, `centerY()`, `radius()`), avec des fractions du rayon `r` : le même code dessine la même scène sur les deux écrans. `s` vaut 2 sur l'écran de 240 pixels et 1 sur celui de 128 pixels : il ne règle que la jauge, son épaisseur (6 × s) et son écart au bord de l'écran (4 × s). Le texte garde la taille de la police de l'écran : des caractères de 8 pixels de large et 16 de haut sur une V1c (la police Spleen), de 8 × 8 pixels sur une V1a ou une V1b. `textWidth()` sert à centrer les deux textes, en comptant les caractères et non les octets : `°` et `é` occupent deux octets chacun en UTF-8, mais un seul caractère. `textHeight()` donne 16 pixels sur une V1c et 8 sur une V1a ou une V1b : la seconde ligne commence une ligne et demie sous la première. Sur une V1c, `é` est dessiné avec son accent ; sur une V1a ou une V1b, la police n'a pas de lettres accentuées et `é` s'affiche `e`. `°` a son propre dessin sur les deux écrans.

La jauge est tracée avec `arc(x, y, rayon, début, étendue, couleur, épaisseur)` : elle part de 225°, en bas à gauche, le fond gris très foncé s'étend sur 270° jusqu'en bas à droite, et le vert, sur 135°, s'arrête en haut. Sur une V1a ou une V1b, chaque couleur `SteamiRgb` devient l'un des 16 niveaux de gris d'après sa luminosité : le jaune et le vert, clairs, ressortent plus que le rouge et le bleu. Ce qui dépasse de l'écran est coupé, sans erreur.

`setup()` dessine la scène une seule fois ; `loop()` renvoie la même image toutes les deux secondes, seulement pour mesurer `show()` avec `micros()`. L'envoi prend au moins 58 ms environ sur une V1c et 8,2 ms environ sur une V1a ou une V1b, dont l'image est 14 fois plus petite.

Si `begin()` échoue, la bibliothèque écrit un message codé (voir [Si l'écran ne démarre pas](../../../../explorer/ecran/index.md#si-lécran-ne-démarre-pas)), puis l'exemple écrit `No screen:` suivi du texte de `error()`, et plus rien ensuite. Quand la release reste inconnue (message `E01`), le message est `[STeaMi] SteamiDisplay: cannot tell if this board is a V1a/V1b or a V1c. Add #define STEAMI_BOARD_V1C (or V1B) before #include <STeaMi.h>. (E30)`, puis `No screen: unknown board` : forcer la release (voir [Forcer la release](/docs/software/arduino/explorer/avance/carte/forcer)). Quand l'image de la V1c ne trouve pas 115 200 octets d'un seul bloc, le message est `E31`, puis `No screen: no memory`. Dans les deux cas, `loop()` teste `isAvailable()` et ne fait rien.

Cet exemple marche sur les trois releases. Les exemples GC9A01 et SSD1327, eux, appellent directement le driver de leur écran et ne marchent que sur leur release.

## En MicroPython

Le même exemple s'appelle [Formes](../../../../../micropython/reference/exemples/steami-board/ecran/formes.md) dans la couche MicroPython.
