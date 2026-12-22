---
title: Fabrication
sidebar_position: 1
---

import TOCInline from '@theme/TOCInline';
import CodeBlock from '@theme/CodeBlock';
import daplink from '@site/daplink.json';
import micropython from '@site/micropython.json';
import easyflash from '@site/easyflash.json';

export const dap = daplink.release;
export const dapTag = `https://github.com/steamicc/DAPLink/releases/tag/${dap}`;
export const dapBl = `https://github.com/steamicc/DAPLink/releases/download/${dap}/stm32f103xb_bl.bin`;
export const dapIf = `https://github.com/steamicc/DAPLink/releases/download/${dap}/stm32f103xb_steami32_if_crc.bin`;
export const mpy = micropython.version;
export const mpyTag = `https://github.com/steamicc/micropython-steami-lib/releases/tag/${mpy}`;
export const mpyFichier = `steami-micropython-firmware-${mpy}.bin`;
export const mpyBin = `https://github.com/steamicc/micropython-steami-lib/releases/download/${mpy}/${mpyFichier}`;
export const easyflashTag = `https://github.com/steamicc/DapLink-EasyFlash/releases/tag/${easyflash.release}`;

# Fabrication : préparer et qualifier une carte

Une carte qui sort de l'assemblage n'a aucun programme : ni DAPLink sur le STM32F103, ni pile radio ni MicroPython sur le STM32WB55. Cette section décrit tout ce qu'il faut faire entre l'assemblage et la remise de la carte à un utilisateur : installer les programmes des deux microcontrôleurs, écrire la configuration d'usine, puis vérifier chaque fonction de la carte.

Elle vise la série de 400 cartes **V1c** (indice C1, voir [Révisions](/docs/hardware/revisions#releases-et-indices-du-schéma)), seule release en cours de diffusion. Les mêmes étapes valent pour une V1a ou une V1b ; les tests qui diffèrent sont présentés par release.

Elle s'adresse à la personne qui prépare les cartes, et à celle qui doit remettre en état une carte dont le DAPLink ne démarre plus. Pour un utilisateur qui veut seulement mettre à jour sa carte, les pages [Interface USB (DAPLink)](/docs/software/preparer/mettre-a-jour-daplink#mise-à-jour-du-firmware), [Pile radio Bluetooth](/docs/software/preparer/pile-radio) et [Premier essai pas à pas](/docs/software/micropython/demarrer/premier-essai) suffisent.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

:::caution État de la procédure

Cette procédure est rassemblée à partir des dépôts [DAPLink](https://github.com/steamicc/DAPLink/tree/release_letssteam), [DapLink-EasyFlash](https://github.com/steamicc/DapLink-EasyFlash) et [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib), et des pages du wiki. Elle n'a pas encore été déroulée en entier sur une V1c de série. Seule l'installation de la pile radio a été vérifiée sur une V1c (voir [Pile radio Bluetooth](/docs/software/preparer/pile-radio#installer-la-pile)). Les points qu'aucune source ne règle encore sont signalés « à définir » dans chaque page.

:::

## Matériel nécessaire

| Matériel                               | Usage                                                                                                                                                                                                                                                                                                                                                                 |
| -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sonde SWD ST-Link (ST-LINK/V2)         | Étape 1 seulement : écrire le bootloader du STM32F103 par son port SWD (J8). Les scripts de DapLink-EasyFlash sont écrits pour une sonde ST-Link.                                                                                                                                                                                                                     |
| Accès au port J8                       | Aucun connecteur n'est soudé sur J8 (voir [Port SWD](/docs/hardware/main-components/connectors/swd)) : une pince à pointes pogo au pas de 1,27 mm, posée sur ses 5 trous et reliée à la sonde SWD, sert d'accès en série.                                                                                                                                             |
| Câble USB-C qui transporte les données | Toutes les étapes : alimentation, lecteurs **MAINTENANCE** et **STEAMI**, port série, CMSIS-DAP.                                                                                                                                                                                                                                                                      |
| Ordinateur sous Linux                  | Toutes les commandes de cette section sont écrites pour Linux. Sous Windows, [DapLink-EasyFlash](https://github.com/steamicc/DapLink-EasyFlash) couvre les étapes 1 à 4 ; les commandes des étapes suivantes et le banc de qualification n'y ont pas d'équivalent décrit. DapLink-EasyFlash n'existe pas pour macOS. Chrome ou Edge pour vérifier la fonction WebUSB. |
| Batterie LiPo (facultative)            | Les tests de la jauge BQ27441 et de la tension batterie ne passent qu'avec une batterie branchée. Brancher ou non une batterie pendant la qualification est **à définir**.                                                                                                                                                                                            |

## Préparer le poste (une fois)

Le poste de préparation sert aux étapes 1 à 6 et à la qualification. Les étapes 2 et 5 utilisent le script `deploy_usb.py` de [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib), et les étapes 3 à 6 la commande `mpremote` : les installer avant l'étape 1. Cette préparation n'a pas encore été faite sur un poste de série.

1. Cloner micropython-steami-lib **à la release du firmware MicroPython retenu** (voir [Versions retenues](#versions-retenues)), puis installer ses outils :

   <CodeBlock language="bash">{`git clone --branch ${mpy} https://github.com/steamicc/micropython-steami-lib.git\ncd micropython-steami-lib\nmake setup`}</CodeBlock>

   `make setup` crée un environnement Python `.venv` avec `pytest`, `pyyaml` et `mpremote`, et installe les outils du dépôt (voir [`TESTING.md`](https://github.com/steamicc/micropython-steami-lib/blob/main/tests/TESTING.md)). Les tests appellent la commande `mpremote` par son nom ([`mpremote_bridge.py`](https://github.com/steamicc/micropython-steami-lib/blob/main/tests/runner/mpremote_bridge.py)) : activer l'environnement dans chaque terminal, sauf si `mpremote` est déjà installé sur le système.

   ```bash
   source .venv/bin/activate
   ```

   Le clone doit être à la même release que le firmware de l'étape 5 : les scénarios de qualification montent les drivers du clone sur la carte et testent ces sources à la place des modules du firmware (voir [Banc de test](./qualification/index.md#banc-de-test)).

2. Sous Linux, donner à l'utilisateur l'accès à la sonde ST-Link (0483:3748) et au DAPLink de la carte (0d28:0204, périphériques `usb` et `hidraw`). L'archive de DapLink-EasyFlash ne contient aucune règle udev. Exemple de règle, pas encore essayée sur un poste de série :

   ```text title="/etc/udev/rules.d/69-steami.rules"
   SUBSYSTEM=="usb|hidraw", ATTRS{idVendor}=="0483", ATTRS{idProduct}=="3748", MODE="660", GROUP="plugdev", TAG+="uaccess"
   SUBSYSTEM=="usb|hidraw", ATTRS{idVendor}=="0d28", ATTRS{idProduct}=="0204", MODE="660", GROUP="plugdev", TAG+="uaccess"
   ```

   Le port série `/dev/ttyACM…` appartient au groupe `dialout` : y ajouter l'utilisateur (`sudo usermod -aG dialout $USER`), puis rouvrir la session.

3. Vérifier que le poste monte seul les lecteurs USB (bureau avec udisks2). DapLink-EasyFlash et `deploy_usb.py` ne montent rien : ils ne trouvent qu'un lecteur déjà monté, dont le point de montage se termine par **MAINTENANCE** ou **STEAMI** ([`disk_tool.rs`](https://github.com/steamicc/DapLink-EasyFlash/blob/main/src/disk_tool.rs), [`deploy_usb.py`](https://github.com/steamicc/micropython-steami-lib/blob/main/scripts/deploy_usb.py)). Une carte branchée en mode maintenance, `findmnt -S LABEL=MAINTENANCE` doit donner un point de montage.

4. Avant les étapes 3 à 6, fermer Thonny, les terminaux série et les onglets du wiki ouverts en WebUSB : ils occupent le port série ou l'interface CMSIS-DAP de la carte.

Les commandes des pages suivantes utilisent le port `/dev/ttyACM0`. Le remplacer par le port de la carte, que donne `mpremote connect list`.

## Vue d'ensemble du processus

[![Schéma du processus de préparation d'une STeaMi V1c : PCB assemblé, bootloader DAPLink par SWD avec une sonde ST-Link, firmware DAPLink par le lecteur MAINTENANCE, mise à jour du FUS et pile radio BLE HCI Layer 1.20.0 avec DapLink-EasyFlash, firmware MicroPython par le lecteur STEAMI, configuration d'usine dans la config zone du STM32F103, dix tests de qualification, configuration d'usine réécrite, carte prête](/img/diagrams/preparation-carte.svg)](pathname:///img/diagrams/preparation-carte.svg)

| N°   | Étape                                                         | Outil                                    | Liaison                                  |
| ---- | ------------------------------------------------------------- | ---------------------------------------- | ---------------------------------------- |
| 1    | [Bootloader DAPLink](./preparation/bootloader-daplink.md)     | DapLink-EasyFlash, onglet DAPLink        | Sonde ST-Link sur J8 (SWD du STM32F103)  |
| 2    | [Firmware DAPLink](./preparation/firmware-daplink.md)         | DapLink-EasyFlash, même passage          | USB, lecteur **MAINTENANCE**             |
| 3    | [Mise à jour du FUS](./preparation/fus.md)                    | DapLink-EasyFlash, onglet Wireless Stack | USB : CMSIS-DAP et port série du DAPLink |
| 4    | [Pile radio](./preparation/pile-radio.md)                     | DapLink-EasyFlash, même passage          | USB : CMSIS-DAP et port série du DAPLink |
| 5    | [Firmware MicroPython](./preparation/micropython.md)          | Copie sur le lecteur                     | USB, lecteur **STEAMI**                  |
| 6    | [Configuration d'usine](./preparation/configuration-usine.md) | `mpremote`                               | USB, port série (REPL)                   |
| 7–16 | [Qualification](./qualification/index.md)                     | `make test-…` de micropython-steami-lib  | USB, port série (REPL)                   |
| 17   | [Première utilisation](./premiere-utilisation.md)             | (aucun)                                  | (aucune)                                 |

Les étapes 3 et 4 se font dans un seul passage de DapLink-EasyFlash, comme les étapes 1 et 2. Plusieurs scénarios de qualification effacent la zone de configuration du STM32F103 : l'étape 6 est donc à refaire après la qualification (voir [Configuration d'usine](./preparation/configuration-usine.md#après-la-qualification)).

## Versions retenues

Les versions sont celles que le wiki épingle dans les fichiers [`daplink.json`](https://github.com/steamicc/wiki_steami/blob/main/daplink.json), [`pile-radio.json`](https://github.com/steamicc/wiki_steami/blob/main/pile-radio.json) et [`micropython.json`](https://github.com/steamicc/wiki_steami/blob/main/micropython.json) de son dépôt : ce sont aussi celles que les boutons du wiki installent ou demandent. La version de DapLink-EasyFlash que proposent les pages de préparation vient de [`easyflash.json`](https://github.com/steamicc/wiki_steami/blob/main/easyflash.json). Les relire avant une série : `daplink.json`, `micropython.json` et `easyflash.json` suivent les nouvelles releases, alors que `pile-radio.json` reste épinglé à la main.

| Programme                      | Version                            | Fichiers                                                                                                                                          |
| ------------------------------ | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Bootloader et firmware DAPLink | Release <a href={dapTag}>{dap}</a> | <a href={dapBl}><code>stm32f103xb_bl.bin</code></a>, <a href={dapIf}><code>stm32f103xb_steami32_if_crc.bin</code></a>                             |
| FUS du STM32WB55               | 1.2.0                              | Fourni par DapLink-EasyFlash (`wireless_stack/stm32wb5xxG_FUS_fw.hex`)                                                                            |
| Pile radio                     | BLE HCI Layer 1.20.0               | Fournie par DapLink-EasyFlash, dernière version <a href={easyflashTag}>{easyflash.release}</a> (`wireless_stack/stm32wb5xxG_BLE_HCILayer_fw.hex`) |
| Firmware MicroPython           | <a href={mpyTag}>{mpy}</a>         | <a href={mpyBin}><code>{mpyFichier}</code></a>                                                                                                    |

## Ce qui reste à définir

- la règle de nommage des cartes (`board_name`) ;
- la présence d'une batterie pendant la qualification ;
- les tests sans scénario : LEDs d'état, microphone, contrôle visuel de l'écran V1c, scan Bluetooth, connecteurs STEMMA/Qwiic et Jacdac, continuité des broches du connecteur de bord (banc de test à concevoir), bouton Reset (relance du STM32WB55, entrée en **MAINTENANCE**) ;
- ce qu'il faut faire d'une carte en échec (FUS non mis à jour, FUS 2.x, test raté) ;
- l'émission et la portée Bluetooth : la lecture des versions et un scan proche ne prouvent pas l'émission ;
- le branchement USB-C dans les deux sens et avec un câble USB-C vers USB-C (résistances R5 et R25 de 5,1 kΩ sur CC1 et CC2) ;
- la charge de la batterie par le BQ24075 et la consommation de la carte ;
- une relecture de la configuration d'usine après avoir débranché la carte (démarrage à froid) ;
- un test de capacité et d'adressage de toute la flash W25Q64 ;
- ce que la carte contient à la livraison : programme de démonstration, fichier du lecteur **STEAMI** ;
- la trace gardée pour chaque carte (rapport de test, numéro).

## Voir aussi

- [Interface USB (DAPLink)](/docs/software/reference/daplink) : firmware d'interface, config zone, mise à jour
- [Pile radio Bluetooth](/docs/software/preparer/pile-radio) : choix et installation de la pile
- [STM32F103 : Chaîne de démarrage](/docs/hardware/main-components/stm32f103#chaîne-de-démarrage)
- [Points de test](/docs/hardware/pin-mapping/test-points)
- [Tests de micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/blob/main/tests/TESTING.md)
