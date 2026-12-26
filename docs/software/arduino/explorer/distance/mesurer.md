---
title: Mesurer la distance
sidebar_position: 1
description: "La distance de l'objet le plus proche, en millimètres ou en centimètres."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Mesurer la distance

![Un personnage éclaire un mur avec une lampe ; la lumière fait l'aller-retour pendant qu'un autre tient un mètre ruban](/img/software/explorer/distance-mesurer-banniere.webp)

Ce croquis écrit dans le moniteur série, deux fois par seconde, la distance de l'objet le plus proche.

```cpp file=.external/arduino-steami-sample/examples/distance/mesure/mesure.ino

```

<EssayerExemple id="distance/mesure" source="sample" />

## Essayer

[![Carte à plat et main au-dessus du capteur : à 25 cm, 250 mm ; à 10 cm, 100 mm ; rien à portée, -1, pas de mesure](/img/diagrams/distance-mesurer.svg)](pathname:///img/diagrams/distance-mesurer.svg)

1. Téléverser le croquis et ouvrir le moniteur série.
2. Poser la carte à plat, écran vers le haut. Le capteur est juste à droite de l'écran. Placer une main à environ 25 cm au-dessus : le moniteur série écrit par exemple `Distance : 250 mm`.
3. Descendre la main à environ 10 cm : la valeur baisse, vers `Distance : 100 mm`.
4. Retirer la main : le capteur mesure alors l'objet suivant, par exemple le plafond. Si rien n'est à portée, le moniteur série écrit `Distance : -1 mm`.

## Comment ça marche

Le capteur VL53L1X mesure la distance de l'objet le plus proche en face de lui. `read()` donne la distance en millimètres, et `cm()` en centimètres. `read()` renvoie `-1`, et `cm()` renvoie `NAN`, quand le capteur ne répond pas, ne donne pas de résultat à temps ou déclare la mesure non valable, en particulier quand rien n'est à portée. Une vraie distance de 0 mm se lit aussi `-1`.
