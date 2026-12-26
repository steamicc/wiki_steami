---
title: Avec le pilote VL53L1X
sidebar_position: 5
description: 'Tout ce que le composant sait faire, sans passer par la classe.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Avec le pilote VL53L1X

Ce croquis lit le capteur directement avec `SteamiVL53L1X`, sans passer par `SteamiDistance` ni `SteamiProximity`, et écrit chaque nouvelle distance dans le moniteur série.

Composant VL53L1X, présent sur toutes les releases. Pilote : bibliothèque STeaMi.

```cpp file=.external/arduino-steami-sample/examples/distance/driver-vl53l1x/driver-vl53l1x.ino

```

<EssayerExemple id="distance/driver-vl53l1x" source="sample" />

## Essayer

[![Le capteur envoie de la lumière dans un cône d'environ 27° : elle va jusqu'à la main et revient ; une main au bord du cône est mesurée, une main à côté n'est pas vue](/img/diagrams/distance-pilote.svg)](pathname:///img/diagrams/distance-pilote.svg)

1. Poser la carte à plat, écran vers le haut. Le capteur est juste à droite de l'écran. Placer une main à environ 20 cm au-dessus : le moniteur série écrit par exemple `Distance : 200 mm`.
2. Écarter la main sur le côté, lentement, à la même hauteur : la distance reste proche tant que la main touche le cône, puis passe à celle de l'objet suivant, par exemple le plafond.
3. Recommencer plus haut : le cône est plus large, la main sort plus loin de l'axe du capteur.
4. Diriger la carte vers un endroit sans objet à portée : le moniteur série écrit `Distance : 0 mm`. Le pilote donne 0 quand la mesure n'est pas valable, alors que `SteamiDistance` donne -1.

## Comment ça marche

Le capteur envoie de brèves impulsions de lumière infrarouge et chronomètre leur aller-retour. `dataReady()` dit si une nouvelle mesure est prête, et `distanceMm()` la donne en millimètres.

Les exemples **STeaMi → VL53L1X** montrent aussi un compteur de passages (**ObjectCounter**) et un geste de la main devant le capteur qui allume ou éteint la LED (**GestureDetection**). Voir aussi [Une alarme de proximité](/docs/software/arduino/explorer/distance/alarme) et [Le radar de recul](/docs/software/arduino/projets/instruments/parking-sensor).

Exemples à essayer sur la carte : [Exemples VL53L1X](/docs/software/arduino/reference/exemples/vl53l1x).
