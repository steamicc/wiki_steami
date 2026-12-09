---
title: Interface USB (DAPLink)
sidebar_position: 6
---

import micropython from '@site/micropython.json';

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

Les quatre fonctions USB forment un seul périphérique composite. Le schéma montre par quelle liaison chacune atteint le STM32WB55 ou la flash ; les interfaces, endpoints et broches sont détaillés dans [STM32F103 : Interfaces USB](../hardware/main-components/stm32f103.md#interfaces-usb).

[![Schéma des interfaces USB du DAPLink de la STeaMi V1c : port série CDC vers le LPUART1 du STM32WB55, CMSIS-DAP en HID, WebUSB et lecteur STEAMI vers le SWD du STM32WB55, fichier du lecteur dans la W25Q64 par SPI1, écrit par le STM32WB55 sur l'I2C à l'adresse 0x3B](/img/diagrams/daplink-usb.svg)](pathname:///img/diagrams/daplink-usb.svg)

## Protocole I2C

Le STM32F103 est accessible via le bus I2C1 à l'adresse **0x3B**.

### Commandes

| Commande     | Code | Description                             |
| ------------ | ---- | --------------------------------------- |
| WHO_AM_I     | 0x01 | Identification (retourne 0x4C)          |
| GET_VERSION  | 0x02 | Lire la release du firmware (12 octets) |
| SET_FILENAME | 0x03 | Définir le nom de fichier (format 8.3)  |
| GET_FILENAME | 0x04 | Lire le nom de fichier courant          |
| CLEAR_FLASH  | 0x10 | Effacer la mémoire flash W25Q64         |
| WRITE_DATA   | 0x11 | Écrire des données dans la flash        |
| READ_SECTOR  | 0x20 | Lire un secteur de 256 octets           |
| WRITE_CONFIG | 0x30 | Écrire dans la config zone              |
| READ_CONFIG  | 0x31 | Lire la config zone                     |
| CLEAR_CONFIG | 0x32 | Effacer la config zone                  |
| STATUS       | 0x80 | Lire l'état (bits BUSY et VERSION)      |
| ERROR        | 0x81 | Lire le code d'erreur                   |

### Constantes

| Constante       | Valeur | Description                        |
| --------------- | ------ | ---------------------------------- |
| Adresse I2C     | 0x3B   | Adresse du DAPLink sur I2C1        |
| MAX_WRITE_CHUNK | 30     | Octets max par commande WRITE_DATA |
| SECTOR_SIZE     | 256    | Taille d'un secteur flash          |
| MAX_SECTORS     | 32768  | Nombre max de secteurs (8 Mo)      |
| CONFIG_SIZE     | 1024   | Taille de la config zone (1 Ko)    |
| FILENAME_LEN    | 8      | Longueur max du nom de fichier     |
| EXT_LEN         | 3      | Longueur max de l'extension        |

### Trames

[![Trames I2C du pont DAPLink 0x3B sur la STeaMi V1c : commande suivie de 0 à 31 octets, lecture de registre après un redémarrage, réponse de 12 octets de GET_VERSION 0x02 (marque STM1, numéro de release et date en entiers de 32 bits little-endian), lecture de bloc de 256 octets dans une seconde transaction, bits BUSY et VERSION du registre STATUS](/img/diagrams/daplink-i2c-trames.svg)](pathname:///img/diagrams/daplink-i2c-trames.svg)

Le STM32WB55 est le maître du bus et fixe donc sa vitesse. Le fork MicroPython n'a pas de pilote I2C matériel pour le STM32WB55 : `I2C("I2CINT")` y est un I2C logiciel, réglé par défaut à `freq=400000` ([`machine_i2c.c`](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/ports/stm32/machine_i2c.c)), et la bibliothèque l'ouvre sans préciser `freq`. Côté STM32F103, l'esclave est le périphérique I2C2 (PB10/PB11). Chaque échange commence par l'octet de commande ; le nombre d'octets qui le suivent est fixé par la commande ([`steami_i2c.c`](https://github.com/steamicc/DAPLink/blob/release_letssteam/source/board/steami/steami_i2c.c)).

| Trame                                                  | Commandes et octets envoyés après le code                                                                                                                                                                   | Réponse                                                                                                                                                                                                 |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Commande, avec ou sans arguments                       | CLEAR_FLASH, CLEAR_CONFIG : aucun ; SET_FILENAME : 11 (nom 8.3 complété par des espaces) ; WRITE_DATA : 31 (nombre n, puis 30 octets) ; WRITE_CONFIG : 31 (décalage sur 2 octets, nombre n, puis 28 octets) | Aucune                                                                                                                                                                                                  |
| Lecture d'un registre (redémarrage après la commande)  | WHO_AM_I, GET_VERSION, GET_FILENAME, STATUS, ERROR : aucun                                                                                                                                                  | WHO_AM_I : 1 octet (0x4C) ; GET_VERSION : 12 octets (voir [Commande GET_VERSION](#commande-get_version)) ; GET_FILENAME : 11 octets ; STATUS : 1 octet, bit 7 = BUSY, bit 0 = VERSION ; ERROR : 1 octet |
| Lecture d'un bloc (commande, puis seconde transaction) | READ_SECTOR : 2 (secteur 0 à 32767, poids fort en premier) ; READ_CONFIG : 2 (décalage 0 à 768)                                                                                                             | 256 octets                                                                                                                                                                                              |

Le STM32F103 exécute les commandes et prépare les réponses toutes les 30 ms. Pendant une lecture, il retient l'horloge SCL jusqu'à ce que la réponse soit prête ; sans réponse au bout de 500 ms, il renvoie 0xFF. Tant que le bit BUSY de STATUS vaut 1, il ignore toute commande autre que WHO_AM_I, GET_VERSION, STATUS et ERROR, sans le signaler dans le registre d'erreur. Avant la lecture d'un bloc, `daplink_flash` marque une pause de 200 ms pour un secteur, et `daplink_bridge` de 100 ms pour la config zone.

Le registre ERROR est remis à 0 après chaque lecture :

| Bit | Signification                                                                        |
| --- | ------------------------------------------------------------------------------------ |
| 0   | Paramètre invalide                                                                   |
| 1   | Nom de fichier invalide                                                              |
| 2   | Fichier plein (remis à 0 par CLEAR_FLASH)                                            |
| 7   | Échec de la dernière commande ; remis à 0 dès la commande suivante, STATUS y compris |

### Commande GET_VERSION

La commande GET_VERSION (0x02) existe depuis la release [2026-11-29.5](https://github.com/steamicc/DAPLink/releases/tag/2026-11-29.5) du DAPLink ([steamicc/DAPLink#22](https://github.com/steamicc/DAPLink/pull/22)). Elle ne prend aucun argument et se lit comme un registre, avec un redémarrage après la commande. Le STM32F103 prépare sa réponse dès qu'il reçoit la commande, même quand BUSY vaut 1 ([`steami32.c`](https://github.com/steamicc/DAPLink/blob/2026-11-29.5/source/board/steami/steami32.c)). La réponse compte 12 octets :

| Octets | Contenu                                                                    |
| ------ | -------------------------------------------------------------------------- |
| 0 à 3  | Marque ASCII `STM1` (0x53 0x54 0x4D 0x31)                                  |
| 4 à 7  | Numéro N de la release `AAAA-MM-JJ.N`, entier de 32 bits, little-endian    |
| 8 à 11 | Date de la release, le nombre `AAAAMMJJ`, entier de 32 bits, little-endian |

Pour la release 2026-11-29.5, N vaut 5 et la date 20261129. Un firmware compilé localement répond 0 et 0 ([`steami_release.h`](https://github.com/steamicc/DAPLink/blob/2026-11-29.5/source/board/steami/steami_release.h)). N est le numéro d'exécution du workflow qui publie les releases : il augmente d'une release à l'autre, quel que soit le jour, et c'est lui qui permet de comparer deux releases. Ces 12 octets sont aussi ceux que renvoie, après son code, la commande USB 0x9F, qui lit la release depuis l'ordinateur (voir [Firmware DAPLink : Résultat attendu](/docs/manufacturing/preparation/firmware-daplink#résultat-attendu)).

Le registre STATUS annonce la commande par son bit 0 :

| Bit   | Nom     | Signification                                                                      |
| ----- | ------- | ---------------------------------------------------------------------------------- |
| 7     | BUSY    | Une commande est en cours                                                          |
| 0     | VERSION | Toujours à 1 : le firmware répond à GET_VERSION. À 0 avant la release 2026-11-29.5 |
| 1 à 6 | (aucun) | À 0                                                                                |

Un firmware plus ancien ignore la commande 0x02 : il ne prépare aucune réponse, et la lecture qui suit retient l'horloge SCL jusqu'à 500 ms, sur le bus que partagent les capteurs. Les deux bibliothèques, MicroPython et Arduino, n'envoient donc GET_VERSION qu'après avoir lu STATUS sans erreur de bus, avec BUSY à 0 et VERSION à 1. Tant que BUSY vaut 1, elles relisent STATUS, pendant 500 ms au plus ; une lecture restée sans réponse rend 0xFF, BUSY compris, et n'est donc jamais prise pour un firmware récent. Elles vérifient ensuite que la réponse commence par `STM1`. Avec un firmware plus ancien, elles s'arrêtent à la lecture de STATUS et signalent une version inconnue : `None` pour `firmware_version()` en MicroPython (voir [Lire la version du firmware](#lire-la-version-du-firmware)), `false` pour `firmwareVersion()` en Arduino (voir [Exemples DAPLINK_BRIDGE](./arduino/exemples/daplink-bridge.md#firmware_version)).

Un firmware qui met VERSION à 1 a aussi la config zone : `has_config_zone()` en MicroPython et `hasConfigZone()` en Arduino répondent alors sans envoyer la lecture de secteur qui teste les firmwares plus anciens.

### Séquence : version, puis enregistrement

[![Diagramme de séquence sur la STeaMi V1c : le STM32WB55 lit STATUS, qui vaut 0x01 (libre, bit VERSION à 1), envoie GET_VERSION 0x02 et lit les 12 octets de la réponse (STM1, numéro de release, date), puis lit STATUS, envoie SET_FILENAME au STM32F103 et rend la main, lit le BME280 pendant que le STM32F103 écrit le nom dans la W25Q64 par SPI, puis, dans write(), attend que BUSY retombe avant chaque morceau de 30 octets envoyé avec WRITE_DATA, attend encore et lit ERROR](/img/diagrams/daplink-i2c-sequence.svg)](pathname:///img/diagrams/daplink-i2c-sequence.svg)

Ce diagramme suit `firmware_version()` de [`DaplinkBridge`](#daplinkbridge), puis `set_filename()` et `write()` de [`DaplinkFlash`](#daplinkflash), avec une mesure lue entre les deux. Avec un firmware antérieur à 2026-11-29.5, STATUS vaut 0x00 au repos et la phase 1 s'arrête après sa lecture. Avant chaque commande, la bibliothèque lit STATUS toutes les 5 ms tant que BUSY vaut 1. `set_filename()` rend la main dès SET_FILENAME envoyé : c'est `write()` qui attend la fin de cette commande, avant son premier WRITE_DATA. `write()` attend aussi la fin du dernier morceau, puis lit ERROR.

## Architecture flash F103

[![Schéma de la flash interne de 128 Ko du STM32F103 de la STeaMi : bootloader DAPLink de 47 Ko à 0x08000000, config zone STeaMi de 1 Ko à 0x0800BC00, firmware d'interface DAPLink de 79 Ko à 0x0800C000, paramètres DAPLink de 1 Ko à 0x0801FC00](/img/diagrams/flash-stm32f103.svg)](pathname:///img/diagrams/flash-stm32f103.svg)

| Zone               | Adresse                 | Taille | Description                        |
| ------------------ | ----------------------- | ------ | ---------------------------------- |
| Bootloader         | 0x08000000 à 0x0800BBFF | 47 Ko  | Bootloader DAPLink (jamais touché) |
| Config zone        | 0x0800BC00 à 0x0800BFFF | 1 Ko   | Données usine persistantes         |
| Interface firmware | 0x0800C000 à 0x0801FBFF | 79 Ko  | Firmware DAPLink                   |
| DAPLink settings   | 0x0801FC00 à 0x0801FFFF | 1 Ko   | Paramètres DAPLink                 |

Les adresses viennent de [`daplink_addr.h`](https://github.com/steamicc/DAPLink/blob/release_letssteam/source/hic_hal/stm32/stm32f103xb/daplink_addr.h) et de [`steami_config.h`](https://github.com/steamicc/DAPLink/blob/release_letssteam/source/board/steami/steami_config.h). Elles sont les mêmes sur les trois releases, qui portent toutes un STM32F103CBT6. La flash s'efface par pages de 1 Ko : la config zone et les paramètres DAPLink occupent chacun une page.

La config zone occupe l'intervalle laissé entre le bootloader et le firmware d'interface. Une mise à jour depuis le lecteur **MAINTENANCE** remplace le firmware d'interface sans l'effacer : le bootloader n'efface que la zone du firmware d'interface, de 0x0800C000 à 0x0801FBFF ([`iap_flash_intf.c`](https://github.com/steamicc/DAPLink/blob/release_letssteam/source/daplink/drag-n-drop/iap_flash_intf.c)). En revanche, un flash du STM32F103 par son port SWD avec effacement complet de la puce (ligne `Erase target` de DapLink-EasyFlash, `stm32f1x mass_erase` d'OpenOCD, `pyocd erase --chip`, `-e all` de STM32CubeProgrammer, **Erase Chip** de ST-LINK Utility) vide la config zone : la sauvegarder avant, puis la réécrire (voir [Sauvegarder et réécrire la config zone](#sauvegarder-et-réécrire-la-config-zone)). Le firmware d'interface ne remplace pas le bootloader de lui-même (option `DAPLINK_BOOTLOADER_UPDATE` absente de la configuration STeaMi), mais il accepte un fichier de bootloader copié sur le lecteur **STEAMI** tant que le mode automation est actif, ce qui est le cas par défaut ([`flash_decoder.c`](https://github.com/steamicc/DAPLink/blob/release_letssteam/source/daplink/drag-n-drop/flash_decoder.c), [`settings_rom.c`](https://github.com/steamicc/DAPLink/blob/release_letssteam/source/daplink/settings/settings_rom.c)).

Les paramètres DAPLink gardent les options choisies en copiant un fichier de configuration sur le lecteur **STEAMI** : `AUTO_RST.CFG` ou `HARD_RST.CFG`, `AUTO_ON.CFG` ou `AUTO_OFF.CFG`, `OVFL_ON.CFG` ou `OVFL_OFF.CFG`, `COMP_ON.CFG` ou `COMP_OFF.CFG` ([`settings_rom.c`](https://github.com/steamicc/DAPLink/blob/release_letssteam/source/daplink/settings/settings_rom.c), [`vfs_user.c`](https://github.com/steamicc/DAPLink/blob/release_letssteam/source/daplink/drag-n-drop/vfs_user.c)). DAPLink ne prend ces fichiers en compte que si l'automatisation est déjà autorisée ou si le bouton de reset est appuyé pendant la copie.

## API MicroPython

Trois modules de [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib) parlent au DAPLink. `DaplinkBridge` gère la liaison I2C ; `DaplinkFlash` et `SteamiConfig` passent par lui :

```text
steami_config  ──┐
                 ├──→  daplink_bridge  ──→  I2C (STM32F103)
daplink_flash  ──┘
```

### DaplinkBridge

Le pont gère toute la communication I2C avec le STM32F103 : identification, version du firmware, registres d'état et d'erreur, et accès à la config zone (1 Ko).

```python run
from machine import I2C
from daplink_bridge import DaplinkBridge

i2c = I2C("I2CINT")
bridge = DaplinkBridge(i2c)

print("WHO_AM_I:", hex(bridge.device_id()))
print("Config zone :", bridge.has_config_zone())
```

| Méthode                            | Description                                                                |
| ---------------------------------- | -------------------------------------------------------------------------- |
| `DaplinkBridge(i2c, address=0x3B)` | Créer le pont sur le bus I2C                                               |
| `device_id()`                      | Retourne WHO_AM_I (0x4C)                                                   |
| `firmware_version()`               | Retourne `(release, date)`, ou `None` si la version est inconnue           |
| `firmware_release_name()`          | Retourne `"AAAA-MM-JJ.N"`, `"dev"` pour un build local, ou `None`          |
| `busy()`                           | Retourne True si le pont est occupé                                        |
| `has_config_zone()`                | Retourne True si le firmware DAPLink a la config zone                      |
| `clear_config()`                   | Effacer la config zone                                                     |
| `write_config(data, offset=0)`     | Écrire dans la config zone (bytes ou str, offset de 0 à 1023)              |
| `read_config()`                    | Lire la config zone (octets jusqu'au premier 0xFF, `b""` si elle est vide) |

Les anciens firmwares DAPLink n'ont pas de config zone et se bloquent sur les commandes de configuration. Appeler `has_config_zone()` avant `read_config()`, `write_config()` ou `clear_config()`. Une fois connu, le résultat est gardé en mémoire et le test ne repasse pas sur le bus ; un pont qui ne répond pas (occupé, pas de réponse) donne False et sera testé de nouveau au prochain appel. `SteamiConfig` ne fait pas ce test lui-même.

L'exemple <a href={`https://github.com/steamicc/micropython-steami-lib/blob/${micropython.version}/lib/daplink_bridge/examples/bridge_info.py`}><code>bridge_info.py</code></a> de la bibliothèque affiche ce que rapporte le pont : son adresse, WHO_AM_I, l'indicateur d'occupation, le registre d'erreur, la présence de la config zone, puis le texte qu'elle contient (le JSON de `SteamiConfig` sur une carte configurée), avec un point à la place de chaque octet non imprimable. Il ne fait que lire, et ne lit pas la config zone d'un firmware qui ne l'a pas. C'est l'équivalent du croquis Arduino [bridge_info](./arduino/exemples/daplink-bridge.md#bridge_info).

#### Lire la version du firmware

`firmware_version()` renvoie un tuple de deux entiers, `(release, date)` : le numéro N de la release `AAAA-MM-JJ.N` et la date `AAAAMMJJ`, par exemple `(5, 20261129)` pour la release 2026-11-29.5. Un firmware compilé localement donne `(0, 0)`. `firmware_release_name()` en fait le nom de la release, `"2026-11-29.5"`, ou `"dev"` quand le numéro vaut 0. Pour comparer deux releases, comparer le numéro, pas la date.

Les deux méthodes renvoient `None` avec un firmware antérieur à 2026-11-29.5, qui n'a pas la commande GET_VERSION, et quand le pont ne répond pas : erreur de bus, pont toujours occupé après 500 ms, réponse sans la marque `STM1` (voir [Commande GET_VERSION](#commande-get_version)). Un résultat connu est gardé en mémoire, la version comme l'absence de la commande : le bus n'est lu qu'au premier appel. Un pont qui n'a pas répondu est interrogé de nouveau à l'appel suivant.

L'exemple [`firmware_version.py`](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/daplink_bridge/examples/firmware_version.py) de la bibliothèque affiche la release, ou explique que le firmware est trop ancien :

```python file=.external/micropython-steami-lib/lib/daplink_bridge/examples/firmware_version.py

```

D'après le code de l'exemple, la console affiche avec la release 2026-11-29.5 :

```text
=== DAPLink firmware ===
Release:  2026-11-29.5
Number:   5
Date:     20261129
```

Avec un firmware compilé localement, les trois lignes donnent `dev`, `0` et `0`. Avec un firmware plus ancien, ou si le pont ne répond pas, l'exemple écrit `Version unknown: this DAPLink firmware is older than the`, `I2C version command (GET_VERSION), or the bridge did not answer.` puis `Update the DAPLink firmware to read its release here.` (voir [Mise à jour du firmware](#mise-à-jour-du-firmware)).

### DaplinkFlash

`DaplinkFlash` gère le fichier de la flash externe W25Q64, que l'ordinateur voit sur le disque USB.

```python run
from machine import I2C
from daplink_bridge import DaplinkBridge
from daplink_flash import DaplinkFlash

i2c = I2C("I2CINT")
bridge = DaplinkBridge(i2c)
flash = DaplinkFlash(bridge)
print("Fichier courant :", flash.get_filename())  # lecture seule
```

| Méthode                   | Description                       |
| ------------------------- | --------------------------------- |
| `DaplinkFlash(bridge)`    | Créer le driver sur un pont       |
| `set_filename(name, ext)` | Définir le fichier (format 8.3)   |
| `get_filename()`          | Retourne (name, ext)              |
| `clear_flash()`           | Effacer toute la flash W25Q64     |
| `write(data)`             | Écrire des données (bytes ou str) |
| `write_line(text)`        | Écrire une ligne (texte + \\n)    |
| `read_sector(sector)`     | Lire un secteur de 256 octets     |
| `read(length=None)`       | Lire le fichier courant           |

`clear_flash()` n'efface pas la config zone, qui se trouve dans la flash interne du STM32F103.

### Exemple : écrire des données CSV

```python file=.external/micropython-steami-lib/lib/daplink_flash/examples/write_csv.py confirm="Efface le contenu du fichier du disque USB, le renomme DATA.CSV et y écrit 4 lignes : contenu précédent effacé définitivement"

```

L'exemple lit l'identifiant du pont (`WHO_AM_I`), nomme le fichier `DATA.CSV`, l'efface, attend 500 ms, puis y écrit un en-tête et trois lignes de mesures (`temperature`, `humidity`, `pressure`, séparées par des points-virgules). Il relit ensuite le fichier et affiche son contenu en anglais dans la console. Les valeurs sont des exemples fixes, sans lecture de capteur.

Les données sont ensuite accessibles via USB Mass Storage en branchant la carte à un ordinateur.

### SteamiConfig

```python run
from machine import I2C
from daplink_bridge import DaplinkBridge
from steami_config import SteamiConfig

i2c = I2C("I2CINT")
bridge = DaplinkBridge(i2c)
config = SteamiConfig(bridge)

if bridge.has_config_zone():
    config.load()
    if config.is_empty():
        print("Config zone empty: the board is detected by probing")
    else:
        print(f"Board: {config.board_name}")
        print(f"Revision: {config.board_revision}")
else:
    print("DAPLink sans config zone : mettre à jour le firmware")
```

| Propriété / Méthode                                  | Description                                     |
| ---------------------------------------------------- | ----------------------------------------------- |
| `SteamiConfig(bridge)`                               | Créer la config sur un pont                     |
| `load()`                                             | Charger la config depuis la flash               |
| `load_strict()`                                      | Charger, mais `ValueError` si le JSON est faux  |
| `is_empty()`                                         | `True` quand la copie en mémoire est vide       |
| `save()`                                             | Sauvegarder (`SteamiConfigSaveError` si échec)  |
| `board_revision`                                     | Code de révision (int ou None)                  |
| `board_name`                                         | Nom de la carte (str ou None)                   |
| `set_temperature_calibration(sensor, gain, offset)`  | Stocker la calibration température              |
| `get_temperature_calibration(sensor)`                | Lire la calibration température                 |
| `apply_temperature_calibration(sensor_instance)`     | Appliquer la calibration à un capteur           |
| `set_magnetometer_calibration(hard_iron_x, …)`       | Stocker la calibration du LIS2MDL (6 valeurs)   |
| `get_magnetometer_calibration()`                     | Lire la calibration du LIS2MDL                  |
| `apply_magnetometer_calibration(lis2mdl_instance)`   | Appliquer la calibration au LIS2MDL             |
| `set_accelerometer_calibration(ox, oy, oz)`          | Stocker les décalages de l'accéléromètre (en g) |
| `get_accelerometer_calibration()`                    | Lire les décalages de l'accéléromètre           |
| `apply_accelerometer_calibration(ism330dl_instance)` | Appliquer les décalages à l'ISM330DL            |
| `set_microphone_calibration(offset)`                 | Stocker le décalage du microphone (en dB)       |
| `get_microphone_calibration()`                       | Lire le décalage du microphone (dict ou None)   |
| `clear_microphone_calibration()`                     | Retirer le décalage du microphone               |
| `apply_microphone_calibration(imp34dt05_instance)`   | Appliquer le décalage à l'IMP34DT05             |
| `set_boot_count(count)`                              | Fixer le compteur de démarrages                 |
| `get_boot_count()`                                   | Lire le compteur de démarrages (int ou None)    |
| `increment_boot_count()`                             | Ajouter 1 au compteur de démarrages             |

Les méthodes `set_*` et `increment_boot_count()` ne modifient que la copie en mémoire : `save()` l'écrit dans la config zone. Le code de révision est décrit dans [Révisions de la carte](../hardware/revisions.md#identifier-sa-version).

#### Capteurs supportés pour la calibration température

| Clé   | Capteur                                          |
| ----- | ------------------------------------------------ |
| `mag` | LIS2MDL                                          |
| `ism` | ISM330DL                                         |
| `hid` | WSEN-HIDS                                        |
| `pad` | WSEN-PADS                                        |
| `bme` | BME280                                           |
| `hts` | WSEN-HIDS (ancienne clé, lue pour compatibilité) |

La clé `hts` vient d'anciens outils de calibration, qui rangeaient sous ce nom la calibration du capteur d'humidité à l'adresse `0x5F`. Ce capteur est le WSEN-HIDS : aucune carte STeaMi ne porte de HTS221. `steami_config` lit et écrit toujours cette clé sous le nom `hts221`, pour relire les zones déjà écrites. Le driver [`steami`](./micropython/drivers.md#drivers-disponibles) s'en sert pour le WSEN-HIDS quand la clé `hid` manque ou ne contient que la calibration neutre (gain 1, décalage 0).

#### Format JSON de la config zone

```json
{
  "rev": 131,
  "name": "STeaMi-01",
  "tc": { "hid": { "g": 1.0, "o": -0.5 }, "pad": { "g": 1.0, "o": -1.73 } },
  "cm": { "hx": 12.3, "hy": -5.1, "hz": 0.8, "sx": 1.01, "sy": 0.98, "sz": 1.0 },
  "ca": { "ox": 0.01, "oy": -0.02, "oz": 0.03 },
  "mi": { "o": -2.5 },
  "bc": 0
}
```

| Clé    | Contenu                                                                  |
| ------ | ------------------------------------------------------------------------ |
| `rev`  | Code de révision de la carte                                             |
| `name` | Nom de la carte                                                          |
| `tc`   | Calibration température par capteur : gain `g`, offset `o`               |
| `cm`   | Calibration du magnétomètre : hard-iron `hx/hy/hz`, soft-iron `sx/sy/sz` |
| `ca`   | Décalages de l'accéléromètre en g : `ox/oy/oz`                           |
| `mi`   | Décalage du niveau sonore du microphone, en dB : `o`                     |
| `bc`   | Compteur de démarrages                                                   |

## Mise à jour du firmware

Le firmware DAPLink se met à jour depuis le lecteur **MAINTENANCE**, que présente le bootloader du STM32F103. Quand le DAPLink de la carte est plus ancien que celui retenu par le wiki, la page Téléverser du Codespace et les boutons du wiki qui se connectent à la carte affichent ces étapes (voir [Mettre à jour le DAPLink depuis la page](./arduino/outils/codespace.md#mettre-à-jour-le-daplink-depuis-la-page)). Cette mise à jour n'efface ni le programme de la carte ni la config zone (voir [Architecture flash F103](#architecture-flash-f103)).

1. Télécharger [stm32f103xb_steami32_if_crc.bin](https://github.com/steamicc/DAPLink/releases/latest/download/stm32f103xb_steami32_if_crc.bin) (dernière release du DAPLink).
2. Débrancher le câble USB de la carte, puis le rebrancher en maintenant le bouton **Reset** enfoncé : un lecteur **MAINTENANCE** apparaît à la place du lecteur de la carte (**STEAMI**). Relâcher alors le bouton. Si une batterie est branchée, la débrancher aussi : sinon la carte reste alimentée et le lecteur **MAINTENANCE** n'apparaît pas.
3. Copier le fichier téléchargé sur le lecteur **MAINTENANCE**, puis attendre que le lecteur de la carte revienne.

Si le lecteur **MAINTENANCE** n'apparaît pas, ou pour ne pas débrancher la batterie, créer un fichier vide nommé `START_BL.ACT` sur le lecteur de la carte (**STEAMI**) : la carte redémarre sur le lecteur **MAINTENANCE**. Sous Windows, vérifier que le fichier ne s'appelle pas `START_BL.ACT.txt` (voir [le dépannage du Codespace](./arduino/outils/codespace.md#le-bouton-redémarrer-la-carte-ne-fonctionne-pas)).

## Installation initiale (DapLink-EasyFlash)

Pour une carte neuve sans DAPLink, l'installation initiale se fait via une sonde SWD (ST-Link ou Black Magic Probe) avec l'outil [DapLink-EasyFlash](https://github.com/steamicc/DapLink-EasyFlash) :

1. Connecter la sonde SWD aux broches SWCLK/SWDIO du port debug
2. Connecter la carte via USB
3. Lancer DapLink-EasyFlash

L'outil effectue automatiquement :

- Déverrouillage du RDP du STM32F103
- Effacement de la flash
- Flash du bootloader
- Flash du firmware DAPLink

L'effacement vide aussi la config zone : nom de la carte, code de révision et calibrations. Pour reprendre par SWD une carte déjà configurée, la sauvegarder d'abord, puis la réécrire une fois le DAPLink réinstallé (voir [Sauvegarder et réécrire la config zone](#sauvegarder-et-réécrire-la-config-zone)).

### Fichiers firmware

| Composant            | Lien                                                                                                                    |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Bootloader STM32F103 | [stm32f103xb_bl.bin](https://github.com/steamicc/DAPLink/releases/latest/download/stm32f103xb_bl.bin)                   |
| Firmware STeaMi      | [stm32f103xb_steami32_if.bin](https://github.com/steamicc/DAPLink/releases/latest/download/stm32f103xb_steami32_if.bin) |

Voir le [README DapLink-EasyFlash](https://github.com/steamicc/DapLink-EasyFlash) pour les instructions détaillées et le câblage.

## Sauvegarder et réécrire la config zone

Un flash du STM32F103 par SWD avec effacement complet de la puce vide la config zone (voir [Architecture flash F103](#architecture-flash-f103)). Sur une carte déjà configurée, la sauvegarder avant de poser la sonde, puis la réécrire une fois le DAPLink réinstallé. La mise à jour par le lecteur **MAINTENANCE** n'en a pas besoin : elle garde la zone.

Avant le flash, lire la zone avec ce programme MicroPython. Il ne modifie rien et affiche le texte JSON de la zone (voir [Format JSON de la config zone](#format-json-de-la-config-zone)) : le copier dans un fichier de l'ordinateur.

```python run
from machine import I2C
from daplink_bridge import DaplinkBridge

bridge = DaplinkBridge(I2C("I2CINT"))
if bridge.has_config_zone():
    print(bridge.read_config().decode())
else:
    print("Pas de config zone, ou pont sans réponse : relancer le programme")
```

Une ligne vide signale une zone déjà vide : il n'y a rien à sauvegarder. Si `Pas de config zone` revient à chaque essai, le firmware DAPLink est trop ancien pour avoir une config zone, ou le pont I2C ne répond pas : la zone ne peut pas être lue par ce programme.

Après le flash, une fois le lecteur **STEAMI** revenu, réécrire la zone avec ce second programme, en remplaçant le texte de `SAUVEGARDE` par celui copié. Il efface la zone, y écrit la sauvegarde, puis la relit :

```python
from machine import I2C
from daplink_bridge import DaplinkBridge

SAUVEGARDE = '{"rev":131,"name":"STeaMi-07"}'  # texte copié avant le flash

bridge = DaplinkBridge(I2C("I2CINT"))
if bridge.has_config_zone():
    bridge.clear_config()
    bridge.write_config(SAUVEGARDE)
    print("Relu :", bridge.read_config().decode())
else:
    print("Pas de config zone : le firmware DAPLink est-il installé ?")
```

Ne pas interrompre ce programme (bouton **Reset**, câble USB) entre l'effacement et l'écriture. Le texte relu doit être identique à la sauvegarde.

En Arduino, l'exemple **STeaMi → STEAMI_CONFIG → [show_config](./arduino/exemples/steami-config.md#show_config)** affiche le contenu de la zone, un champ par ligne : noter ce qu'il affiche avant le flash. Après le flash, réécrire le code de révision avec le programme de [Corriger le code de révision](./arduino/carte.md#corriger-le-code-de-révision), et le nom en ajoutant `config->setBoardName("…");` avant `save()`. Refaire ensuite les calibrations (voir [Calibrations](./arduino/carte.md#calibrations)) plutôt que de recopier les valeurs notées : show_config arrondit les calibrations de température et de l'accéléromètre à quatre décimales, et celles du magnétomètre à deux. show_config n'affiche pas non plus la calibration du microphone (`mi`). Le premier programme MicroPython, lui, sauvegarde la zone telle quelle, `mi` compris : le préférer quand MicroPython est installé. Le rôle de chaque valeur est décrit dans [La zone de configuration](./micropython/stockage.md#la-zone-de-configuration).

## Pile radio Bluetooth

La pile radio tourne sur le second cœur du STM32WB55, pas sur le DAPLink. Les outils qui l'installent passent par le DAPLink, à travers le câble USB, et le bouton **Vérifier la pile radio** du wiki demande le DAPLink proposé par le wiki (voir [Condition : le DAPLink du wiki](./pile-radio.md#condition--le-daplink-du-wiki)). Le choix de la pile et son installation sont décrits dans [Pile radio Bluetooth](./pile-radio.md).

## Voir aussi

- [Arduino, fichier sur le disque USB](./arduino/stockage.md#fichier-sur-le-disque-usb) : drivers `SteamiDaplinkFlash` et `SteamiConfig`
- [Arduino, exemples DAPLINK_BRIDGE](./arduino/exemples/daplink-bridge.md) : driver `SteamiDaplinkBridge`, release du firmware
- [STM32F103](../hardware/main-components/stm32f103.md) : détails du microcontrôleur d'interface
- [Flash W25Q64](../hardware/main-components/w25q64.md) : mémoire flash externe
- [Conception, service et USB](../design/service-usb.md) : exigences et justifications
- [Fabrication et qualification](../manufacturing/index.md) : préparer une carte assemblée et vérifier son fonctionnement
- [Code source DAPLink](https://github.com/steamicc/DAPLink) : firmware (branche `release_letssteam`)
- [DapLink-EasyFlash](https://github.com/steamicc/DapLink-EasyFlash) : outil d'installation initiale
- [Pile radio Bluetooth](./pile-radio.md) : choix et installation de la pile radio
- [Code source daplink_bridge](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/daplink_bridge) : pont I2C MicroPython
- [Code source daplink_flash](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/daplink_flash) : driver MicroPython
- [Code source steami_config](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami_config) : module config
