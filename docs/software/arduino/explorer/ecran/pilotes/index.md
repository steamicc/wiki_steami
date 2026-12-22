---
title: Pilotes SSD1327 et GC9A01
sidebar_position: 3
description: "Commander l'écran directement par le pilote de son composant."
---

import { AccueilCartes } from '@site/src/components/AccueilSection';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import EssayerExemple from '@site/src/components/EssayerExemple';

export const cartes = [
{
titre: 'Un cube 3D qui tourne',
texte: 'Un cube en fil de fer, en trois couleurs sur une V1c, en blanc sur une V1a ou une V1b.',
image: '/img/software/micropython/projets/cube-3d.webp',
alt: "L'écran rond affiche un cube en fil de fer, aux arêtes rouges, cyan et jaunes",
lien: '/docs/software/arduino/explorer/ecran/pilotes/cube-3d',
},
{
titre: 'Un œil qui cligne',
texte: 'Une animation en quatre dessins de 16 × 16 points (V1a, V1b).',
image: '/img/diagrams/ecran-spi-v1c.svg',
alt: 'Schéma du bus SPI entre le microcontrôleur et l’écran',
lien: '/docs/software/arduino/explorer/ecran/pilotes/oeil',
},
];

# Pilotes SSD1327 et GC9A01

Le pilote de l'écran de chaque release offre ce que la classe `SteamiScreen` n'a pas, comme les 16 niveaux de gris en valeurs brutes ou les couleurs RGB565 du GC9A01. Il ne marche que sur une carte qui a cet écran.

<ReleaseTabs>
<Release releases="v1a v1b">

Écran OLED rond 128 × 128, 16 niveaux de gris (contrôleur SSD1327). Pilote : bibliothèque STeaMi.

```cpp file=.external/arduino-steami-sample/examples/ecran/driver-ssd1327/driver-ssd1327.ino

```

<EssayerExemple id="ecran/driver-ssd1327" source="sample" />

Le dessin se fait en mémoire (`fill`, `pixel`, `line`, `fillRect`, `text`) ; rien n'apparaît avant l'appel à `show()`. Les couleurs vont de `0` (noir) à `15` (blanc).

Exemples à essayer sur la carte : [Exemples SSD1327](/docs/software/arduino/reference/exemples/ssd1327).

</Release>
<Release releases="v1c">

Écran TFT rond 240 × 240 en couleur (contrôleur GC9A01). Pilote : bibliothèque STeaMi.

```cpp file=.external/arduino-steami-sample/examples/ecran/driver-gc9a01/driver-gc9a01.ino

```

<EssayerExemple id="ecran/driver-gc9a01" source="sample" />

Le dessin se fait en mémoire, avec les mêmes fonctions que l'écran des V1a et V1b (`fill`, `pixel`, `line`, `fillRect`, `text`) ; rien n'apparaît avant l'appel à `show()`. Les couleurs sont au format RGB565 : constantes `GC9A01_RED`, `GC9A01_BLUE`, `GC9A01_YELLOW`…, ou `SteamiGC9A01::color565(r, g, b)` à partir de valeurs de 0 à 255.

`text(texte, x, y, couleur)` écrit avec une petite police de 5 × 7 pixels, 6 pixels par caractère, sans option de taille ; `(x, y)` est le coin en haut à gauche de la première lettre. Les lettres accentuées ne s'affichent pas.

L'écran est rond : les coins de l'image ne s'affichent pas. Le plus grand carré entièrement visible va de `(36, 36)` à `(203, 203)`.

L'image occupe 115 200 octets de mémoire vive, plus de la moitié de celle disponible pour un programme. Cette mémoire est réservée par `begin()` pendant l'exécution : le rapport de compilation de l'IDE ne la compte pas. Si l'écran reste noir dans un programme plus gros, c'est que la mémoire manque.

Les exemples **STeaMi → GC9A01** reprennent ceux de l'écran des V1a et V1b, en couleur (**color_palette**…).

Exemples à essayer sur la carte : [Exemples GC9A01](/docs/software/arduino/reference/exemples/gc9a01).

</Release>
</ReleaseTabs>

## Deux animations

Le cube dessine avec `SteamiScreen`, sur l'écran de toutes les cartes ; l'œil utilise le pilote SSD1327, donc une V1a ou une V1b.

<AccueilCartes cartes={cartes} />
