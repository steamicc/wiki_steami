---
title: Bus I2C
sidebar_position: 2
description: 'Les bus I2C interne et externe de la carte STeaMi en MicroPython : composants de la carte, connecteurs STEMMA QT et Qwiic.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

export const cartes = [
{
titre: 'Chercher les composants des deux bus',
texte: "L'adresse de tout ce qui répond, sur la carte et sur les connecteurs.",
image: '/img/diagrams/bus-i2c-v1c.svg',
alt: 'Schéma du bus I2C interne de la V1c',
lien: '/docs/software/micropython/explorer/broches/i2c/scan',
},
];

<!-- cspell:ignore readfrom Qwiic STEMMA I2CINT SparkFun Adafruit -->

La carte a deux bus I2C : le bus interne I2C1, qui relie les composants de la carte, et le bus externe I2C3, pour les modules branchés sur la carte. Le STM32WB55 en est le maître. Le firmware n'a pas de pilote I2C matériel pour le STM32WB55 : il pilote ces bus en logiciel, avec `freq=400000` par défaut ([`machine_i2c.c`](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/ports/stm32/machine_i2c.c), voir aussi [les trames du pont DAPLink](/docs/software/reference/daplink/protocole-i2c#trames)). Les adresses sont au format 7 bits, celui de `scan()` et `readfrom_mem()`.

<AccueilCartes cartes={cartes} />

## Bus interne (I2C1)

Les capteurs, l'expandeur des boutons, la jauge de batterie et le pont du DAPLink partagent l'I2C1. Les classes de la couche `steami` l'ouvrent elles-mêmes, et `Steami.i2c()` renvoie ce même bus : un programme qui crée aussi un pilote doit lui passer `Steami.i2c()`, plutôt qu'un second `I2C("I2CINT")`. Pour voir ce qui passe sur ce bus pendant une ligne du programme, ouvrir l'[analyseur logique](../../../outils/steami-python/analyseur/index.md) de STeaMi Python.

Ce programme affiche la release de la carte, puis les adresses qui répondent sur le bus interne :

```python file=.external/micropython-steami-sample/examples/communication/i2c-interne/main.py

```

**Dossier** : <LienSample id="communication/i2c-interne" />.

`Steami.release_name()` détecte la release en interrogeant les capteurs (ou en lisant la zone de configuration du DAPLink), et affiche d'abord une ligne `[STeaMi] Board …` qui dit comment elle a été trouvée. Les adresses attendues dépendent de la release :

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

La page [Capteurs et bus internes](/docs/hardware/pin-mapping/internal-bus#adresses-i2c) détaille ces composants. Ne rien écrire à l'adresse 0x3b sans passer par les pilotes `daplink_bridge`, `daplink_flash` ou `steami_config` : le pont DAPLink garde la zone de configuration de la carte et les fichiers du lecteur **STEAMI**.

## Bus externe (I2C3) : STEMMA QT et Qwiic

L'I2C3 sort sur les deux connecteurs STEMMA/Qwiic J3 et J4, câblés en parallèle, et sur les broches P19 (SCL) et P20 (SDA) du connecteur edge. Le type des connecteurs dépend de la release :

<ReleaseTabs>
<Release releases="v1a v1b">

Connecteurs JST PH 4 broches au pas de 2 mm : un module STEMMA QT ou Qwiic demande un câble adaptateur JST PH vers JST SH.

</Release>
<Release releases="v1c">

Connecteurs JST SH 4 broches au pas de 1 mm : un câble STEMMA QT ou Qwiic s'y branche directement.

</Release>
</ReleaseTabs>

La carte n'a pas de résistance de tirage (pull-up) sur l'I2C3, et le firmware n'active pas celles du STM32WB55 : ce sont les modules STEMMA QT et Qwiic qui tirent SDA et SCL au 3V3. Un composant nu, branché sur P19 et P20, demande deux résistances de 4,7 kΩ vers le 3V3. Le brochage des connecteurs est sur la page [STEMMA/Qwiic](/docs/hardware/main-components/connectors/stemma-qwiic).

Ce programme cherche les modules branchés sur l'I2C3 :

```python file=.external/micropython-steami-sample/examples/communication/i2c-externe/main.py

```

**Dossier** : <LienSample id="communication/i2c-externe" />.

Brancher le module avant de lancer le programme. Sans module, les lignes ne sont tirées nulle part et le résultat n'a pas de sens : une liste vide, ou des adresses qui n'existent pas.

Les pilotes de la bibliothèque prennent le bus en premier paramètre ([conventions](/docs/software/micropython/reference/conventions#initialisation)) : ils marchent aussi sur l'I2C3. Par exemple, un module BME280 STEMMA QT ou Qwiic (Adafruit, SparkFun…), à l'adresse 0x77, se lit avec le pilote `bme280` du firmware :

```python file=.external/micropython-steami-sample/examples/communication/bme280-externe/main.py

```

**Dossier** : <LienSample id="communication/bme280-externe" />.
