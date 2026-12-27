---
title: Calibrer l'accéléromètre
sidebar_position: 1
description: "Poser la carte à plat et corriger l'écart à la pesanteur."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Calibrer l'accéléromètre

Comparer l'accéléromètre à la pesanteur, corriger son décalage, puis vérifier : c'est la [démarche](/docs/software/arduino/parcours/calibrer#demarche) commune aux quatre capteurs. Le croquis des élèves n'écrit rien sur la carte : la correction disparaît quand il s'arrête (voir [Calibrer les capteurs](/docs/software/arduino/parcours/calibrer)).

**Ce que mesure le capteur** : l'accéléromètre ISM330DL mesure l'accélération selon trois axes, en g (1 g ≈ 9,81 m/s²). Immobile, il mesure la pesanteur.

**Pourquoi il se trompe** : chaque axe a un petit décalage, de quelques centièmes de g, qui vient du composant lui-même et de son montage sur la carte.

**La référence** : la pesanteur. Posée à plat sur une table horizontale, écran vers le haut, la carte devrait mesurer (0, 0, −1) g : 0 sur x et y, −1 g sur z, car la pesanteur tire vers le bas, à travers l'écran.

![La carte vue de côté dans trois positions. À plat, écran vers le haut, l’axe z doit donner −1 g : c’est la mesure de départ. Sur un bord, 0 g ; écran vers le bas, +1 g : ces positions servent à vérifier. Exemple de calcul : une mesure de −0,97 g pour une référence de −1,00 g donne un écart de +0,03 g ; la mesure corrigée vaut −1,00 g.](/img/diagrams/parcours-calibrer-accelerometre.svg)

**Matériel** : une carte, V1a, V1b ou V1c, et une table bien horizontale ; un niveau à bulle, ou l'application niveau d'un téléphone, aide à le vérifier.

## Mesurer à plat {#accelerometre-mesurer}

Poser la carte à plat, écran vers le haut, lancer le croquis, puis appuyer sur **A** sans toucher la carte. Le croquis fait la moyenne de 50 lectures sur chaque axe, en une seconde environ, et affiche l'écart à (0, 0, −1) g sur chaque axe, à l'écran et sur le moniteur série.

**En MicroPython** : [Calibrer l'accéléromètre](/docs/software/micropython/parcours/calibrer/accelerometre).

```cpp file=.external/arduino-steami-sample/examples/activites/calibration-accelerometre/calibration-accelerometre.ino

```

<EssayerExemple id="activites/calibration-accelerometre" source="sample" />

## Corriger la mesure {#accelerometre-corriger}

Après la mesure, l'écran affiche en continu l'accélération corrigée, mesure − écart, sur les trois axes. Carte toujours à plat, elle doit être très proche de (0, 0, −1) g. Un nouvel appui sur **A** refait la mesure, par exemple après avoir mieux calé la carte.

## Vérifier dans une autre position {#accelerometre-verifier}

Poser la carte sur un de ses bords, puis sur un autre : un axe doit alors donner +1 ou −1 g, et les deux autres 0. Si la carte était penchée pendant la mesure, l'écart contient cette pente, et la vérification le montre.

:::tip Au lycée

Retourner la carte, écran vers le bas, et appuyer sur **B**, puis la poser dans les 2 secondes : la référence sur z est alors +1 g. Avec les deux mesures de z (écran en haut, écran en bas), le croquis calcule le gain et le décalage de l'axe z, valeur corrigée = mesure × gain + décalage. Un gain proche de 1 montre que la sensibilité du capteur est juste et que seul son décalage compte.

:::

## Enregistrer la calibration de l'accéléromètre {#accelerometre-enseignant}

Pour l'enseignant : l'exemple [`calibrate_accelerometer`](/docs/software/arduino/reference/exemples/steami-config/calibrations#calibrate_accelerometer) de la bibliothèque STeaMi fait la même mesure, carte à plat écran vers le haut, et enregistre les décalages des trois axes sur la carte (clé `ca`). La classe `SteamiAccelerometer` les applique ensuite d'elle-même.
