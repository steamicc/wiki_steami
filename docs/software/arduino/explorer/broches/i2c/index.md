---
title: Bus I2C
sidebar_position: 2
description: 'Les bus I2C interne et externe de la carte STeaMi en Arduino : composants de la carte, connecteurs STEMMA QT et Qwiic.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import EssayerExemple from '@site/src/components/EssayerExemple';

![Un chef de gare appelle trois personnages posés sur les deux mêmes rails ; un seul lève la main](/img/software/explorer/broches-i2c-banniere.webp)

export const cartes = [
{
titre: 'Chercher les composants des deux bus',
texte: "L'adresse de tout ce qui répond, sur la carte et sur les connecteurs.",
image: '/img/diagrams/bus-i2c-v1c.svg',
alt: 'Schéma du bus I2C interne de la V1c',
lien: '/docs/software/arduino/explorer/broches/i2c/scan',
},
];

<!-- cspell:ignore STEMMA Qwiic SparkFun Adafruit -->

Les croquis sont complets, avec l'installation de la bibliothèque STeaMi : voir [Broches et bus](/docs/software/arduino/explorer/broches).

La carte a deux bus I2C : le bus interne I2C1, qui relie les composants de la carte, et le bus externe I2C3, pour les modules branchés sur la carte. Le STM32WB55 en est le maître. Le cœur STM32 pilote ces bus avec les périphériques I2C du STM32WB55, à 100 kHz par défaut. Les adresses sont au format 7 bits, celui de `beginTransmission()` et des constructeurs des drivers.

Pour savoir si un composant répond à une adresse, un croquis lui envoie un message vide : `beginTransmission(adresse)`, puis `endTransmission()`, qui renvoie `0` quand le composant a répondu. Les croquis de recherche de cette page passent ainsi en revue les adresses 0x08 à 0x77.

<AccueilCartes cartes={cartes} />

## Bus interne (I2C1)

Les capteurs, l'expandeur des boutons, la jauge de batterie et le pont du DAPLink partagent l'I2C1. Les classes de la bibliothèque STeaMi l'ouvrent elles-mêmes, et `Steami.wire()` renvoie ce même bus : un croquis qui crée aussi un driver doit lui passer `Steami.wire()`.

### Passer le bus à un pilote {#le-bus-ic-interne}

L'objet `Wire` des exemples Arduino classiques ne voit **pas** les capteurs de la carte : il correspond au bus externe.

| Bus     | Objet Arduino                 | Broches                      | Usage                                                           |
| ------- | ----------------------------- | ---------------------------- | --------------------------------------------------------------- |
| interne | `Steami.wire()` (dans STeaMi) | `I2C_INT_SDA`, `I2C_INT_SCL` | tous les capteurs, le D-PAD et la jauge de batterie de la carte |
| externe | `Wire` (créé automatiquement) | `I2C_EXT_SDA`, `I2C_EXT_SCL` | connecteurs I²C externes et connecteur de bord                  |

`Steami.wire()` est déclaré dans `<SteamiBoard.h>`. Un programme qui utilise un capteur interne commence donc ainsi :

```cpp file=.external/arduino-steami-sample/examples/installation/bus-interne/bus-interne.ino

```

<EssayerExemple id="installation/bus-interne" source="sample" />

Si le capteur répond, ce croquis n'écrit rien ; sinon, le moniteur série affiche `ISM330DL non détecté`.

`Steami.wire()` crée et démarre le bus à son premier appel : le pilote peut donc être une variable globale, et `setup()` n'a pas de bus à démarrer. Le même `Steami.wire()` se passe à chaque pilote. Les bibliothèques tierces le reçoivent aussi à la place de `Wire` (`&Steami.wire()` pour celles qui attendent un pointeur).

Un programme ne doit pas créer son propre objet `TwoWire` sur le bus interne : deux objets `TwoWire` sur ce bus ne fonctionnent pas ensemble, seul le dernier démarré répond, et les échanges de l'autre échouent sans message d'erreur. Les anciens programmes créaient leur propre objet, `TwoWire internalI2C(I2C_INT_SDA, I2C_INT_SCL);` : le remplacer par `Steami.wire()` (voir [Utiliser ses propres drivers](/docs/software/arduino/explorer/avance/carte/pilotes)).

Si la compilation s'arrête sur un en-tête introuvable, par exemple `SteamiBoard.h: No such file or directory`, ou sur une fonction inconnue, la bibliothèque STeaMi installée est trop ancienne : la mettre à jour (voir [Installer la bibliothèque STeaMi](/docs/software/arduino/demarrer/installation#installer-la-bibliothèque-steami)).

### Chercher les composants du bus interne

Ce croquis affiche la release de la carte, puis les adresses qui répondent sur le bus interne :

```cpp file=.external/arduino-steami-sample/examples/communication/i2c-interne/i2c-interne.ino

```

<EssayerExemple id="communication/i2c-interne" source="sample" />

`Steami.releaseName()` détecte la release en interrogeant les capteurs (ou en lisant la zone de configuration du DAPLink), et affiche d'abord une ligne `[STeaMi] Board …` qui dit comment elle a été trouvée (voir [Reconnaître la carte](/docs/software/arduino/explorer/avance/carte#comment-la-carte-est-reconnue)). Sur une V1c, le moniteur affiche toutes les 5 secondes `Carte : V1c`, puis `Adresses : 0x1e 0x20 0x29 0x3b 0x55 0x6b 0x76` (0x55 seulement avec la batterie branchée). Les adresses attendues dépendent de la release :

<ReleaseTabs>
<Release releases="v1a v1b">

| Adresse | Composant                             |
| ------- | ------------------------------------- |
| 0x1e    | LIS2MDL, magnétomètre                 |
| 0x20    | MCP23009E, expandeur (D-PAD)          |
| 0x29    | VL53L1X, distance                     |
| 0x39    | APDS-9960, lumière, couleur et gestes |
| 0x3b    | Pont DAPLink (STM32F103)              |
| 0x55    | BQ27441, jauge (batterie branchée)    |
| 0x5d    | WSEN-PADS, pression                   |
| 0x5f    | WSEN-HIDS, humidité et température    |
| 0x6b    | ISM330DL, accéléromètre et gyroscope  |

Sur la V1a, le pont DAPLink (0x3b) peut ne pas répondre : le bus arrive sur d'autres broches du STM32F103 que celles du firmware DAPLink (voir [Liaisons avec le STM32F103](/docs/hardware/main-components/stm32wb55#liaisons-avec-le-stm32f103)).

</Release>
<Release releases="v1c">

| Adresse | Composant                                 |
| ------- | ----------------------------------------- |
| 0x1e    | LIS2MDL, magnétomètre                     |
| 0x20    | MCP23009E, expandeur (D-PAD)              |
| 0x29    | VL53L1X, distance                         |
| 0x3b    | Pont DAPLink (STM32F103)                  |
| 0x55    | BQ27441, jauge (batterie branchée)        |
| 0x6b    | ISM330DL, accéléromètre et gyroscope      |
| 0x76    | BME280, pression, humidité et température |

</Release>
</ReleaseTabs>

La page [Capteurs et bus internes](/docs/hardware/pin-mapping/internal-bus#adresses-i2c) détaille ces composants. Ne rien écrire à l'adresse 0x3b sans passer par les drivers `SteamiDaplinkBridge`, `SteamiDaplinkFlash` ou `SteamiConfig` : le pont DAPLink garde la zone de configuration de la carte et le fichier du disque USB **STeaMi**.

### Essayer le bus interne

1. Câble USB et batterie branchés, téléverser le croquis et ouvrir le moniteur série : `Carte : V1c` et la liste des adresses s'écrivent toutes les 5 secondes, dont `0x55`, la jauge de batterie.
2. Comparer la liste au tableau de la release : chaque adresse est un composant de la carte.
3. Débrancher le câble, retirer la batterie, puis rebrancher le câble : `0x55` n'est plus dans la liste. La jauge est alimentée par la batterie.

## Bus externe (I2C3) : STEMMA QT et Qwiic

L'I2C3 sort sur les deux connecteurs STEMMA/Qwiic J3 et J4, câblés en parallèle, et sur les broches P19 (SCL) et P20 (SDA) du connecteur edge. En Arduino, c'est l'objet `Wire`. Le type des connecteurs dépend de la release :

<ReleaseTabs>
<Release releases="v1a v1b">

Connecteurs JST PH 4 broches au pas de 2 mm : un module STEMMA QT ou Qwiic demande un câble adaptateur JST PH vers JST SH.

</Release>
<Release releases="v1c">

Connecteurs JST SH 4 broches au pas de 1 mm : un câble STEMMA QT ou Qwiic s'y branche directement.

</Release>
</ReleaseTabs>

La carte n'a pas de résistance de tirage (pull-up) sur l'I2C3, et le cœur STM32 n'active pas celles du STM32WB55 : ce sont les modules STEMMA QT et Qwiic qui tirent SDA et SCL au 3V3. Un composant nu, branché sur P19 et P20, demande deux résistances de 4,7 kΩ vers le 3V3. Le brochage des connecteurs est sur la page [STEMMA/Qwiic](/docs/hardware/main-components/connectors/stemma-qwiic).

Ce croquis cherche les modules branchés sur l'I2C3 :

```cpp file=.external/arduino-steami-sample/examples/communication/i2c-externe/i2c-externe.ino

```

<EssayerExemple id="communication/i2c-externe" source="sample" />

Brancher le module avant de lancer le croquis. Sans module, les lignes ne sont tirées nulle part : sur une V1c, le moniteur affiche alors `Modules :` sans aucune adresse, toutes les 2 secondes, et chaque passage en revue dure une dizaine de millisecondes au plus. Avec un module STEMMA QT ou Qwiic branché, son adresse doit apparaître (à confirmer).

Les drivers de la bibliothèque prennent le bus en premier paramètre ([conventions](/docs/software/arduino/reference/conventions#construction-et-initialisation)) : ils marchent aussi sur l'I2C3, avec `Wire` à la place de `Steami.wire()`. Par exemple, un module BME280 STEMMA QT ou Qwiic (Adafruit, SparkFun…), à l'adresse 0x77, se lit avec le driver `SteamiBME280` de la bibliothèque STeaMi :

```cpp file=.external/arduino-steami-sample/examples/communication/bme280-externe/bme280-externe.ino

```

<EssayerExemple id="communication/bme280-externe" source="sample" />

Contrairement à `Steami.wire()`, `Wire` ne démarre pas tout seul : le croquis appelle `Wire.begin()` avant le `begin()` du driver. Sans module, sur une V1c, le croquis écrit `BME280 externe non détecté à l'adresse 0x77` au démarrage, puis `nan °C  nan hPa  nan %` chaque seconde. Lecture avec un module branché : à confirmer.

### Essayer le bus externe

Matériel : un module BME280 STEMMA QT ou Qwiic, et son câble ([où les acheter](/docs/hardware/ou-se-procurer#qwiic)).

[![Brancher un module BME280 au connecteur J3 avec un câble Qwiic, carte débranchée ; trouver son adresse, 0x77 ; lire la température, la pression et l'humidité chaque seconde](/img/diagrams/i2c-module-externe.svg)](pathname:///img/diagrams/i2c-module-externe.svg)

1. Débrancher la carte (câble USB, et batterie si elle est branchée). Relier le module au connecteur J3 ou J4, au dos de la carte, puis rebrancher.
2. Téléverser le croquis de recherche et ouvrir le moniteur série : l'adresse du module s'écrit toutes les 2 secondes, par exemple `Modules : 0x77`.
3. Téléverser le croquis du BME280 : une ligne s'écrit chaque seconde, par exemple `21.4 °C  1013.2 hPa  45 %`. Si la recherche a trouvé `0x76`, remplacer d'abord `0x77` par `0x76` dans une copie du croquis.
4. Souffler de près sur le module : l'humidité monte. C'est bien lui qui mesure, pas le capteur de la carte.
5. Débrancher la carte, retirer le module, puis rebrancher : le moniteur série n'affiche plus que `nan` à la place des mesures.
