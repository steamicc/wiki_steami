---
title: Broches et bus
sidebar_position: 9
description: 'Choisir la liaison qui convient pour brancher un module sur la carte.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Broches du connecteur edge',
texte: 'Sortie numérique, entrée numérique, entrée analogique et sortie PWM sur le connecteur edge.',
image: '/img/software/io/broches-v1c.webp',
alt: 'Le connecteur edge de la carte STeaMi V1c : les cinq grandes pastilles percées et les contacts fins dorés, avec leurs noms imprimés au-dessus',
lien: '/docs/software/arduino/explorer/broches/connecteur',
},
{
titre: 'Bus I2C',
texte: 'Le bus interne des capteurs, le bus externe et les connecteurs STEMMA QT et Qwiic.',
image: '/img/diagrams/bus-i2c-v1c.svg',
alt: "Schéma du bus I2C interne de la V1c : le microcontrôleur, les capteurs, l'expandeur et le pont DAPLink, avec leurs adresses",
lien: '/docs/software/arduino/explorer/broches/i2c',
ancres: ['bus-i2c', 'bus-interne-i2c1', 'bus-externe-i2c3--stemma-qt-et-qwiic'],
},
{
titre: 'Bus SPI',
texte: "Le bus SPI interne de l'écran et le bus SPI externe des broches P13 à P16.",
image: '/img/diagrams/ecran-spi-v1c.svg',
alt: "Schéma du bus SPI1 de la V1c entre le microcontrôleur et l'écran GC9A01, avec les signaux SCK, MOSI et CS",
lien: '/docs/software/arduino/explorer/broches/spi',
ancres: ['bus-spi', 'bus-interne-spi1--lécran', 'bus-externe-spi2--p13-à-p16'],
},
{
titre: 'Liaisons série (UART)',
texte: 'Le connecteur Jacdac (USART1) et la console série (LPUART1).',
image: '/img/software/communication/jacdac-v1c.webp',
alt: "Le connecteur Jacdac de la carte STeaMi V1c : trois pistes dorées sur le bord gauche de la carte, à côté de l'écran",
lien: '/docs/software/arduino/explorer/broches/uart',
ancres: ['liaisons-série-uart', 'connecteur-jacdac-usart1', 'console-série-lpuart1'],
},
];

<!-- cspell:ignore STEMMA Qwiic LPUART USART Jacdac jacdac Uart steamiradio qwiic lécran usart lpuart -->

# Broches et bus

Cette page présente ce qui se branche sur la carte STeaMi en Arduino : les broches du connecteur edge, les bus I2C et SPI, et les liaisons série (UART). Le Bluetooth a sa propre page, [Radio et Bluetooth](/docs/software/arduino/explorer/radio). Le STM32WB55 est le même sur les trois releases : les noms de bus et de broches de cette page valent pour la V1a, la V1b et la V1c. Seuls changent les composants du bus I2C interne et le type des connecteurs STEMMA/Qwiic, présentés en onglets.

La bibliothèque STeaMi ([arduino-steami-lib](https://github.com/steamicc/arduino-steami-lib)) se charge des bus internes : les classes par fonction (`SteamiTemperature`, `SteamiDistance`…) et l'écran (`SteamiScreen`, `SteamiDisplay`) ouvrent eux-mêmes le bus I2C interne et le bus SPI de l'écran. Les liaisons externes (Bluetooth, I2C des connecteurs STEMMA/Qwiic, SPI et UART) s'utilisent avec les objets standard d'Arduino : `BLE` de la bibliothèque STM32duinoBLE, `Wire`, `SPI` et la classe `Uart` du cœur STM32.

Les croquis de cette page sont complets : les copier dans l'Arduino IDE ou dans un Codespace, téléverser, puis ouvrir le moniteur série à 115200 bauds. Avant de commencer, installer la bibliothèque STeaMi : voir [Avant de commencer](/docs/software/arduino/reference/capteurs#avant-de-commencer) sur la page Les capteurs : classes et composants.

## Les liaisons de la carte

La variante de la carte dans le cœur STM32 (`variant_STEAM32_WB55RG.h`) place les objets globaux d'Arduino sur les liaisons externes : `Wire` est le bus I2C externe et `SPI` le bus SPI externe. Le bus I2C interne a son propre objet, `Steami.wire()`, fourni par la bibliothèque STeaMi.

| Liaison       | Périphérique du STM32WB55 | Usage                                                 | Broches                        | En Arduino                                     |
| ------------- | ------------------------- | ----------------------------------------------------- | ------------------------------ | ---------------------------------------------- |
| Bluetooth LE  | Radio du second cœur      | Échanges avec un téléphone ou une autre carte         | (aucune)                       | `SteamiRadio`, ou `BLE` (STM32duinoBLE)        |
| I2C interne   | I2C1                      | Capteurs, expandeur, jauge de batterie, pont DAPLink  | SCL PB8, SDA PB9               | `Steami.wire()` (`<SteamiBoard.h>`)            |
| I2C externe   | I2C3                      | Connecteurs STEMMA/Qwiic J3 et J4, broches P19 et P20 | SCL PC0, SDA PC1               | `Wire`                                         |
| SPI interne   | SPI1                      | Écran (réservé)                                       | SCK PA1, MOSI PB5              | `SteamiScreen`, `SteamiDisplay`                |
| SPI externe   | SPI2                      | Connecteur edge, broches P13 à P15 (P16 pour CS)      | SCK PB13, MISO PB14, MOSI PB15 | `SPI`                                          |
| UART Jacdac   | USART1                    | Connecteur Jacdac                                     | TX PB6, RX PB7                 | `Uart jacdac(JACDAC_DATA_RX, JACDAC_DATA_TX);` |
| Console série | LPUART1                   | Moniteur série, `Serial.print()`                      | TX PB11, RX PB10               | `Serial`                                       |

La variante donne aussi un nom à chaque broche de ces bus, à passer à `pinMode()`, `digitalWrite()` ou à un constructeur : `I2C_INT_SCL`, `I2C_INT_SDA`, `I2C_EXT_SCL`, `I2C_EXT_SDA`, `SPI_EXT_SCK`, `SPI_EXT_MISO`, `SPI_EXT_MOSI`, `JACDAC_DATA_TX`, `JACDAC_DATA_RX`, ainsi que `P0` à `P16` pour les broches du [connecteur edge](/docs/hardware/main-components/connectors/edge-connector).

Sur le connecteur edge, la broche P19 porte SCL (PC0) et P20 porte SDA (PC1), comme sur le micro:bit : ce sont les broches du bus `Wire`.

## Les pages

<AccueilCartes cartes={cartes} />

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/explorer/broches) et [en blocs](/docs/software/blocs/explorer/broches).
- [Animer un servomoteur](/docs/software/arduino/apprendre/montages/servomoteur) : brancher un servomoteur et le faire tourner, pas à pas.
- [Radio et Bluetooth en blocs](/docs/software/blocs/explorer/radio) : les blocs Radio, qui s'entendent avec `SteamiRadio`
- [Pile radio Bluetooth](/docs/software/preparer/pile-radio) : installer et vérifier la pile du second cœur
- [Exemples BLE](/docs/software/arduino/reference/exemples/ble) : les exemples Bluetooth de la bibliothèque STeaMi
- [STEMMA/Qwiic](/docs/hardware/main-components/connectors/stemma-qwiic), [Jacdac](/docs/hardware/main-components/connectors/jacdac) et [connecteur edge](/docs/hardware/main-components/connectors/edge-connector) : brochage complet
- [Capteurs et bus internes](/docs/hardware/pin-mapping/internal-bus) : composants du bus I2C1 et de l'écran
- [Le bus I²C interne](/docs/software/arduino/explorer/broches/i2c#le-bus-ic-interne) : passer `Steami.wire()` aux pilotes et aux bibliothèques tierces
- Documentation Arduino : [`Wire`](https://docs.arduino.cc/language-reference/en/functions/communication/wire/), [`SPI`](https://docs.arduino.cc/language-reference/en/functions/communication/SPI/), [`Serial`](https://docs.arduino.cc/language-reference/en/functions/communication/serial/) ; bibliothèque [STM32duinoBLE](https://github.com/stm32duino/STM32duinoBLE)
