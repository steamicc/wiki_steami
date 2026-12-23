---
title: Interface USB (DAPLink)
sidebar_position: 2
---

# Interface USB (DAPLink)

Le STM32F103 exécute le firmware [DAPLink](https://github.com/steamicc/DAPLink) (branche `release_letssteam`). Il fait office d'interface entre l'ordinateur et le MCU applicatif (STM32WB55).

## Fonctions

| Fonction            | Protocole           | Description                              |
| ------------------- | ------------------- | ---------------------------------------- |
| Programmation       | USB MSC             | Drag-and-drop d'un fichier .hex/.bin     |
| Débogage            | USB HID (CMSIS-DAP) | Debug SWD du STM32WB55                   |
| Communication série | USB CDC             | Port série virtuel (REPL MicroPython)    |
| Interface web       | USB WebUSB          | Interaction directe depuis un navigateur |
| Flash externe       | I2C (0x3B)          | Accès à la mémoire W25Q64 (8 Mo)         |
| Config persistante  | I2C (0x3B)          | Lecture/écriture config zone (1 Ko)      |

Les quatre fonctions USB forment un seul périphérique composite. Le schéma montre par quelle liaison chacune atteint le STM32WB55 ou la flash ; les interfaces, endpoints et broches sont détaillés dans [STM32F103 : Interfaces USB](../../../hardware/main-components/stm32f103.md#interfaces-usb).

[![Schéma des interfaces USB du DAPLink de la STeaMi V1c : port série CDC vers le LPUART1 du STM32WB55, CMSIS-DAP en HID, WebUSB et lecteur STEAMI vers le SWD du STM32WB55, fichier du lecteur dans la W25Q64 par SPI1, écrit par le STM32WB55 sur l'I2C à l'adresse 0x3B](/img/diagrams/daplink-usb.svg)](pathname:///img/diagrams/daplink-usb.svg)

## Protocole I2C

Le STM32F103 est accessible par le bus I2C1 interne, à l'adresse **0x3B**. Les commandes, les constantes, les trames, la commande GET_VERSION et une séquence complète d'enregistrement sont décrites dans [Protocole I2C](./protocole-i2c.md).

## Architecture flash F103

Les zones de la flash interne du STM32F103 (bootloader, config zone, firmware d'interface, paramètres) et ce que conserve chaque mise à jour sont décrits dans [Architecture flash F103](./flash-f103.md).

## API MicroPython

Les modules `daplink_bridge`, `daplink_flash` et `steami_config` de micropython-steami-lib parlent au DAPLink par ce pont. Leurs méthodes, la lecture de la version du firmware et le format JSON de la config zone sont décrits dans [API MicroPython](./api-micropython.md).

## Mise à jour du firmware

La mise à jour du DAPLink par le lecteur **MAINTENANCE**, l'installation initiale par une sonde SWD avec DapLink-EasyFlash et la sauvegarde de la config zone avant un flash sont décrites dans [Mettre à jour l'interface USB (DAPLink)](../../preparer/mettre-a-jour-daplink.md).

## Pile radio Bluetooth

La pile radio tourne sur le second cœur du STM32WB55, pas sur le DAPLink. Les outils qui l'installent passent par le DAPLink, à travers le câble USB, et le bouton **Vérifier la pile radio** du wiki demande le DAPLink proposé par le wiki (voir [Condition : le DAPLink du wiki](../../preparer/pile-radio/bouton-du-wiki.md#condition--le-daplink-du-wiki)). Le choix de la pile et son installation sont décrits dans [Pile radio Bluetooth](../../preparer/pile-radio/index.md).

## Voir aussi

- [Arduino, fichier sur le disque USB](../../arduino/explorer/fichiers/disque-usb/index.md) : drivers `SteamiDaplinkFlash` et `SteamiConfig`
- [Arduino, exemples DAPLINK_BRIDGE](../../arduino/reference/exemples/daplink-bridge.md) : driver `SteamiDaplinkBridge`, release du firmware
- [STM32F103](../../../hardware/main-components/stm32f103.md) : détails du microcontrôleur d'interface
- [Flash W25Q64](../../../hardware/main-components/w25q64.md) : mémoire flash externe
- [Conception, service et USB](../../../design/service-usb.md) : exigences et justifications
- [Fabrication et qualification](../../../manufacturing/index.md) : préparer une carte assemblée et vérifier son fonctionnement
- [Code source DAPLink](https://github.com/steamicc/DAPLink) : firmware (branche `release_letssteam`)
- [Mettre à jour l'interface USB (DAPLink)](../../preparer/mettre-a-jour-daplink.md) : mise à jour, installation initiale et sauvegarde de la config zone
- [DapLink-EasyFlash](https://github.com/steamicc/DapLink-EasyFlash) : outil d'installation initiale
- [Pile radio Bluetooth](../../preparer/pile-radio/index.md) : choix et installation de la pile radio
- [Code source daplink_bridge](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/daplink_bridge) : pont I2C MicroPython
- [Code source daplink_flash](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/daplink_flash) : driver MicroPython
- [Code source steami_config](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami_config) : module config
