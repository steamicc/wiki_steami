---
title: Calibrations des capteurs
sidebar_position: 4
description: 'Comprendre comment la carte corrige ses capteurs avec les calibrations enregistrées.'
---

# Calibrations des capteurs

![Un personnage pose un poids sur une balance penchée ; un autre tient un niveau à bulle](/img/software/explorer/fichiers-calibrations-banniere.webp)

## Une calibration appliquée sans rien faire

Les calibrations enregistrées dans la zone (température, accéléromètre, boussole, microphone) sont appliquées d'elles-mêmes : les blocs des capteurs donnent des mesures corrigées, sans rien à ajouter au programme.

[![Un capteur mesure 24,8 °C. Avec une calibration enregistrée de −0,5 °C, le programme reçoit 24,3 °C ; sans calibration, il reçoit 24,8 °C](/img/diagrams/fichiers-calibrations.svg)](pathname:///img/diagrams/fichiers-calibrations.svg)

Pour savoir si la carte garde une calibration, lancer le programme de [Lire la configuration](./configuration.md#lire-la-configuration), qui ne modifie rien.

Les outils qui mesurent et enregistrent ces calibrations sont en MicroPython : voir [Calibrer les capteurs](../../../micropython/reference/exemples/steami-config/calibrations.md). L'activité [Calibrer les capteurs](../../parcours/calibrer/index.md) explique la démarche, capteur par capteur.
