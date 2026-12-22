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
lien: '/docs/software/micropython/explorer/broches/connecteur',
},
{
titre: 'Bus I2C',
texte: 'Le bus interne des capteurs, le bus externe et les connecteurs STEMMA QT et Qwiic.',
image: '/img/diagrams/bus-i2c-v1c.svg',
alt: "Schéma du bus I2C interne de la V1c : le microcontrôleur, les capteurs, l'expandeur et le pont DAPLink, avec leurs adresses",
lien: '/docs/software/micropython/explorer/broches/i2c',
ancres: ['bus-i2c', 'bus-interne-i2c1', 'bus-externe-i2c3--stemma-qt-et-qwiic'],
},
{
titre: 'Bus SPI',
texte: "Le bus SPI interne de l'écran et le bus SPI externe des broches P13 à P16.",
image: '/img/diagrams/ecran-spi-v1c.svg',
alt: "Schéma du bus SPI1 de la V1c entre le microcontrôleur et l'écran GC9A01, avec les signaux SCK, MOSI et CS",
lien: '/docs/software/micropython/explorer/broches/spi',
ancres: ['bus-spi', 'bus-interne-spi1--lécran', 'bus-externe-spi2--p13-à-p16'],
},
{
titre: 'Liaisons série (UART)',
texte: 'Le connecteur Jacdac (USART1) et la console série (LPUART1).',
image: '/img/software/communication/jacdac-v1c.webp',
alt: "Le connecteur Jacdac de la carte STeaMi V1c : trois pistes dorées sur le bord gauche de la carte, à côté de l'écran",
lien: '/docs/software/micropython/explorer/broches/uart',
ancres: ['liaisons-série-uart', 'connecteur-jacdac-usart1', 'console-série-lpuart1'],
},
{
titre: 'Jacdac',
texte: 'Les modules Jacdac de KittenBot : capteur de lumière, anneau de LED, boutons, curseur et capteur d\'aimant.',
image: '/img/software/communication/jacdac-v1c.webp',
alt: "Le connecteur Jacdac de la carte STeaMi V1c : trois pistes dorées sur le bord gauche de la carte, à côté de l'écran",
lien: '/docs/software/micropython/parcours/jacdac',
ancres: ['installer', 'lister-les-modules', 'module-absent', 'alimentation'],
},
];

<!-- cspell:ignore aioble Qwiic STEMMA LPUART USART I2CINT I2CEXT SPIINT SPIEXT Jacdac jacdac KittenBot qwiic lécran usart lpuart -->

# Broches et bus

Cette page présente ce qui se branche sur la carte STeaMi en MicroPython : les broches du connecteur edge, les bus I2C et SPI, et les liaisons série (UART). Le Bluetooth a sa propre page, [Radio et Bluetooth](/docs/software/micropython/explorer/radio). Le STM32WB55 est le même sur les trois releases : les noms de bus et de broches de cette page valent pour la V1a, la V1b et la V1c. Seuls changent les composants du bus I2C interne et le type des connecteurs STEMMA/Qwiic, présentés en onglets.

La couche `steami` de la bibliothèque [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami) se charge des bus internes : les classes par fonction (`Temperature`, `Distance`…) et `steami.Screen` ouvrent elles-mêmes le bus I2C interne et le bus SPI de l'écran. Les liaisons externes (Bluetooth, I2C des connecteurs STEMMA/Qwiic, SPI et UART) n'ont pas de classe `steami` : elles s'utilisent avec les modules standard de MicroPython, `bluetooth`, `aioble` et `machine`.

## Les liaisons de la carte

Le firmware MicroPython de la STeaMi (le fork [micropython-steami](https://github.com/steamicc/micropython-steami/tree/stm32-steami-rev1d-final/ports/stm32/boards/STEAM32_WB55RG), branche `stm32-steami-rev1d-final`) nomme chaque bus dans [`mpconfigboard.h`](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/ports/stm32/boards/STEAM32_WB55RG/mpconfigboard.h). Un bus s'ouvre par son numéro ou par ce nom : `I2C(3)` et `I2C("I2CEXT")` désignent le même bus.

| Liaison       | Périphérique du STM32WB55 | Usage                                                 | Broches                        | En MicroPython                              |
| ------------- | ------------------------- | ----------------------------------------------------- | ------------------------------ | ------------------------------------------- |
| Bluetooth LE  | Radio du second cœur      | Échanges avec un téléphone ou une autre carte         | (aucune)                       | `steami.Radio`, `bluetooth`, `aioble`       |
| I2C interne   | I2C1                      | Capteurs, expandeur, jauge de batterie, pont DAPLink  | SCL PB8, SDA PB9               | `I2C(1)` ou `I2C("I2CINT")`                 |
| I2C externe   | I2C3                      | Connecteurs STEMMA/Qwiic J3 et J4, broches P19 et P20 | SCL PC0, SDA PC1               | `I2C(3)` ou `I2C("I2CEXT")`                 |
| SPI interne   | SPI1                      | Écran (réservé)                                       | SCK PA1, MOSI PB5              | `SPI(1)` ou `SPI("SPIINT")`                 |
| SPI externe   | SPI2                      | Connecteur edge, broches P13 à P15 (P16 pour CS)      | SCK PB13, MISO PB14, MOSI PB15 | `SPI(2)` ou `SPI("SPIEXT")`                 |
| UART Jacdac   | USART1                    | Connecteur Jacdac                                     | TX PB6, RX PB7                 | `UART(1)` ou `UART("UART2")`                |
| Console série | LPUART1                   | REPL, `print()`, Thonny, `mpremote` (ne pas utiliser) | TX PB11, RX PB10               | `UART(2)`, `UART("UART1")` ou `UART("LP1")` |

:::warning Les noms des UART

Les noms des UART suivent les nets du schéma, pas les périphériques : `UART("UART2")` est l'USART1 du connecteur Jacdac, et `UART("UART1")` le LPUART1 de la console. Le numéro suit l'ordre des périphériques du STM32WB55, qui n'a qu'un USART : `UART(1)` est l'USART1 et `UART(2)` le LPUART1. Pour le connecteur Jacdac, écrire `UART(1)`.

:::

Le [fichier des broches](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/ports/stm32/boards/STEAM32_WB55RG/pins.csv) du firmware donne aussi un nom à chaque broche de ces bus, à passer à `Pin()` : `I2C_EXT_SCL`, `I2C_EXT_SDA`, `SPI_EXT_SCK`, `SPI_EXT_MISO`, `SPI_EXT_MOSI`, `JACDAC_DATA_TX`, `JACDAC_DATA_RX`, ainsi que `P0` à `P16` pour les broches du [connecteur edge](/docs/hardware/main-components/connectors/edge-connector).

Sur le connecteur edge, la broche P19 porte SCL (PC0) et P20 porte SDA (PC1), comme sur le micro:bit : `Pin("P19")` et `Pin("P20")` désignent ces contacts, et le bus est `I2C(3)` ou `I2C("I2CEXT")`.

## Les pages

<AccueilCartes cartes={cartes} />

## Voir aussi

- La même page [en Arduino](/docs/software/arduino/explorer/broches) et [en blocs](/docs/software/blocs/explorer/broches).
- [Animer un servomoteur](/docs/software/micropython/apprendre/montages/servomoteur) : brancher un servomoteur et le faire tourner, pas à pas.
- [Pile radio Bluetooth](/docs/software/preparer/pile-radio) : installer et vérifier la pile du second cœur
- [Exemples BLE](/docs/software/micropython/reference/exemples/ble) : les exemples Bluetooth de la bibliothèque
- [STEMMA/Qwiic](/docs/hardware/main-components/connectors/stemma-qwiic), [Jacdac](/docs/hardware/main-components/connectors/jacdac) et [connecteur edge](/docs/hardware/main-components/connectors/edge-connector) : brochage complet
- [Capteurs et bus internes](/docs/hardware/pin-mapping/internal-bus) : composants du bus I2C1 et de l'écran
- [Premier essai pas à pas](/docs/software/micropython/demarrer/premier-essai) : lancer les programmes de cette page depuis le navigateur
- Documentation MicroPython : [`machine.I2C`](https://docs.micropython.org/en/latest/library/machine.I2C.html), [`machine.SPI`](https://docs.micropython.org/en/latest/library/machine.SPI.html), [`machine.UART`](https://docs.micropython.org/en/latest/library/machine.UART.html), [`bluetooth`](https://docs.micropython.org/en/latest/library/bluetooth.html)
