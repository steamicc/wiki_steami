---
title: La bibliothèque STeaMi
sidebar_position: 2.5
description: Installer la bibliothèque Arduino STeaMi sans Internet, retirer d'anciennes copies des pilotes et mettre à jour un programme écrit avec les anciens noms.
---

# La bibliothèque STeaMi

La bibliothèque **STeaMi** réunit les pilotes de tous les composants de la carte. Elle est développée dans le dépôt [arduino-steami-lib](https://github.com/steamicc/arduino-steami-lib) et publiée à chaque version dans [arduino-steami](https://github.com/steamicc/arduino-steami), que suit le gestionnaire de bibliothèques de l'Arduino IDE. Le Bluetooth a sa propre bibliothèque, **STM32duinoBLE**, proposée en même temps.

L'installation habituelle est décrite dans [Installation](../demarrer/installation.md#installer-la-bibliothèque-steami). Cette page traite les autres cas.

## Installation sans accès à Internet

[![1. Télécharger : sur un poste connecté, prendre le fichier Source code (zip). 2. Copier ce fichier sur chaque poste, par clé USB par exemple. 3. Ajouter : dans l'Arduino IDE, menu Croquis, Inclure une bibliothèque, Ajouter la bibliothèque .ZIP. Refaire les mêmes étapes avec STM32duinoBLE si les exemples Bluetooth sont utilisés.](/img/diagrams/reference-bibliotheque-zip.svg)](pathname:///img/diagrams/reference-bibliotheque-zip.svg)

Dans une salle sans accès au gestionnaire de bibliothèques :

1. Sur un poste connecté, ouvrir la [dernière version de arduino-steami](https://github.com/steamicc/arduino-steami/releases/latest) et télécharger **Source code (zip)**.
2. Sur chaque poste, dans l'Arduino IDE : **Croquis → Inclure une bibliothèque → Ajouter la bibliothèque .ZIP**, puis choisir le fichier téléchargé.
3. Installer de la même façon la bibliothèque STM32duinoBLE si les exemples Bluetooth sont utilisés.

## Si les pilotes avaient été copiés à la main {#si-les-drivers-avaient-été-copiés-à-la-main}

Une version précédente du wiki faisait copier des dossiers de pilotes (`ism330dl`, `lis2mdl`…) dans le dossier `libraries` du carnet de croquis. Ces copies entrent en conflit avec la bibliothèque STeaMi et provoquent des erreurs de compilation. Avant d'installer STeaMi, supprimer ces dossiers. Ils se trouvent dans le sous-dossier `libraries` du **carnet de croquis**, dont l'emplacement est indiqué dans **Fichier → Préférences** (par défaut `Documents/Arduino/libraries` sous Windows et macOS, `~/Arduino/libraries` sous Linux).

De même, ne pas installer en plus l'ancienne bibliothèque **MCP23009E** du gestionnaire : le pilote du D-PAD est déjà inclus dans STeaMi.

## Programmes écrits avec les anciens noms

Chaque pilote de STeaMi porte le préfixe `Steami`, dans son en-tête comme dans le nom de sa classe. Un programme écrit avec les anciens noms, sans ce préfixe, ne compile plus : il suffit de remplacer les noms.

| Avant                                                  | Maintenant                                                        |
| ------------------------------------------------------ | ----------------------------------------------------------------- |
| `#include <ISM330DL.h>`, `ISM330DL imu(…)`             | `#include <SteamiISM330DL.h>`, `SteamiISM330DL imu(…)`            |
| `#include <LIS2MDL.h>`, `LIS2MDL mag(…)`               | `#include <SteamiLIS2MDL.h>`, `SteamiLIS2MDL mag(…)`              |
| `#include <VL53L1X.h>`, `VL53L1X tof(…)`               | `#include <SteamiVL53L1X.h>`, `SteamiVL53L1X tof(…)`              |
| `#include <MCP23009E.h>`, `MCP23009E dpad(…)`          | `#include <SteamiMCP23009E.h>`, `SteamiMCP23009E dpad(…)`         |
| `#include <BQ27441.h>`, `BQ27441 batterie(…)`          | `#include <SteamiBQ27441.h>`, `SteamiBQ27441 batterie(…)`         |
| `#include <WSEN_PADS.h>`, `WSEN_PADS pression(…)`      | `#include <SteamiWsenPads.h>`, `SteamiWsenPads pression(…)`       |
| `#include <WsenHids.h>`, `WsenHids humidite(…)`        | `#include <SteamiWsenHids.h>`, `SteamiWsenHids humidite(…)`       |
| `#include <APDS9960.h>`, `APDS9960 lumiere(…)`         | `#include <SteamiAPDS9960.h>`, `SteamiAPDS9960 lumiere(…)`        |
| `#include <SSD1327.h>`, `WS_OLED_128X128_STEAMI oled;` | `#include <SteamiSSD1327.h>`, `SteamiSSD1327 oled;`               |
| `#include <DaplinkBridge.h>`, `DaplinkBridge pont(…)`  | `#include <SteamiDaplinkBridge.h>`, `SteamiDaplinkBridge pont(…)` |

Les types définis dans une classe suivent son nom (`ISM330DL::Vector3` devient `SteamiISM330DL::Vector3`). Les constantes (`MCP23009_BTN_UP`, `WSEN_HIDS_ODR_1_HZ`…) ne changent pas.

Les programmes de la V1c qui utilisaient les bibliothèques **Adafruit BME280 Library** ou **GFX Library for Arduino** fonctionnent toujours. Les pilotes de la bibliothèque STeaMi sont plus simples : rien à installer en plus, et `SteamiGC9A01` laisse libre la broche P10, sur laquelle l'ancien programme de l'écran déplaçait le MISO du SPI (voir [Écran](../explorer/ecran/pilotes/index.md)).

Les dépôts d'élèves créés dans un [Codespace](../outils/codespace/index.md) gardent la version des pilotes de leur création : les plus anciens utilisent encore les anciens noms.

## Voir aussi

- [Pilotes bas niveau](./pilotes.md) : la classe et les exemples de chaque composant.
- [Conventions de l'API](./conventions.md) : ce que les pilotes ont en commun.
