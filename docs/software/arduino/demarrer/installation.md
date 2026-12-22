---
title: Bibliothèques STeaMi
sidebar_label: Installation
sidebar_position: 1
---

import EssayerExemple from '@site/src/components/EssayerExemple';

# Bibliothèques STeaMi

La LED RGB, les boutons A, B et MENU et le buzzer s'utilisent sans bibliothèque. Tous les autres composants de la carte nécessitent un pilote : accéléromètre et gyroscope, magnétomètre, capteur de distance, capteurs de pression, d'humidité et de lumière, D-PAD, jauge de batterie, écran et Bluetooth. Ces pilotes sont réunis dans une seule bibliothèque Arduino, **STeaMi**, disponible dans le gestionnaire de bibliothèques de l'Arduino IDE, à l'exception du Bluetooth ; le [tableau des pilotes](#les-drivers-des-composants) donne l'en-tête de chaque composant. Elle est développée dans le dépôt [arduino-steami-lib](https://github.com/steamicc/arduino-steami-lib) et publiée à chaque version dans [arduino-steami](https://github.com/steamicc/arduino-steami).

## Installer la bibliothèque STeaMi

1. Ouvrir le **gestionnaire de bibliothèques** : icône de livres dans la barre latérale, ou **Outils → Gérer les bibliothèques**.
2. Rechercher **STeaMi** et cliquer sur **Installer**.
3. L'IDE propose d'installer aussi la bibliothèque **STM32duinoBLE**, utilisée par les exemples Bluetooth : choisir **Tout installer**.

Les mises à jour se font de la même façon : le gestionnaire de bibliothèques signale quand une nouvelle version est disponible.

### Installation sans accès à Internet

Pour une salle sans accès au gestionnaire de bibliothèques :

1. Sur un poste connecté, ouvrir la [dernière version de arduino-steami](https://github.com/steamicc/arduino-steami/releases/latest) et télécharger **Source code (zip)**.
2. Sur chaque poste, dans l'Arduino IDE : **Croquis → Inclure une bibliothèque → Ajouter la bibliothèque .ZIP**, puis choisir le fichier téléchargé.
3. Installer de la même façon la bibliothèque STM32duinoBLE si les exemples Bluetooth sont utilisés.

### Si les pilotes avaient été copiés à la main {#si-les-drivers-avaient-été-copiés-à-la-main}

Une version précédente de cette page faisait copier des dossiers de pilotes (`ism330dl`, `lis2mdl`…) dans le dossier `libraries` du carnet de croquis. Ces copies entrent en conflit avec la bibliothèque STeaMi et provoquent des erreurs de compilation. Avant d'installer STeaMi, supprimer ces dossiers. Ils se trouvent dans le sous-dossier `libraries` du **carnet de croquis**, dont l'emplacement est indiqué dans **Fichier → Préférences** (par défaut `Documents/Arduino/libraries` sous Windows et macOS, `~/Arduino/libraries` sous Linux).

De même, ne pas installer en plus l'ancienne bibliothèque **MCP23009E** du gestionnaire : le pilote du D-PAD est déjà inclus dans STeaMi.

### Programmes écrits avec les anciens noms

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

Les dépôts d'élèves créés dans un [Codespace](../outils/codespace.md) gardent la version des pilotes de leur création : les plus anciens utilisent encore les anciens noms.

## Les pilotes des composants {#les-drivers-des-composants}

Le tableau suivant donne, pour chaque composant de la carte, la bibliothèque qui le pilote et l'en-tête à inclure.

| Composant                                         | Bibliothèque à installer | `#include`               | Releases      |
| ------------------------------------------------- | ------------------------ | ------------------------ | ------------- |
| Accéléromètre et gyroscope (ISM330DL)             | STeaMi                   | `<SteamiISM330DL.h>`     | V1a, V1b, V1c |
| Magnétomètre, boussole (LIS2MDL)                  | STeaMi                   | `<SteamiLIS2MDL.h>`      | V1a, V1b, V1c |
| Distance (VL53L1X)                                | STeaMi                   | `<SteamiVL53L1X.h>`      | V1a, V1b, V1c |
| D-PAD (MCP23009E)                                 | STeaMi                   | `<SteamiMCP23009E.h>`    | V1a, V1b, V1c |
| Jauge de batterie (BQ27441)                       | STeaMi                   | `<SteamiBQ27441.h>`      | V1a, V1b, V1c |
| Pression et température (WSEN-PADS)               | STeaMi                   | `<SteamiWsenPads.h>`     | V1a, V1b      |
| Humidité et température (WSEN-HIDS)               | STeaMi                   | `<SteamiWsenHids.h>`     | V1a, V1b      |
| Lumière, couleur, proximité et gestes (APDS-9960) | STeaMi                   | `<SteamiAPDS9960.h>`     | V1a, V1b      |
| Pression, humidité et température (BME280)        | STeaMi                   | `<SteamiBME280.h>`       | V1c           |
| Écran OLED 128 × 128 (SSD1327)                    | STeaMi                   | `<SteamiSSD1327.h>`      | V1a, V1b      |
| Écran TFT couleur 240 × 240 (GC9A01)              | STeaMi                   | `<SteamiGC9A01.h>`       | V1c           |
| Fichier sur le disque USB (DAPLink)               | STeaMi                   | `<SteamiDaplinkFlash.h>` | V1a, V1b, V1c |
| Configuration persistante (DAPLink)               | STeaMi                   | `<SteamiConfig.h>`       | V1a, V1b, V1c |
| Bluetooth Low Energy (STM32WB55)                  | STM32duinoBLE            | `<STM32duinoBLE.h>`      | V1a, V1b, V1c |
| Microphone (IMP34DT05)                            | STeaMi                   | `<SteamiIMP34DT05.h>`    | V1a, V1b, V1c |

STM32duinoBLE est proposée automatiquement à l'installation de STeaMi.

Un programme peut inclure seulement les pilotes dont il a besoin. **Croquis → Inclure une bibliothèque → STeaMi** ajoute `#include <STeaMi.h>`, qui inclut tous les pilotes STeaMi d'un coup.

Les exemples font les deux, sauf cinq exemples BLE qui n'utilisent que STM32duinoBLE : `#include <STeaMi.h>` charge toute la bibliothèque, et les `#include <Steami…h>` qui le suivent nomment les classes et les pilotes que l'exemple utilise. Chaque en-tête n'est lu qu'une fois, même inclus deux fois : ce doublon ne provoque pas d'erreur.

Les exemples des pilotes STeaMi sont rangés par composant dans **Fichier → Exemples → STeaMi** : par exemple **STeaMi → LIS2MDL → MagnetCompass**, ou **STeaMi → BLE → BleBeacon** pour le Bluetooth. Dans le menu, STeaMi apparaît dans la section « Exemples des librairies personnalisées ».

![Menu Fichier → Exemples de l'Arduino IDE : sous « Exemples des librairies personnalisées », le sous-menu STeaMi liste les composants, d'APDS9960 à WSEN-PADS, et LIS2MDL ses exemples BasicReader, DoorSensor, FieldMap, LowPowerOneShot, MagnetCompass, MagneticCalibration et TiltCompensatedHeading](/img/software/arduino/bibliotheques-03-exemples.webp)
Les pages [Explorer la carte](../explorer/index.md) et [Écran](../explorer/ecran/index.md) donnent un programme minimal pour chaque fonction de la carte, avec sa classe par fonction puis avec le pilote du composant.

## Le bus I²C interne

C'est le point le plus important pour utiliser les capteurs de la STeaMi.

La carte possède **deux bus I²C** :

| Bus     | Objet Arduino                 | Broches                      | Usage                                                           |
| ------- | ----------------------------- | ---------------------------- | --------------------------------------------------------------- |
| externe | `Wire` (créé automatiquement) | `I2C_EXT_SDA`, `I2C_EXT_SCL` | connecteurs I²C externes et connecteur de bord                  |
| interne | `Steami.wire()` (dans STeaMi) | `I2C_INT_SDA`, `I2C_INT_SCL` | tous les capteurs, le D-PAD et la jauge de batterie de la carte |

L'objet `Wire` des exemples Arduino classiques ne voit **pas** les capteurs de la carte. Le bus interne est fourni par la bibliothèque STeaMi : `Steami.wire()`, déclaré dans `<SteamiBoard.h>`. Chaque programme qui utilise un capteur interne commence donc ainsi :

```cpp file=.external/arduino-steami-sample/examples/installation/bus-interne/bus-interne.ino

```

<EssayerExemple id="installation/bus-interne" source="sample" />

`Steami.wire()` crée et démarre le bus à son premier appel : le pilote peut donc être une variable globale, et `setup()` n'a pas de bus à démarrer. Le même `Steami.wire()` se passe à chaque pilote. Si la compilation s'arrête sur un en-tête introuvable, par exemple `SteamiBoard.h: No such file or directory`, ou sur une fonction inconnue, la bibliothèque STeaMi installée est trop ancienne : la mettre à jour (voir [Installer la bibliothèque STeaMi](#installer-la-bibliothèque-steami)).

La même règle vaut pour les bibliothèques tierces : elles reçoivent elles aussi `Steami.wire()` à la place de `Wire` (`&Steami.wire()` pour celles qui attendent un pointeur).

Un programme ne doit pas créer son propre objet `TwoWire` sur le bus interne : deux objets `TwoWire` sur ce bus ne fonctionnent pas ensemble, seul le dernier démarré répond, et les échanges de l'autre échouent sans message d'erreur. Les anciens programmes créaient leur propre objet, `TwoWire internalI2C(I2C_INT_SDA, I2C_INT_SCL);` : le remplacer par `Steami.wire()` (voir [Reconnaître la carte](/docs/software/arduino/explorer/avance/carte/drivers)).

## Étapes suivantes

- [Reconnaître la carte](../explorer/avance/carte/index.md) : savoir sur quelle release tourne le programme et partager les pilotes.
- [Explorer la carte](../explorer/index.md) : un programme minimal pour chaque fonction, avec sa classe puis avec le pilote du composant.
- [Écran](../explorer/ecran/index.md) : dessiner sur l'écran rond, avec `SteamiDisplay`, `SteamiScreen` et ses widgets, ou avec le pilote de l'écran.
- [Conventions de l'API](../reference/conventions.md) : ce que les pilotes ont en commun.

## Voir aussi

- La même page [en MicroPython](../../micropython/demarrer/installation.md) et [en blocs](../../blocs/demarrer/installation.md).
- [Dépannage](../../preparer/depannage.md) : les problèmes courants de branchement, de connexion et de mise à jour, classés par symptôme
