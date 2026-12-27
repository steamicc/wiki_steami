---
title: Fichiers et réglages
sidebar_position: 11
description: Enregistrer des mesures dans le fichier du disque USB de la carte STeaMi avec les blocs, et lire ou écrire le nom de la carte et ses étalonnages dans la zone de configuration.
---

# Fichiers et réglages

![Les fichiers de la carte, 240 Ko dans le STM32WB55 : aucun bloc n'y écrit : le site les liste et les ouvre. Le fichier du disque USB, 8 Mo dans la flash W25Q64 : un relevé de mesures à ouvrir sur l'ordinateur. La zone de configuration, 1 Ko dans le STM32F103 : le nom de la carte et ses calibrations.](/img/diagrams/accueil-fichiers-blocs.svg)

## Les fichiers de la carte (/flash)

Aucun bloc n'écrit dans les fichiers de la carte ; le panneau **Fichiers** du site les liste et les ouvre. La page [Fichiers de la carte](./flash.md) détaille ce qui est possible.

## Le fichier du disque USB

Les blocs **[Fichier USB]**, dans **Communication › Log**, écrivent un fichier de mesures que l'ordinateur ouvre dans un tableur. La page [Fichier du disque USB](./disque-usb.md) les décrit, avec un programme d'exemple et la lecture du fichier.

## La zone de configuration

La zone de configuration garde le nom de la carte et ses étalonnages. La page [Zone de configuration](./configuration.md) présente les blocs pour la lire et la modifier.

## Les calibrations des capteurs

Les calibrations enregistrées dans la zone de configuration sont appliquées d'elles-mêmes par les blocs des capteurs. La page [Calibrations des capteurs](./calibrations.md) l'explique.

## Voir aussi

- La même page [en MicroPython](../../../micropython/explorer/fichiers/index.md) et [en Arduino](../../../arduino/explorer/fichiers/index.md).
- [Fichiers et réglages en MicroPython](../../../micropython/explorer/fichiers/index.md) : les fichiers de la carte, `UsbFile`, la zone de configuration et les calibrations.
