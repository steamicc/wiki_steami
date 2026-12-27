---
title: Un œil qui cligne
sidebar_position: 2
description: 'Une animation en quatre dessins de 16 × 16 points (V1a, V1b).'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Un œil qui cligne

Ce croquis demande une V1a ou une V1b : il utilise le pilote de leur écran SSD1327.

**Ce qu'on observe** : un œil stylisé, dessiné en gros carrés blancs, au-dessus et un peu à gauche du centre de l'écran : un contour arrondi, un peu irrégulier sur la droite, avec des motifs à l'intérieur. Il reste ouvert un peu plus d'une seconde et demie (1,2 seconde au tout premier tour), puis cligne en un tiers de seconde environ : il se plisse, se ferme, et il n'en reste qu'un trait horizontal dans le contour, puis se rouvre. Il recommence ensuite sans fin, environ toutes les deux secondes. La console n'écrit rien. Le message `SSD1327 absent`, prévu dans le croquis, ne s'affiche jamais : `begin()` envoie ses commandes à l'écran sans rien lire en retour et renvoie toujours `true`, même sur une carte qui n'a pas cet écran.

![L'écran rond, quatre fois : l'œil ouvert, plissé, mi-clos et fermé, en gros carrés blancs](/img/software/micropython/jumelles/ecran-oeil-v1c.webp)

```cpp file=.external/arduino-steami-sample/examples/ssd1327/blink-animation/blink-animation.ino

```

**Comment ça marche** : les quatre images de l'œil, ouvert, plissé, mi-clos et fermé, sont des images monochromes de 16 × 16 pixels, au format MONO_HLSB : 1 bit par pixel, deux octets par rangée, le pixel de gauche dans le bit de poids fort. Une image tient en 32 octets, quatre fois moins qu'au format GS4 de [bitmap](/docs/software/arduino/reference/exemples/ssd1327#bitmap), mais n'a que deux couleurs, allumé ou éteint. Chaque octet est écrit en binaire (`0b…`) : l'image se lit directement dans les 0 et les 1.

La fonction `drawEye()` efface le framebuffer avec `fill(0)`, puis, pour chaque bit à 1, dessine avec `fillRect()` un carré plein de 6 × 6 pixels au niveau 15 : l'image est agrandie six fois, à 96 × 96 pixels, et envoyée avec `show()`. Cette image agrandie est centrée, à 16 pixels des bords, mais le dessin de l'œil n'en occupe que le haut et la gauche : les colonnes 0 à 11 et les rangées 1 à 7. À l'écran, il va donc de `x = 16` à `x = 87` et de `y = 22` à `y = 63`, d'où sa place au-dessus du centre.

`loop()` joue les huit images du tableau `BLINK_FRAMES` : ouvert, plissé, mi-clos, fermé, fermé, mi-clos, plissé et ouvert, chacune suivie de son attente, prise dans `FRAME_DELAYS`. Les six images du clignement durent 60 + 50 + 40 + 40 + 50 + 60 = 300 ms en tout. L'œil ouvert reste 400 ms à la fin d'un tour, puis 1 200 ms au début du suivant, soit 1,6 s. Un tour compte 1,9 s d'attente, plus le dessin et l'envoi des huit images, d'au moins 8,2 ms chacun.

Le programme MicroPython de la page [Un œil qui cligne](/docs/software/micropython/explorer/ecran/pilotes/oeil) joue la même animation, sur l'écran de toutes les cartes.

<EssayerExemple id="ssd1327/blink-animation" source="sample" />
