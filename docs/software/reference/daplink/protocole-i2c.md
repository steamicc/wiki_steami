---
title: Protocole I2C
sidebar_position: 1
---

# Protocole I2C

Le STM32F103 est accessible via le bus I2C1 à l'adresse **0x3B**.

## Commandes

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

## Constantes

| Constante       | Valeur | Description                        |
| --------------- | ------ | ---------------------------------- |
| Adresse I2C     | 0x3B   | Adresse du DAPLink sur I2C1        |
| MAX_WRITE_CHUNK | 30     | Octets max par commande WRITE_DATA |
| SECTOR_SIZE     | 256    | Taille d'un secteur flash          |
| MAX_SECTORS     | 32768  | Nombre max de secteurs (8 Mo)      |
| CONFIG_SIZE     | 1024   | Taille de la config zone (1 Ko)    |
| FILENAME_LEN    | 8      | Longueur max du nom de fichier     |
| EXT_LEN         | 3      | Longueur max de l'extension        |

## Trames

[![Trames I2C du pont DAPLink 0x3B sur la STeaMi V1c : commande suivie de 0 à 31 octets, lecture de registre après un redémarrage, réponse de 12 octets de GET_VERSION 0x02 (marque STM1, numéro de release et date en entiers de 32 bits little-endian), lecture de bloc de 256 octets dans une seconde transaction, bits BUSY et VERSION du registre STATUS](/img/diagrams/daplink-i2c-trames.svg)](pathname:///img/diagrams/daplink-i2c-trames.svg)

Le STM32WB55 est le maître du bus et fixe donc sa vitesse. Le fork MicroPython n'a pas de pilote I2C matériel pour le STM32WB55 : `I2C("I2CINT")` y est un I2C logiciel, réglé par défaut à `freq=400000` ([`machine_i2c.c`](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/ports/stm32/machine_i2c.c)), et la bibliothèque l'ouvre sans préciser `freq`. Côté STM32F103, l'esclave est le périphérique I2C2 (PB10/PB11). Chaque échange commence par l'octet de commande ; le nombre d'octets qui le suivent est fixé par la commande ([`steami_i2c.c`](https://github.com/steamicc/DAPLink/blob/release_letssteam/source/board/steami/steami_i2c.c)).

| Trame                                                  | Commandes et octets envoyés après le code                                                                                                                                                                   | Réponse                                                                                                                                                                                                 |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Commande, avec ou sans arguments                       | CLEAR_FLASH, CLEAR_CONFIG : aucun ; SET_FILENAME : 11 (nom 8.3 complété par des espaces) ; WRITE_DATA : 31 (nombre n, puis 30 octets) ; WRITE_CONFIG : 31 (décalage sur 2 octets, nombre n, puis 28 octets) | Aucune                                                                                                                                                                                                  |
| Lecture d'un registre (redémarrage après la commande)  | WHO_AM_I, GET_VERSION, GET_FILENAME, STATUS, ERROR : aucun                                                                                                                                                  | WHO_AM_I : 1 octet (0x4C) ; GET_VERSION : 12 octets (voir [Commande GET_VERSION](#commande-get_version)) ; GET_FILENAME : 11 octets ; STATUS : 1 octet, bit 7 = BUSY, bit 0 = VERSION ; ERROR : 1 octet |
| Lecture d'un bloc (commande, puis seconde transaction) | READ_SECTOR : 2 (secteur 0 à 32767, poids fort en premier) ; READ_CONFIG : 2 (décalage 0 à 768)                                                                                                             | 256 octets                                                                                                                                                                                              |

Le STM32F103 exécute les commandes et prépare les réponses toutes les 30 ms. Pendant une lecture, il retient l'horloge SCL jusqu'à ce que la réponse soit prête ; sans réponse au bout de 500 ms, il renvoie 0xFF. Tant que le bit BUSY de STATUS vaut 1, il ignore toute commande autre que WHO_AM_I, GET_VERSION, STATUS et ERROR, sans le signaler dans le registre d'erreur. Avant la lecture d'un bloc, `daplink_flash` marque une pause de 200 ms pour un secteur, et `daplink_bridge` de 100 ms pour la config zone.

Le registre ERROR est remis à 0 après chaque lecture :

| Bit | Signification                                                                                           |
| --- | ------------------------------------------------------------------------------------------------------- |
| 0   | Paramètre invalide                                                                                      |
| 1   | Nom de fichier invalide                                                                                 |
| 2   | Fichier plein (remis à 0 par CLEAR_FLASH)                                                               |
| 7   | Échec de la dernière commande qui a lancé une tâche (écriture, effacement, lecture d'un bloc ou du nom) |

Le bit 7 est aussi remis à 0 quand une nouvelle tâche commence. WHO_AM_I, GET_VERSION et STATUS n'y touchent pas : le maître peut attendre que BUSY retombe, puis lire ERROR. Un firmware antérieur à la release 2026-12-29.7 efface ce bit à chaque commande, STATUS y compris : pour voir l'échec avec tous les firmwares, lire ERROR avant STATUS.

WRITE_DATA avec un nombre n supérieur à 30 est refusé : le bit 0 passe à 1 et rien n'est écrit.

## Commande GET_VERSION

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

Un firmware plus ancien ignore la commande 0x02 : il ne prépare aucune réponse, et la lecture qui suit retient l'horloge SCL jusqu'à 500 ms, sur le bus que partagent les capteurs. Les deux bibliothèques, MicroPython et Arduino, n'envoient donc GET_VERSION qu'après avoir lu STATUS sans erreur de bus, avec BUSY à 0 et VERSION à 1. Tant que BUSY vaut 1, elles relisent STATUS, pendant 500 ms au plus ; une lecture restée sans réponse rend 0xFF, BUSY compris, et n'est donc jamais prise pour un firmware récent. Elles vérifient ensuite que la réponse commence par `STM1`. Avec un firmware plus ancien, elles s'arrêtent à la lecture de STATUS et signalent une version inconnue : `None` pour `firmware_version()` en MicroPython (voir [Lire la version du firmware](./api-micropython.md#lire-la-version-du-firmware)), `false` pour `firmwareVersion()` en Arduino (voir [Exemples DAPLINK_BRIDGE](../../arduino/reference/exemples/daplink-bridge.md#firmware_version)).

Un firmware qui met VERSION à 1 a aussi la config zone : `has_config_zone()` en MicroPython et `hasConfigZone()` en Arduino répondent alors sans envoyer la lecture de secteur qui teste les firmwares plus anciens.

## Séquence : version, puis enregistrement

[![Diagramme de séquence sur la STeaMi V1c : le STM32WB55 lit STATUS, qui vaut 0x01 (libre, bit VERSION à 1), envoie GET_VERSION 0x02 et lit les 12 octets de la réponse (STM1, numéro de release, date), puis lit STATUS, envoie SET_FILENAME au STM32F103 et rend la main, lit le BME280 pendant que le STM32F103 écrit le nom dans la W25Q64 par SPI, puis, dans write(), attend que BUSY retombe avant chaque morceau de 30 octets envoyé avec WRITE_DATA, attend encore et lit ERROR](/img/diagrams/daplink-i2c-sequence.svg)](pathname:///img/diagrams/daplink-i2c-sequence.svg)

Ce diagramme suit `firmware_version()` de [`DaplinkBridge`](./api-micropython.md#daplinkbridge), puis `set_filename()` et `write()` de [`DaplinkFlash`](./api-micropython.md#daplinkflash), avec une mesure lue entre les deux. Avec un firmware antérieur à 2026-11-29.5, STATUS vaut 0x00 au repos et la phase 1 s'arrête après sa lecture. Avant chaque commande, la bibliothèque lit STATUS toutes les 5 ms tant que BUSY vaut 1. `set_filename()` rend la main dès SET_FILENAME envoyé : c'est `write()` qui attend la fin de cette commande, avant son premier WRITE_DATA. `write()` attend aussi la fin du dernier morceau, puis lit ERROR.
