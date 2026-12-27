---
title: Calibrer la boussole
sidebar_position: 3
description: 'Faire tourner la carte pour trouver le champ à retirer.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Calibrer la boussole

Trouver le champ propre de la carte en la faisant tourner, le retirer, puis vérifier le cap : c'est la [démarche](/docs/software/arduino/parcours/calibrer#demarche) commune aux quatre capteurs. Le croquis des élèves n'écrit rien sur la carte : la correction disparaît quand il s'arrête (voir [Calibrer les capteurs](/docs/software/arduino/parcours/calibrer)).

**Ce que mesure le capteur** : le magnétomètre LIS2MDL mesure le champ magnétique selon trois axes, en µT. La boussole en déduit le cap.

**Pourquoi il se trompe** : le magnétomètre mesure aussi le champ des pièces aimantées de la carte et de ses composants, qui tournent avec elle. Ce champ s'ajoute à celui de la Terre (de 25 à 65 µT selon le lieu), et il est souvent plus fort que lui : sans calibration, le cap est faux.

**La référence** : une propriété du champ terrestre. Quand la carte tourne à plat, le champ terrestre garde la même intensité ; mesuré sur x et y, il décrit un cercle **centré sur zéro**. Le champ de la carte, qui tourne avec elle, décale ce cercle. Le centre du cercle est donc l'écart à corriger : sur chaque axe, il vaut (minimum + maximum) / 2.

![La carte tourne à plat sur la table. Les points mesurés, champ sur x et champ sur y, forment un cercle décalé : son centre est le champ propre de la carte. En retirant ce centre à chaque mesure, le cercle se retrouve centré sur zéro.](/img/diagrams/parcours-calibrer-boussole.svg)

**Matériel** : une carte, V1a, V1b ou V1c, loin des aimants, des câbles et des pièces métalliques (pieds de table, ordinateur). Une boussole, ou l'application boussole d'un téléphone, pour vérifier.

## Faire tourner la carte {#boussole-mesurer}

Appuyer sur **A**, puis, pendant 15 secondes, tourner lentement la carte à plat sur la table, sur au moins un tour complet. Le croquis garde le minimum et le maximum du champ sur x et sur y, puis affiche le centre, à l'écran et sur le moniteur série. Si la carte n'a pas assez tourné (moins de 25 µT entre le minimum et le maximum d'un axe), il demande de recommencer et abandonne la correction précédente.

**En MicroPython** : [Calibrer la boussole](/docs/software/micropython/parcours/calibrer/boussole).

```cpp file=.external/arduino-steami-sample/examples/activites/calibration-boussole/calibration-boussole.ino

```

<EssayerExemple id="activites/calibration-boussole" source="sample" />

## Corriger le champ {#boussole-corriger}

Le croquis retire ensuite le centre à chaque mesure, champ corrigé = mesure − centre, et affiche en continu le cap calculé avec le champ brut et le cap calculé avec le champ corrigé. Le cap vaut 0 quand le haut de l'écran vise le nord magnétique, 90 quand il vise l'est.

## Vérifier le cap {#boussole-verifier}

L'écran affiche aussi l'intensité du champ corrigé, avec son minimum et son maximum depuis la calibration. Si la correction est bonne, cette intensité change peu quand la carte tourne à plat : le cercle est bien centré. Pointer ensuite le haut de l'écran vers des directions connues, avec une boussole ou un plan de la salle : le cap corrigé doit les suivre, le cap brut beaucoup moins.

Une version plus courte laisse `SteamiCompass` faire l'étalonnage au démarrage : pendant les 12 secondes où l'écran affiche « Tourner », tourner lentement la carte dans toutes les directions. Le croquis dessine ensuite une rose des vents qui suit le cap. Pointer le haut de l'écran vers des directions connues : la rose doit les suivre.

```cpp file=.external/arduino-steami-sample/examples/activites/calibration-verifier-cap/calibration-verifier-cap.ino

```

<EssayerExemple id="activites/calibration-verifier-cap" source="sample" />

Le cap vise le nord magnétique, qui s'écarte du nord géographique de quelques degrés au plus en France métropolitaine (voir [Nord géographique](/docs/software/arduino/explorer/mouvement/boussole/a-plat#nord-géographique)).

:::tip Au lycée

Le moniteur série donne aussi le demi-axe, (maximum − minimum) / 2, de chaque axe. Des demi-axes différents sur x et y montrent un cercle écrasé en ellipse, par des pièces métalliques de la carte : un facteur d'échelle par axe le corrige. En basculant aussi la carte dans toutes les directions pendant la mesure, le demi-axe de z apparaît : la calibration en trois dimensions, avec centres et échelles, est celle que fait `SteamiCompass::calibrate()`.

:::

## Enregistrer la calibration de la boussole {#boussole-enseignant}

Pour l'enseignant : `calibrate(12, true)` de `SteamiCompass` mesure pendant 12 secondes, carte tournée dans toutes les directions, et enregistre les centres et les échelles sur la carte (clé `cm`). L'exemple qui le fait est dans [Enregistrer la calibration](/docs/software/arduino/explorer/mouvement/boussole/a-plat#enregistrer-la-calibration).
