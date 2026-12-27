---
title: Un œil qui cligne
sidebar_position: 2
description: 'Une animation en quatre dessins de 16 × 16 points, sur toutes les cartes.'
---

<!-- cspell:ignore activites projets -->

# Un œil qui cligne

**Ce qu'on observe** : un œil stylisé, dessiné en gros carrés blancs, au-dessus et un peu à gauche du centre de l'écran : un contour arrondi, un peu irrégulier sur la droite, avec des motifs à l'intérieur. Il reste ouvert un peu plus d'une seconde et demie (1,2 seconde au tout premier tour), puis cligne en un tiers de seconde environ : il se plisse, se ferme, et il n'en reste qu'un trait horizontal dans le contour, puis se rouvre. Il recommence ensuite sans fin, environ toutes les deux secondes. **Arrêter** efface l'écran. Le programme tourne aussi sur la V1c, où l'œil est agrandi à la taille de l'écran de 240 pixels.

![L'écran rond, quatre fois : l'œil ouvert, plissé, mi-clos et fermé, en gros carrés blancs](/img/software/micropython/jumelles/ecran-oeil-v1c.webp)

```python file=.external/micropython-steami-sample/examples/ssd1327/blink-animation/main.py

```

**Dossier** : <LienSample id="ssd1327/blink-animation" />.

**Comment ça marche** : les quatre images de l'œil, ouvert, plissé, mi-clos et fermé, sont des dessins de 16 × 16 points : seize nombres de 16 bits par image (`OEIL_OUVERT`, `OEIL_PLISSE`, `OEIL_MI_CLOS`, `OEIL_FERME`), un par rangée, le point de gauche dans le bit de poids fort. Chaque nombre est écrit en binaire (`0b…`) : l'image se lit directement dans les 0 et les 1. Il n'y a que ces quatre images.

<!-- cspell:disable-next-line -->

La fonction `dessiner_oeil()` efface l'écran avec `clear()`, puis parcourt les 16 × 16 points du dessin : pour chaque point allumé, `rect(…, fill=True)` dessine un carré plein de `ECHELLE` pixels de côté, en blanc, puis `show()` envoie l'image. `ECHELLE` vaut `ecran.u(6)` : 6 pixels sur l'écran de 128 pixels, soit un œil de 96 × 96 pixels, et 11 pixels sur celui de la V1c. Le dessin de l'œil n'occupe que le haut et la gauche de l'image agrandie : les colonnes 0 à 11 et les rangées 1 à 7. À l'écran de 128 pixels, il va donc de `x = 16` à `x = 87` et de `y = 22` à `y = 63`, d'où sa place au-dessus du centre.

La boucle joue les huit images de `IMAGES` : ouvert, plissé, mi-clos, fermé, fermé, mi-clos, plissé et ouvert, chacune suivie de son attente, prise dans `PAUSES`. Les six images du clignement durent 60 + 50 + 40 + 40 + 50 + 60 = 300 ms en tout. L'œil ouvert reste 400 ms à la fin d'un tour, puis 1 200 ms au début du suivant, soit 1,6 s. Un tour compte 1,9 s d'attente, plus le temps de dessiner et d'envoyer les huit images.

La boucle tourne dans un bloc `try` : **Arrêter** l'interrompt par Ctrl-C, ce qui lève l'exception `KeyboardInterrupt`, que le programme ignore. Le bloc `finally` efface ensuite l'écran avec `clear()` et `show()`, avant que MicroPython ne redémarre.

Le croquis Arduino de la page [Un œil qui cligne](/docs/software/arduino/explorer/ecran/pilotes/oeil) joue la même animation, avec les mêmes images et les mêmes durées, en blanc, sur l'écran SSD1327 seul.
