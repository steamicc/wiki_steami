---
title: 2. Firmware DAPLink
sidebar_position: 2
---

import daplink from '@site/daplink.json';

export const dap = daplink.release;
export const dapTag = `https://github.com/steamicc/DAPLink/releases/tag/${dap}`;
export const dapIf = `https://github.com/steamicc/DAPLink/releases/download/${dap}/stm32f103xb_steami32_if_crc.bin`;
export const dapNumero = dap.slice(dap.indexOf('.') + 1);
export const dapDate = dap.slice(0, dap.indexOf('.')).replaceAll('-', '');

# 2. Firmware DAPLink

Le firmware DAPLink (firmware d'interface) s'installe par le lecteur **MAINTENANCE** que présente le bootloader de l'[étape 1](./bootloader-daplink.md). Il s'écrit à 0x0800C000, après la config zone, et donne à la carte toutes ses fonctions USB : lecteur **STEAMI**, port série, CMSIS-DAP et WebUSB (voir [STM32F103 : Interfaces USB](/docs/hardware/main-components/stm32f103#interfaces-usb)). Les étapes suivantes en ont toutes besoin.

## Fichier

Le fichier est <a href={dapIf}><code>stm32f103xb_steami32_if_crc.bin</code></a>, de la release <a href={dapTag}>{dap}</a>. C'est celui que le wiki épingle dans [`daplink.json`](https://github.com/steamicc/wiki_steami/blob/main/daplink.json) (cette page suit ce fichier : la release, les liens et la ligne attendue plus bas changent avec lui) et que proposent la [mise à jour du DAPLink](/docs/software/preparer/mettre-a-jour-daplink#mise-à-jour-du-firmware) et le Codespace. La documentation du DAPLink le désigne comme l'image à utiliser pour les nouvelles cartes, et indique que le fichier sans `_crc`, `stm32f103xb_steami32_if.bin`, ne doit pas servir ([`BUILD_OUTPUT.md`](https://github.com/steamicc/DAPLink/blob/release_letssteam/docs/BUILD_OUTPUT.md)). Le README de DapLink-EasyFlash cite encore ce dernier : choisir quand même la version `_crc`.

## Installation

Avec DapLink-EasyFlash, rien à faire de plus : après le bootloader, l'outil attend le lecteur **MAINTENANCE** et y copie le fichier choisi dans **Firmware file** (voir [Avec DapLink-EasyFlash](./bootloader-daplink.md#avec-daplink-easyflash)).

Sans l'outil, ou pour recommencer cette seule étape, copier le fichier sur le lecteur **MAINTENANCE**, comme pour une [mise à jour du DAPLink](/docs/software/preparer/mettre-a-jour-daplink#mise-à-jour-du-firmware). Sur une carte qui sort de l'étape 1, le lecteur **MAINTENANCE** est déjà là ; sur une carte qui a déjà un firmware DAPLink, il s'obtient en branchant la carte, batterie débranchée, bouton **Reset** enfoncé.

Depuis un clone de [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib), le script [`deploy_usb.py`](https://github.com/steamicc/micropython-steami-lib/blob/main/scripts/deploy_usb.py) trouve le lecteur par son nom sous Linux, macOS ou Windows, y copie le fichier puis, sous Linux et macOS, vide les caches d'écriture (`os.sync`, absent sous Windows) :

```bash
python3 scripts/deploy_usb.py --label MAINTENANCE stm32f103xb_steami32_if_crc.bin
```

La fin du script ne prouve pas que le DAPLink a accepté le fichier : voir le [résultat attendu](#résultat-attendu).

:::caution Cibles SWD du Makefile de micropython-steami-lib

`make daplink-deploy-pyocd` et `make daplink-deploy-openocd` écrivent le firmware d'interface à `DAPLINK_FLASH_ADDR`, dans [`env.mk`](https://github.com/steamicc/micropython-steami-lib/blob/main/env.mk). Cette adresse doit valoir 0x0800C000, le début réel du firmware d'interface ([`daplink_addr.h`](https://github.com/steamicc/DAPLink/blob/release_letssteam/source/hic_hal/stm32/stm32f103xb/daplink_addr.h)). Une copie ancienne du dépôt la fixe à 0x08002000, dans la zone du bootloader : avec elle, ne pas utiliser ces deux cibles. `make daplink-deploy-usb`, qui passe par le lecteur **MAINTENANCE**, n'est pas concerné.

`make daplink-deploy-pyocd` utilise en plus la définition pyOCD `stm32f103rc` (`DAPLINK_PYOCD_TARGET` dans `env.mk`), dont les secteurs font 2 Ko, alors que les pages du STM32F103CB font 1 Ko : comme pour le bootloader (voir [En ligne de commande](./bootloader-daplink.md#en-ligne-de-commande)), elle n'est sûre que sur une puce vierge. Préférer `make daplink-deploy-openocd`.

:::

## Résultat attendu

[![Copier le fichier stm32f103xb_steami32_if_crc.bin sur le lecteur MAINTENANCE. Si le lecteur STEAMI apparaît, la copie a réussi : passer à l'étape suivante. Si le lecteur MAINTENANCE revient avec un fichier FAIL.TXT, la copie a échoué : lire la cause dans ce fichier et recommencer.](/img/diagrams/fabrication-firmware-daplink.svg)](pathname:///img/diagrams/fabrication-firmware-daplink.svg)

Une fois la copie terminée, le bootloader lance le firmware : le lecteur **MAINTENANCE** disparaît et le lecteur **STEAMI** apparaît. Si le lecteur **MAINTENANCE** revient avec un fichier `FAIL.TXT`, la copie a échoué : ce fichier en donne la cause ([`vfs_user.c`](https://github.com/steamicc/DAPLink/blob/release_letssteam/source/daplink/drag-n-drop/vfs_user.c)). Recommencer la copie. DapLink-EasyFlash ne lit pas ce fichier. Il contient `DETAILS.TXT`, qui donne notamment la version du bootloader et celle du firmware d'interface.

La release du firmware se lit par la commande CMSIS-DAP 0x9F, propre à la STeaMi. Sous Linux, depuis un clone de la branche `release_letssteam` du [DAPLink](https://github.com/steamicc/DAPLink/tree/release_letssteam) ([`steami_version.py`](https://github.com/steamicc/DAPLink/blob/release_letssteam/tools/steami_version.py), accès en écriture au périphérique `/dev/hidrawN` nécessaire) :

```bash
python3 tools/steami_version.py
```

Pour la release {dap}, la dernière ligne attendue est <code>STM1: release {dapNumero}, date {dapDate}</code>. Une release 0 signale un firmware compilé localement.

À partir de la release [2026-11-29.5](https://github.com/steamicc/DAPLink/releases/tag/2026-11-29.5), la release se lit aussi depuis un programme de la carte, par la commande I2C GET_VERSION : exemple [`firmware_version.py`](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/daplink_bridge/examples/firmware_version.py) en MicroPython, exemple [firmware_version](/docs/software/arduino/reference/exemples/daplink-bridge#firmware_version) en Arduino (voir [DAPLink : Commande GET_VERSION](/docs/software/reference/daplink/protocole-i2c#commande-get_version)). Une release plus ancienne n'a pas cette commande : les deux exemples indiquent alors une version inconnue.

L'effacement complet de l'étape 1 a vidé la config zone : elle sera écrite à l'[étape 6](./configuration-usine.md).
