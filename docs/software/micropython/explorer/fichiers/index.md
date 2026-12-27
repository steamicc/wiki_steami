---
title: Fichiers et réglages
sidebar_position: 11
description: 'Choisir où garder des mesures et des réglages, carte éteinte.'
---

import TOCInline from '@theme/TOCInline';

# Fichiers et réglages

![Les fichiers de la carte, 240 Ko dans le STM32WB55 : le programme main.py et ses données. Le fichier du disque USB, 8 Mo dans la flash W25Q64 : un relevé de mesures à ouvrir sur l'ordinateur. La zone de configuration, 1 Ko dans le STM32F103 : le nom de la carte et ses calibrations.](/img/diagrams/accueil-fichiers.svg)

Un programme MicroPython peut garder des données d'un démarrage à l'autre à trois endroits de la carte STeaMi :

| Stockage                                       | Mémoire                                                                                                                               | Taille                | Depuis le programme                | Depuis l'ordinateur                                                                |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | --------------------- | ---------------------------------- | ---------------------------------------------------------------------------------- |
| [Fichiers de la carte](./flash.md)             | flash interne du [STM32WB55](/docs/hardware/main-components/stm32wb55), qui exécute MicroPython                                       | 240 Ko                | `open()`, module `os`              | [Thonny](../../outils/thonny/index.md), [mpremote](../../outils/mpremote/index.md) |
| [Fichier du disque USB](./disque-usb/index.md) | flash externe [W25Q64](/docs/hardware/main-components/w25q64), gérée par le DAPLink                                                   | 8 Mo, un seul fichier | `daplink_flash`                    | lecteur **STEAMI**, en lecture (le supprimer le vide)                              |
| [Zone de configuration](./configuration.md)    | flash interne du [STM32F103](/docs/hardware/main-components/stm32f103), qui exécute le [DAPLink](../../../reference/daplink/index.md) | 1 Ko                  | `Steami.config()`, `steami_config` | aucun accès direct                                                                 |

Les fichiers de la carte servent aux programmes (`main.py`) et aux données du programme ; le fichier du disque USB, à un relevé de mesures que l'ordinateur ouvre comme un fichier ordinaire ; la zone de configuration, au code de révision de la carte, à son nom et aux [calibrations des capteurs](./calibrations.md).

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

:::warning

Les programmes des pages de ce dossier qui écrivent dans une mémoire flash ont le bouton **Essayer sur la carte**, mais celui-ci demande une confirmation qui dit ce qui sera modifié, car ils modifient la carte de façon durable : lire d'abord les mises en garde de leur section. Les programmes qui ne font que lire le lancent directement (voir [Premier essai pas à pas](../../demarrer/premier-essai.md)).

:::

Les trois releases (V1a, V1b, V1c) ont le même STM32WB55, la même flash W25Q64 et le même STM32F103 : les exemples de ces pages tournent sans changement sur chacune, sauf deux. Le programme qui écrit le code de révision ([Modifier la configuration](./configuration.md#modifier-la-configuration)) a une version par release, et les [calibrations de la température](../../reference/exemples/steami-config/calibrations.md#calibrate_temperature) changent de capteur d'une release à l'autre.

## Les fichiers de la carte (/flash)

Le système de fichiers `/flash`, monté dans la flash interne du STM32WB55, garde `main.py` et les données du programme. La page [Fichiers de la carte](./flash.md) explique comment lister les fichiers et la place libre, écrire un fichier et le relire.

## Le fichier du disque USB

Un seul fichier de la flash externe W25Q64 est visible sur le lecteur **STEAMI**. La page [Fichier du disque USB](./disque-usb/index.md) décrit `UsbFile`, la lecture du fichier et son écriture avec `daplink_flash`.

## La zone de configuration

La zone de configuration garde le code de révision et le nom de la carte, avec ses calibrations. La page [Zone de configuration](./configuration.md) montre comment la lire, la modifier et réagir quand l'enregistrement échoue.

## Les calibrations des capteurs

Les calibrations enregistrées dans la zone de configuration sont appliquées d'elles-mêmes par les classes de `steami`. La page [Calibrations des capteurs](./calibrations.md) explique ce que la carte enregistre, et mène aux outils qui mesurent ces calibrations.

## Ce qui survit à une mise à jour

Chaque mémoire a son propre microcontrôleur : une mise à jour n'efface que la mémoire du microcontrôleur qu'elle reprogramme.

| Données                                                       | Installation de MicroPython | Mise à jour du DAPLink (**MAINTENANCE**) | Flash SWD du STM32F103 avec effacement complet | `clear_flash()` ou fichier supprimé du lecteur **STEAMI** |
| ------------------------------------------------------------- | --------------------------- | ---------------------------------------- | ---------------------------------------------- | --------------------------------------------------------- |
| Fichiers de `/flash` (`main.py`, relevés)                     | **effacés**                 | gardés                                   | gardés                                         | gardés                                                    |
| Fichier du disque USB (W25Q64)                                | gardé                       | gardé                                    | gardé                                          | **contenu effacé**, nom gardé                             |
| Zone de configuration (calibrations)                          | gardée                      | gardée                                   | **effacée**                                    | gardée                                                    |
| [Pile radio Bluetooth](../../../preparer/pile-radio/index.md) | gardée                      | gardée                                   | gardée                                         | gardée                                                    |

- **Installation de MicroPython** (par le bouton du wiki, voir [Installer MicroPython, si la carte le demande](../../demarrer/premier-essai.md#3-installer-micropython-si-la-carte-le-demande), ou en déposant le fichier `.hex` sur le lecteur **STEAMI**, voir [Installation du firmware](../../demarrer/installation.md)). Elle efface toute la flash du STM32WB55 avant d'écrire le firmware, sauf la pile radio : `main.py` et les autres fichiers de `/flash` disparaissent, et MicroPython crée un système de fichiers neuf au démarrage suivant. Le DAPLink fait cet effacement complet pour tout fichier déposé sur le lecteur ([`flash_manager.c`](https://github.com/steamicc/DAPLink/blob/release_letssteam/source/daplink/drag-n-drop/flash_manager.c) : la STeaMi n'active pas l'effacement page par page). Il en va de même quand un programme Arduino remplace MicroPython, ou pour la [vérification de la pile radio](../../../preparer/pile-radio/index.md) depuis le wiki. Copier d'abord les fichiers sur l'ordinateur, par exemple avec `mpremote cp :main.py .` ou avec [Thonny](../../outils/thonny/fichiers/index.md#copier-entre-lordinateur-et-la-carte).
- **Mise à jour du DAPLink** depuis le lecteur **MAINTENANCE** (voir [DAPLink : Mise à jour du firmware](../../../preparer/mettre-a-jour-daplink.md#mise-à-jour-du-firmware)). Elle remplace le firmware d'interface du STM32F103 sans effacer la zone de configuration, placée hors de cette partie de la flash (voir [Architecture flash F103](../../../reference/daplink/flash-f103.md)). Elle ne touche ni la flash du STM32WB55 ni la W25Q64.
- **Flash du STM32F103 par son port SWD**, avec effacement complet de la puce : installation initiale avec DapLink-EasyFlash (voir [DAPLink : Installation initiale](../../../preparer/mettre-a-jour-daplink.md#installation-initiale-daplink-easyflash)), ou `mass_erase` d'OpenOCD, `pyocd erase --chip`, STM32CubeProgrammer, ST-LINK Utility. Parmi les mises à jour, seul ce flash vide la zone de configuration : le code de révision, le nom et les calibrations sont perdus. La sauvegarder d'abord, puis la réécrire une fois le DAPLink réinstallé (voir [DAPLink : Sauvegarder et réécrire la config zone](../../../preparer/mettre-a-jour-daplink.md#sauvegarder-et-réécrire-la-config-zone)). Ce flash ne touche ni la flash du STM32WB55 ni la W25Q64.
- **Fichier supprimé du lecteur STEAMI** (ou mis à la corbeille). Le DAPLink efface alors le contenu du fichier dans la W25Q64, comme `clear_flash()` (voir [Écrire dans le fichier](./disque-usb/index.md#écrire-dans-le-fichier)). Copier d'abord le fichier sur l'ordinateur.

## Voir aussi

- La même page [en Arduino](../../../arduino/explorer/fichiers/index.md) et [en blocs](../../../blocs/explorer/fichiers/index.md).
- [Interface USB (DAPLink)](../../../reference/daplink/index.md) : protocole I2C du pont, API de `daplink_bridge`, `daplink_flash` et `steami_config`, format de la zone de configuration
- [Fichier du disque USB](../../../arduino/explorer/fichiers/disque-usb/index.md) et [Calibrations](../../../arduino/explorer/avance/carte/index.md#calibrations) : les mêmes mémoires en Arduino
- [STM32F103](/docs/hardware/main-components/stm32f103) et [Flash W25Q64](/docs/hardware/main-components/w25q64)
- [Révisions de la carte](/docs/hardware/revisions#identifier-sa-version) : codes de révision
- Code source : [daplink_bridge](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/daplink_bridge), [daplink_flash](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/daplink_flash), [steami_config](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami_config), [steami](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami)

Exemples à essayer sur la carte : [Exemples DAPLINK_BRIDGE](../../reference/exemples/daplink-bridge.md), [Exemples DAPLINK_FLASH](../../reference/exemples/daplink-flash.md) et [Exemples STEAMI_CONFIG](../../reference/exemples/steami-config/index.md).
