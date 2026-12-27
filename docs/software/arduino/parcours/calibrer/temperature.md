---
title: Calibrer la température
sidebar_position: 2
description: "Corriger l'échauffement de la carte avec un thermomètre."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Calibrer la température

Comparer la température de la carte à celle d'un thermomètre, corriger l'écart, puis vérifier : c'est la [démarche](/docs/software/arduino/parcours/calibrer#demarche) commune aux quatre capteurs. Le croquis des élèves n'écrit rien sur la carte : la correction disparaît quand il s'arrête (voir [Calibrer les capteurs](/docs/software/arduino/parcours/calibrer)).

**Ce que mesure le capteur** : le capteur de température de la carte, le BME280 sur une V1c, le WSEN-HIDS sur une V1a ou une V1b, en °C.

**Pourquoi il se trompe** : le composant a son propre décalage, mais surtout **la carte chauffe**. Le processeur, l'écran et la radio dégagent de la chaleur, et le capteur mesure la température de la carte, plus chaude que l'air. Sur une V1c de l'équipe, l'écart mesuré était d'environ 4,7 °C, et de 5,3 °C avec la radio Bluetooth en écoute continue : c'est un ordre de grandeur, qui change d'une carte et d'une utilisation à l'autre.

**La référence** : un thermomètre posé à côté de la carte.

![La carte, qui chauffe, affiche 27,8 °C ; à côté d’elle, un thermomètre indique 23,1 °C. L’écart est de 4,7 °C. Retiré à chaque mesure, il ramène la valeur corrigée à 23,1 °C, celle de l’air.](/img/diagrams/parcours-calibrer-temperature.svg)

**Matériel** : une carte, V1a, V1b ou V1c, et un thermomètre. Laisser la carte et le thermomètre une dizaine de minutes côte à côte, loin d'une main, d'une lampe, d'une fenêtre au soleil ou d'un ordinateur, avant de mesurer.

## Mesurer à côté d'un thermomètre {#temperature-mesurer}

Le croquis affiche la température du capteur, moyennée sur les 10 dernières secondes. Quand elle ne bouge plus, appuyer sur **MENU** : l'écran propose la valeur mesurée, que **A** (−0,1 °C) et **B** (+0,1 °C) amènent à la valeur lue sur le thermomètre ; **MENU** la valide. Le croquis affiche l'écart, mesure − référence.

**En MicroPython** : [Calibrer la température](/docs/software/micropython/parcours/calibrer/temperature).

```cpp file=.external/arduino-steami-sample/examples/activites/calibration-temperature/calibration-temperature.ino

```

<EssayerExemple id="activites/calibration-temperature" source="sample" />

## Corriger la température {#temperature-corriger}

L'écran affiche ensuite en continu la mesure du capteur et la valeur corrigée, mesure − écart. Celle-ci suit le thermomètre.

L'écart trouvé contient l'échauffement de la carte : il ne vaut que pour la même utilisation, écran allumé et même alimentation. Une carte qui affiche autre chose, ou qui écoute la radio en continu, chauffe différemment.

## Vérifier sur la durée {#temperature-verifier}

Laisser le croquis tourner, puis comparer de nouveau la valeur corrigée au thermomètre après un changement de température de la salle (aération, chauffage). Un écart qui revient montre que la correction ne dépend pas seulement d'un décalage : c'est l'objet de l'encart lycée.

L'humidité relative dépend de la température : à côté d'un hygromètre, la carte, plus chaude que l'air, affiche une humidité plus basse. Pour comparer, ramener l'humidité de l'hygromètre à la température de la carte, avec la formule de Magnus du [point de rosée](/docs/software/arduino/explorer/environnement/point-de-rosee).

:::tip Au lycée

Après le premier point, placer la carte et le thermomètre dans un lieu nettement plus chaud ou plus froid, au moins 5 °C d'écart (dehors, près d'un radiateur), attendre de nouveau, puis appuyer sur **MENU** pour un second point. Le croquis calcule le gain et le décalage, valeur corrigée = mesure × gain + décalage, puis corrige avec eux. Deux points trop proches sont refusés. Un troisième appui recommence avec un seul point. Les pilotes ont aussi une méthode pour cette correction à deux points, `calibrateTemperature(refLow, measuredLow, refHigh, measuredHigh)` (voir [les pilotes](/docs/software/arduino/explorer/environnement/pilote)).

:::

## Enregistrer la correction de la température {#temperature-enseignant}

Pour l'enseignant, deux opérations distinctes :

1. **Aligner les capteurs de la carte entre eux.** Le LIS2MDL et l'ISM330DL mesurent aussi une température. L'exemple [`calibrate_temperature`](/docs/software/arduino/reference/exemples/steami-config/calibrations#calibrate_temperature) de la bibliothèque STeaMi leur donne un décalage pour qu'ils mesurent comme le capteur de référence. Il ne corrige pas la référence elle-même, et remet sa correction à gain 1 et décalage 0.
2. **Corriger le capteur de référence d'après le thermomètre**, avec le croquis ci-dessous, **après** l'exemple précédent s'il sert aussi. Il affiche en continu la mesure du capteur seul, moyennée sur les 10 dernières secondes ; quand elle ne bouge plus, **MENU** la retient. Il fait ensuite régler la valeur du thermomètre avec **A** et **B**, puis affiche le décalage à enregistrer, référence − mesure, avec un gain de 1. **A** l'enregistre sur la carte (clé `tc`), **B** annule sans rien écrire. Il relit ensuite la zone de configuration et affiche le décalage relu. La classe `SteamiTemperature` applique ensuite cette correction d'elle-même.

**En MicroPython** : [Enregistrer la correction de la température](/docs/software/micropython/parcours/calibrer/temperature#temperature-enseignant).

```cpp file=.external/arduino-steami-sample/examples/activites/calibration-temperature-reference/calibration-temperature-reference.ino

```

<EssayerExemple id="activites/calibration-temperature-reference" source="sample" confirmation="Écrit la correction du capteur de température de référence (clé tc) dans la zone de configuration du DAPLink, après un appui sur A ; les autres réglages de la zone sont gardés" />

Le croquis ne laisse rien écrit quand la release n'est pas reconnue, quand le capteur ne répond pas, ou quand la zone de configuration est absente ou illisible : il en donne la raison sur le moniteur série, avec les messages de l'exemple `calibrate_temperature`. Il refuse aussi un décalage de plus de 15 °C, plus sûrement une erreur de saisie ou de thermomètre qu'un défaut du capteur : l'écran affiche « Décalage trop grand », rien n'est écrit, et il faut le relancer après avoir vérifié le thermomètre.
