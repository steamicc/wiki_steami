---
title: Fichiers et réglages
sidebar_position: 11
description: 'Choisir où garder des mesures et des réglages, carte éteinte.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import TOCInline from '@theme/TOCInline';

# Fichiers et réglages

![Les fichiers de la carte, 240 Ko dans le STM32WB55 : pas disponibles en Arduino. Le fichier du disque USB, 8 Mo dans la flash W25Q64 : un relevé de mesures à ouvrir sur l'ordinateur. La zone de configuration, 1 Ko dans le STM32F103 : le nom de la carte et ses calibrations.](/img/diagrams/accueil-fichiers-arduino.svg)

Les croquis de ces pages, sauf l'exemple **UsbFile** de la bibliothèque, viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), où chacun est compilé pour la STeaMi. Ils y sont republiés sous licence GPL-3.0. Le bouton **Essayer sur la carte** au-dessus du croquis envoie sur la carte le programme compilé.

Avant de commencer, installer la bibliothèque STeaMi : voir [Avant de commencer](../../reference/capteurs.md#avant-de-commencer) sur la page Les capteurs : classes et composants.

<TOCInline toc={toc} minHeadingLevel={2} maxHeadingLevel={2} />

## Les fichiers de la carte (/flash)

En MicroPython, la flash interne du microcontrôleur principal garde un petit système de fichiers (`/flash`). Il n'a pas d'équivalent en Arduino : le cœur STM32duino n'a pas de système de fichiers pour la carte. Pour garder un fichier d'un démarrage à l'autre, utiliser le [fichier du disque USB](/docs/software/arduino/explorer/fichiers/disque-usb).

## Le fichier du disque USB {#fichier-sur-le-disque-usb}

Un seul fichier de la flash externe de 8 Mo est visible sur le disque USB **STeaMi**. La page [Fichier du disque USB](./disque-usb/index.md) décrit l'écriture avec `SteamiUsbFile` et avec le pilote `SteamiDaplinkFlash`.

## La zone de configuration

La zone de configuration garde le code de révision et le nom de la carte, avec ses calibrations. La page [Zone de configuration](./configuration.md) montre comment la lire, la modifier et réagir quand l'enregistrement échoue.

## Les calibrations des capteurs

Les calibrations enregistrées dans la zone de configuration sont appliquées d'elles-mêmes par les classes de mesure. La page [Calibrations des capteurs](./calibrations.md) explique comment elles s'appliquent.

## Voir aussi

- La même page [en MicroPython](../../../micropython/explorer/fichiers/index.md) et [en blocs](../../../blocs/explorer/fichiers/index.md).
