---
title: Calibrations des capteurs
sidebar_position: 4
description: 'Comprendre comment la carte corrige ses capteurs avec les calibrations enregistrées.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

# Calibrations des capteurs

![Un personnage pose un poids sur une balance penchée ; un autre tient un niveau à bulle](/img/software/explorer/fichiers-calibrations-banniere.webp)

La zone de configuration peut garder une calibration pour plusieurs capteurs : la température (`tc`, gain et décalage par capteur), l'accéléromètre (`ca`), la boussole (`cm`) et le microphone (`mi`). Les clés et leur sens sont les mêmes qu'en [MicroPython](../../../micropython/explorer/fichiers/calibrations.md). Écrire une calibration et les outils pour la mesurer : voir [Reconnaître la carte](../avance/carte/index.md#calibrations) et les exemples **STeaMi → STEAMI_CONFIG**. Ils **écrivent dans la zone de configuration** avec `save()` : lire les mises en garde de [Modifier la configuration](./configuration.md#modifier-la-configuration) avant de les lancer. L'activité [Calibrer les capteurs](../../parcours/calibrer/index.md) explique la démarche, capteur par capteur.

## Une calibration appliquée sans rien faire

Les classes de mesure (`SteamiTemperature`, `SteamiAccelerometer`, `SteamiMagnetometer`…) appliquent ces calibrations automatiquement, une fois par composant, dans `begin()` ou à la première mesure, même quand la release est forcée : le programme n'a rien à faire. `Steami.printInfo()` ajoute alors `, calibrated` à la ligne du composant, par exemple `BME280 0x76 OK, calibrated`. Il n'a pas de ligne pour le microphone, qui n'est pas sur le bus I²C : `Steami.calibrated(SteamiChip::IMP34DT05)` indique si la calibration `mi` a été appliquée. Ce programme ne modifie rien : il fait une mesure avec trois classes, puis affiche l'état des composants.

```cpp file=.external/arduino-steami-sample/examples/stockage/calibration-appliquee/calibration-appliquee.ino

```

<EssayerExemple id="stockage/calibration-appliquee" source="sample" />

### Essayer

[![Un capteur mesure 24,8 °C. Avec une calibration enregistrée de −0,5 °C, le programme reçoit 24,3 °C ; sans calibration, il reçoit 24,8 °C](/img/diagrams/fichiers-calibrations.svg)](pathname:///img/diagrams/fichiers-calibrations.svg)

1. Poser la carte à plat et téléverser le croquis : le moniteur série écrit la température, l'accélération et le champ magnétique, puis une ligne par composant de la carte. S'il reste vide, appuyer sur le bouton **Reset**.
2. Chercher `, calibrated` à la fin des lignes. La ligne `ISM330DL` concerne l'accélération et la ligne `LIS2MDL` le champ magnétique. Pour la température, c'est `BME280` sur une V1c. Sans ce mot, aucune calibration n'est appliquée à ce capteur, et sa mesure est donnée telle quelle.
3. Ne pas s'inquiéter des lignes `not tried` : le croquis ne s'est pas servi de ces composants.
4. Téléverser ensuite [show_config](../../reference/exemples/steami-config/lecture.md#show_config), qui ne modifie rien non plus : il affiche les corrections enregistrées, par exemple `bme280: 1.0000 / -0.5000`, le gain puis le décalage.

### Comment ça marche

Sans zone de configuration, ou sans calibration pour un composant, les mesures ne changent pas. Un pilote créé dans le programme, comme `SteamiBME280 bme(Steami.wire())`, ne reçoit pas la calibration : pour des mesures calibrées, garder les classes de mesure, ou le pilote partagé (`Steami.bme280()`) après `Steami.calibrate(SteamiChip::BME280)`.

Exemples à essayer sur la carte : [Exemples DAPLINK_BRIDGE](../../reference/exemples/daplink-bridge.md), [Exemples DAPLINK_FLASH](../../reference/exemples/daplink-flash.md) et [Exemples STEAMI_CONFIG](../../reference/exemples/steami-config/index.md).
