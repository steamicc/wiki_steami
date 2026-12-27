---
title: Préparation
sidebar_position: 2
---

# Préparation d'une carte

Les six étapes de préparation installent, dans l'ordre, les programmes des deux microcontrôleurs, puis écrivent la configuration d'usine. Chaque étape s'appuie sur la précédente : le bootloader DAPLink présente le lecteur **MAINTENANCE** qui reçoit le firmware DAPLink, ce firmware donne l'accès USB au STM32WB55 dont ont besoin le FUS, la pile radio et MicroPython, et MicroPython exécute le script qui écrit la configuration.

![Les étapes 1, 2 et 6 écrivent dans le STM32F103 : le bootloader, qui présente le lecteur MAINTENANCE, le firmware DAPLink, qui présente le lecteur STEAMI, puis la configuration, révision et nom. Les étapes 3, 4 et 5 écrivent dans le STM32WB55 : le FUS et la pile radio dans le second cœur, MicroPython dans le premier. Le DAPLink ouvre l'accès au STM32WB55, et MicroPython écrit la configuration.](/img/diagrams/accueil-preparation.svg)

| N°  | Étape                                             | Microcontrôleur et zone écrite                | Ce qui prouve que l'étape a réussi                                                                                                                                                               |
| --- | ------------------------------------------------- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | [Bootloader DAPLink](./bootloader-daplink.md)     | STM32F103, 0x08000000 (47 Ko)                 | Le lecteur **MAINTENANCE** apparaît                                                                                                                                                              |
| 2   | [Firmware DAPLink](./firmware-daplink.md)         | STM32F103, 0x0800C000 (79 Ko)                 | Le lecteur **STEAMI** apparaît ; la release se lit par la commande 0x9F                                                                                                                          |
| 3   | [Mise à jour du FUS](./fus.md)                    | STM32WB55, second cœur (zone réservée au FUS) | Journal « FUS v1.2.0 is up to date » ; FUS 1.2.0 relu après l'étape 5. Un FUS 2.x arrête l'outil sans toucher à la pile : la carte ne satisfait pas ce critère, son traitement est **à définir** |
| 4   | [Pile radio](./pile-radio.md)                     | STM32WB55, second cœur                        | Journal « Wireless stack v1.20.0 is now flashed ! » (v1.4.1 : pile relue en marche) ; pile 1.20.0 relue après l'étape 5                                                                          |
| 5   | [Firmware MicroPython](./micropython.md)          | STM32WB55, premier cœur                       | `steami.version.VERSION` vaut la release installée                                                                                                                                               |
| 6   | [Configuration d'usine](./configuration-usine.md) | STM32F103, config zone à 0x0800BC00 (1 Ko)    | `board_revision` et `board_name` relus                                                                                                                                                           |

Ne brancher qu'une seule STeaMi (et une seule sonde) au poste pendant les étapes 1 à 6. Ni DapLink-EasyFlash (OpenOCD sans `adapter serial` dans [`configs/wb5x.cfg`](https://github.com/steamicc/DapLink-EasyFlash/blob/main/configs/wb5x.cfg), premier lecteur **MAINTENANCE** trouvé) ni `deploy_usb.py` (premier volume du nom demandé) ne choisissent une carte précise, et le port série choisi dans l'onglet **Wireless Stack** ne détermine pas la carte que l'outil programme.

Les adresses du STM32F103 sont détaillées dans [DAPLink : Architecture flash F103](/docs/software/reference/daplink/flash-f103).

:::caution Procédure non déroulée sur une V1c de série

Ces pages décrivent la procédure d'après les dépôts cités dans chacune d'elles. Elle reste à dérouler en entier sur une V1c de série ; seule l'installation de la pile radio a déjà été vérifiée sur une V1c.

:::
