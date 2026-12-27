---
title: Une jauge de distance à l'écran
sidebar_position: 4
description: "Un anneau qui se remplit quand un objet s'approche, et la distance au centre."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Une jauge de distance à l'écran

![Loin d'un grand anneau, le personnage le voit presque vide ; tout près, l'anneau est presque plein](/img/software/explorer/distance-jauge-banniere.webp)

Ce croquis fait de la carte un radar de recul : un anneau se remplit sur l'écran quand un objet s'approche, et la distance s'écrit au centre.

**Matériel** : la carte seule.

**À l'écran** : `RADAR` s'écrit en gris en haut, la distance en grands chiffres blancs au centre, par exemple `412`, avec `mm` en dessous, et `Proximité` en gris foncé en bas. Un anneau gris foncé, ouvert en bas, suit le bord de l'écran : il se remplit depuis le bas à gauche, dans le sens des aiguilles d'une montre. L'image est refaite à chaque nouvelle mesure, environ cinq fois par seconde.

`0` et `1000` s'écrivent en petits chiffres gris aux deux bouts de l'anneau : ce sont les bornes de la proximité, pas celles de la distance. `0`, au bout où l'anneau commence, correspond à un objet à 1 m ; `1000`, au bout où il finit, à un objet contre le capteur.

Sur une V1a ou une V1b, la même disposition s'affiche en niveaux de gris sur l'écran de 128 pixels. Les trois couleurs de l'anneau s'y distinguent à peine : le gris et le rouge y deviennent le même gris, et le gris clair n'a qu'un niveau de plus, sur 16. La longueur de l'anneau reste alors le seul repère.

Le moniteur série écrit seulement `VL53L1X : jauge sur l'écran` au démarrage : les distances ne s'affichent que sur l'écran. Si le capteur ne répond pas, le moniteur série écrit `VL53L1X absent. Vérifier le bus I2C interne.`, l'écran affiche `RADAR`, puis `VL53L1X` et `absent` en rouge en bas, et l'exemple s'arrête.

```cpp file=.external/arduino-steami-sample/examples/vl53l1x/radar-screen/radar-screen.ino

```

<EssayerExemple id="vl53l1x/radar-screen" source="sample" />

## Essayer

[![Quatre écrans : à plus de 1 m, anneau vide et Hors de portée ; à 80 cm, anneau peu rempli et gris ; à 45 cm, à moitié rempli et gris clair ; à 15 cm, presque plein et rouge](/img/diagrams/distance-jauge.svg)](pathname:///img/diagrams/distance-jauge.svg)

1. Poser la carte à plat, écran vers le haut. Le capteur est juste à droite de l'écran. Sans rien à moins de 1 m, l'anneau reste vide et l'écran affiche `----`, puis `Hors de portée` en bas.
2. Placer une main à environ 80 cm au-dessus : la distance s'affiche et l'anneau commence à se remplir, en gris.
3. Descendre la main sous 60 cm : l'anneau s'allonge et passe au gris clair.
4. Descendre sous 30 cm : l'anneau passe au rouge. Il est presque plein quand la main arrive tout contre le capteur.

## Comment ça marche

La lecture du capteur suit le squelette de [BasicDistance](/docs/software/arduino/reference/exemples/vl53l1x#basicdistance), avec un test `dataReady()` toutes les 5 ms. Le dessin utilise la classe `SteamiScreen`, présentée dans [Écran](/docs/software/arduino/explorer/ecran) : chaque nouvelle mesure refait toute l'image, de `clear()` à `show()`, puis le programme fait une pause de 50 ms (`LOOP_MS`). `screen.begin()` vient en premier dans `setup()`, avant `sensor.begin()` : sur une V1c, l'image de l'écran occupe 115 200 octets d'un seul bloc, plus faciles à trouver tant que la mémoire est encore libre (voir [Drawing](/docs/software/arduino/reference/exemples/steami-board/ecran/formes)). L'exemple ne teste pas ce que renvoie `screen.begin()`.

- `proximity = MAX_DISTANCE_MM - distance` retourne la distance : la proximité vaut 0 pour un objet à 1 m et grandit quand il s'approche. `gauge(proximity, 0, MAX_DISTANCE_MM, couleur)` trace l'anneau de [ScreenGauge](/docs/software/arduino/reference/exemples/steami-board/ecran/jauge) et en remplit la fraction `proximity / 1000`. `gauge(distance, MAX_DISTANCE_MM, 0, couleur)`, avec la borne basse plus grande que la borne haute, remplirait l'anneau de la même façon, mais écrirait `1000` et `0`, les bornes de la distance.
- `proximityColor()` choisit la couleur du remplissage à chaque image : `STEAMI_RED` quand la proximité dépasse 700 mm (`RED_PROXIMITY_MM`), `STEAMI_LIGHT` quand elle dépasse 400 mm (`LIGHT_PROXIMITY_MM`), `STEAMI_GRAY` sinon. Sur l'écran en niveaux de gris, la partie remplie est éclaircie au besoin pour rester au moins 4 niveaux au-dessus du fond gris foncé : c'est ce qui rend le gris et le rouge identiques sur une V1a ou une V1b.
- `outOfRange` traite `0` comme une absence de mesure, et toute distance au-delà de 1 m comme hors de portée. L'anneau est alors tracé avec une proximité de 0 : il reste vide, et sa couleur, `STEAMI_DARK`, ne se voit pas. `value("----", "mm")` montre que `value()` accepte aussi un texte, écrit tel quel à la place du nombre.
- La jauge vient juste après `clear()` : le titre, la valeur et le sous-titre s'écrivent ensuite par-dessus l'anneau. `distance` est un entier : `value(distance, "mm")` l'écrit sans décimale.

**Voir aussi** : [Mesurer la distance](/docs/software/arduino/explorer/distance/mesurer).
