---
sidebar_position: 9
title: 'Points de test'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import PointsDeTest from '@site/src/components/PointsDeTest';

# Points de test

Liste complète des points de test disponibles sur le PCB de la carte STeaMi, organisés par zone fonctionnelle.

La plupart des points de test sont communs aux trois releases. D'après les schémas A1, B1 et C, les différences sont les suivantes (voir [Révisions](../revisions.md)) :

- TP56, TP75 et TP76 n'existent pas sur la V1a ; ils apparaissent avec la V1b.
- TP5 (+14V5) et TP30 à TP32 (interruptions des capteurs d'environnement) n'existent plus sur la V1c, qui n'a ni élévateur LMR62421 ni capteurs WSEN-PADS, WSEN-HIDS et APDS-9960.

## Vue interactive

La photo d'une face de la carte, avec tous ses points de test. Survoler, toucher ou sélectionner un point au clavier affiche sa fiche (signal, description, section). Les puces filtrent par section ; la recherche trouve un numéro (TP50) ou un signal (3V3, NRST). Les images de chaque section, plus bas, montrent les mêmes points en gros plan.

<ReleaseTabs>
<Release releases="v1c">

<PointsDeTest version="v1c" />

</Release>
<Release releases="v1b">

<PointsDeTest version="v1b" />

</Release>
</ReleaseTabs>

## Alimentation

<ReleaseTabs>
<Release releases="v1c">

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/tp-alimentation-v1c-recto.webp" alt="Gros plan de la face avant de la STeaMi V1c : les points de test TP53 et TP4 (sous l'écran), entourés et nommés. À côté, la face avant entière avec le cadre du gros plan." loading="lazy" width="912" height="450" style={{width: '100%', maxWidth: '912px', height: 'auto'}} />
<figcaption>Face avant : TP53 et TP4 (sous l'écran).</figcaption>
</figure>

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/tp-alimentation-v1c-verso.webp" alt="Gros plan de la face arrière de la STeaMi V1c : les points de test TP50, TP54, TP51, TP49, TP1, TP52, TP2, TP3, TP55 et TP46, entourés et nommés. À côté, la face arrière entière avec le cadre du gros plan." loading="lazy" width="910" height="450" style={{width: '100%', maxWidth: '910px', height: 'auto'}} />
<figcaption>Face arrière : TP50, TP54, TP51, TP49, TP1, TP52, TP2, TP3, TP55 et TP46.</figcaption>
</figure>

</Release>
<Release releases="v1b">

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/tp-alimentation-v1b-recto.webp" alt="Gros plan de la face avant de la STeaMi V1b : les points de test TP53, TP4 (sous l'écran) et TP5 (sous l'écran), entourés et nommés. À côté, la face avant entière avec le cadre du gros plan." loading="lazy" width="913" height="450" style={{width: '100%', maxWidth: '913px', height: 'auto'}} />
<figcaption>Face avant : TP53, TP4 (sous l'écran) et TP5 (sous l'écran).</figcaption>
</figure>

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/tp-alimentation-v1b-verso.webp" alt="Gros plan de la face arrière de la STeaMi V1b : les points de test TP50, TP54, TP51, TP49, TP1, TP52, TP2, TP3, TP55 et TP46, entourés et nommés. À côté, la face arrière entière avec le cadre du gros plan." loading="lazy" width="911" height="450" style={{width: '100%', maxWidth: '911px', height: 'auto'}} />
<figcaption>Face arrière : TP50, TP54, TP51, TP49, TP1, TP52, TP2, TP3, TP55 et TP46.</figcaption>
</figure>

</Release>
</ReleaseTabs>

| Test Point | Signal      | Description                                              |
| ---------- | ----------- | -------------------------------------------------------- |
| TP50       | +5V_USB     | 5V après protection ESD et ferrite bead                  |
| TP53       | VBUS        | Broche VBUS du connecteur USB J2                         |
| TP54       | VBUS        | Broche VBUS du connecteur USB J2                         |
| TP51       | VBAT_ON_OFF | Pin SYSOFF du BQ24075RGT                                 |
| TP49       | POWER       | Alimentation après le BQ24075RGT                         |
| TP1        | PACK_OUT    | Sortie batterie avant le BQ27441DRZR                     |
| TP52       | VDD         | Tension après le BQ27441DRZR                             |
| TP2        | +3V3@1200mA | 3.3V après régulateur TPS63000DRCT                       |
| TP3        | SYST        | Avant le régulateur TPS63000DRCT                         |
| TP4        | +3V3@1200mA | 3.3V après régulateur TPS63000DRCT                       |
| TP55       | +3V3@1200mA | 3.3V après régulateur TPS63000DRCT                       |
| TP5        | +14V5@100mA | 14.5V après régulateur LMR62421 (écran OLED, V1a et V1b) |
| TP46       | +3V3_STLINK | 3.3V après régulateur STLink                             |

## Microcontrôleur applicatif (STM32WB55RG)

<ReleaseTabs>
<Release releases="v1c">

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/tp-stm32wb55-v1c-verso.webp" alt="Gros plan de la face arrière de la STeaMi V1c : les points de test TP61, TP62, TP8 et TP9, entourés et nommés. À côté, la face arrière entière avec le cadre du gros plan." loading="lazy" width="910" height="450" style={{width: '100%', maxWidth: '910px', height: 'auto'}} />
<figcaption>Face arrière : TP61, TP62, TP8 et TP9.</figcaption>
</figure>

</Release>
<Release releases="v1b">

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/tp-stm32wb55-v1b-verso.webp" alt="Gros plan de la face arrière de la STeaMi V1b : les points de test TP61, TP62, TP8 et TP9, entourés et nommés. À côté, la face arrière entière avec le cadre du gros plan." loading="lazy" width="911" height="450" style={{width: '100%', maxWidth: '911px', height: 'auto'}} />
<figcaption>Face arrière : TP61, TP62, TP8 et TP9.</figcaption>
</figure>

</Release>
</ReleaseTabs>

| Test Point | Signal          | Description                |
| ---------- | --------------- | -------------------------- |
| TP61       | T_NRST          | Signal NRST du STM32WB55RG |
| TP62       | +3V3@1200mA     | VDD avant le STM32WB55RG   |
| TP8        | AT0@STM32WB55RG | Pin AT0                    |
| TP9        | AT1@STM32WB55RG | Pin AT1                    |

## Microphone

<ReleaseTabs>
<Release releases="v1c">

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/tp-microphone-v1c-verso.webp" alt="Gros plan de la face arrière de la STeaMi V1c : le point de test TP60, entouré et nommé. À côté, la face arrière entière avec le cadre du gros plan." loading="lazy" width="910" height="450" style={{width: '100%', maxWidth: '910px', height: 'auto'}} />
<figcaption>Face arrière : TP60.</figcaption>
</figure>

</Release>
<Release releases="v1b">

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/tp-microphone-v1b-verso.webp" alt="Gros plan de la face arrière de la STeaMi V1b : le point de test TP60, entouré et nommé. À côté, la face arrière entière avec le cadre du gros plan." loading="lazy" width="911" height="450" style={{width: '100%', maxWidth: '911px', height: 'auto'}} />
<figcaption>Face arrière : TP60.</figcaption>
</figure>

</Release>
</ReleaseTabs>

| Test Point | Signal      | Description                       |
| ---------- | ----------- | --------------------------------- |
| TP60       | +3V3@1200mA | VDD avant le microphone IMP34DT05 |

## Expandeur GPIO (MCP23009)

<ReleaseTabs>
<Release releases="v1c">

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/tp-expandeur-v1c-recto.webp" alt="Gros plan de la face avant de la STeaMi V1c : les points de test TP17, TP10, TP12 et TP11, entourés et nommés. À côté, la face avant entière avec le cadre du gros plan." loading="lazy" width="912" height="450" style={{width: '100%', maxWidth: '912px', height: 'auto'}} />
<figcaption>Face avant : TP17, TP10, TP12 et TP11.</figcaption>
</figure>

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/tp-expandeur-v1c-verso.webp" alt="Gros plan de la face arrière de la STeaMi V1c : les points de test TP18 et TP19, entourés et nommés. À côté, la face arrière entière avec le cadre du gros plan." loading="lazy" width="910" height="450" style={{width: '100%', maxWidth: '910px', height: 'auto'}} />
<figcaption>Face arrière : TP18 et TP19.</figcaption>
</figure>

</Release>
<Release releases="v1b">

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/tp-expandeur-v1b-recto.webp" alt="Gros plan de la face avant de la STeaMi V1b : les points de test TP17, TP10, TP12 et TP11, entourés et nommés. À côté, la face avant entière avec le cadre du gros plan." loading="lazy" width="913" height="450" style={{width: '100%', maxWidth: '913px', height: 'auto'}} />
<figcaption>Face avant : TP17, TP10, TP12 et TP11.</figcaption>
</figure>

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/tp-expandeur-v1b-verso.webp" alt="Gros plan de la face arrière de la STeaMi V1b : les points de test TP18 et TP19, entourés et nommés. À côté, la face arrière entière avec le cadre du gros plan." loading="lazy" width="911" height="450" style={{width: '100%', maxWidth: '911px', height: 'auto'}} />
<figcaption>Face arrière : TP18 et TP19.</figcaption>
</figure>

</Release>
</ReleaseTabs>

| Test Point | Signal       | Description                 |
| ---------- | ------------ | --------------------------- |
| TP18       | RST_EXPANDER | Reset de l'expandeur        |
| TP19       | INT_EXPANDER | Interruption de l'expandeur |
| TP17       | GPIO1        | GPIO1 (P28) après expandeur |
| TP10       | GPIO2        | GPIO2 (P29) après expandeur |
| TP12       | GPIO3        | GPIO3 (P24) après expandeur |
| TP11       | GPIO4        | GPIO4 (P25) après expandeur |

## Boutons

<ReleaseTabs>
<Release releases="v1c">

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/tp-boutons-v1c-verso.webp" alt="Gros plan de la face arrière de la STeaMi V1c : les points de test TP63, TP64, TP65, TP66, TP67, TP68 et TP69, entourés et nommés. À côté, la face arrière entière avec le cadre du gros plan." loading="lazy" width="910" height="450" style={{width: '100%', maxWidth: '910px', height: 'auto'}} />
<figcaption>Face arrière : TP63, TP64, TP65, TP66, TP67, TP68 et TP69.</figcaption>
</figure>

</Release>
<Release releases="v1b">

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/tp-boutons-v1b-verso.webp" alt="Gros plan de la face arrière de la STeaMi V1b : les points de test TP63, TP64, TP65, TP66, TP67, TP68 et TP69, entourés et nommés. À côté, la face arrière entière avec le cadre du gros plan." loading="lazy" width="911" height="450" style={{width: '100%', maxWidth: '911px', height: 'auto'}} />
<figcaption>Face arrière : TP63, TP64, TP65, TP66, TP67, TP68 et TP69.</figcaption>
</figure>

</Release>
</ReleaseTabs>

| Test Point | Signal              | Description                      |
| ---------- | ------------------- | -------------------------------- |
| TP63       | RIGHT               | Bouton droit après expandeur     |
| TP64       | DOWN                | Bouton bas après expandeur       |
| TP65       | LEFT                | Bouton gauche après expandeur    |
| TP66       | UP                  | Bouton haut après expandeur      |
| TP67       | MENU_BOUTON         | Bouton menu après switch tactile |
| TP68       | GPIO6_EDGE_BOUTON_B | Bouton B après switch tactile    |
| TP69       | GPIO1_EDGE_BOUTON_A | Bouton A après switch tactile    |

## Écran

<ReleaseTabs>
<Release releases="v1c">

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/tp-afficheur-v1c-verso.webp" alt="Gros plan de la face arrière de la STeaMi V1c : les points de test TP20, TP21, TP22, TP23 et TP24, entourés et nommés. À côté, la face arrière entière avec le cadre du gros plan." loading="lazy" width="910" height="450" style={{width: '100%', maxWidth: '910px', height: 'auto'}} />
<figcaption>Face arrière : TP20, TP21, TP22, TP23 et TP24.</figcaption>
</figure>

</Release>
<Release releases="v1b">

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/tp-afficheur-v1b-verso.webp" alt="Gros plan de la face arrière de la STeaMi V1b : les points de test TP20, TP21, TP22, TP23 et TP24, entourés et nommés. À côté, la face arrière entière avec le cadre du gros plan." loading="lazy" width="911" height="450" style={{width: '100%', maxWidth: '911px', height: 'auto'}} />
<figcaption>Face arrière : TP20, TP21, TP22, TP23 et TP24.</figcaption>
</figure>

</Release>
</ReleaseTabs>

| Test Point | Signal                | Description                      |
| ---------- | --------------------- | -------------------------------- |
| TP20       | CS_OLED               | Chip Select écran                |
| TP21       | RST_OLED              | Reset écran                      |
| TP22       | SPI1_SCK_OLED         | SPI Clock écran                  |
| TP23       | SPI1_MOSI_OLED        | SPI MOSI écran                   |
| TP24       | D/C_OLED_OR_SPI1_MISO | Data/Command (ou SPI MISO) écran |

## Capteurs internes (I2C1)

<ReleaseTabs>
<Release releases="v1c">

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/tp-capteurs-v1c-verso.webp" alt="Gros plan de la face arrière de la STeaMi V1c : les points de test TP25, TP26, TP27, TP28, TP29 et TP45, entourés et nommés. À côté, la face arrière entière avec le cadre du gros plan." loading="lazy" width="910" height="450" style={{width: '100%', maxWidth: '910px', height: 'auto'}} />
<figcaption>Face arrière : TP25, TP26, TP27, TP28, TP29 et TP45.</figcaption>
</figure>

</Release>
<Release releases="v1b">

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/tp-capteurs-v1b-verso.webp" alt="Gros plan de la face arrière de la STeaMi V1b : les points de test TP25, TP26, TP27, TP28, TP29, TP30, TP31, TP32 et TP45, entourés et nommés. À côté, la face arrière entière avec le cadre du gros plan." loading="lazy" width="911" height="450" style={{width: '100%', maxWidth: '911px', height: 'auto'}} />
<figcaption>Face arrière : TP25, TP26, TP27, TP28, TP29, TP30, TP31, TP32 et TP45.</figcaption>
</figure>

</Release>
</ReleaseTabs>

| Test Point | Signal              | Description                                                                                                                                       |
| ---------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| TP25       | I2C1_SDA            | Bus I2C SDA capteurs internes                                                                                                                     |
| TP26       | I2C1_SCL            | Bus I2C SCL capteurs internes                                                                                                                     |
| TP27       | INT_DIST            | Interruption VL53L1X (distance)                                                                                                                   |
| TP28       | INT_ACC             | Interruption ISM330DLCTR (accéléromètre)                                                                                                          |
| TP29       | INT_MAG             | Interruption LIS2MDLTR (magnétomètre)                                                                                                             |
| TP30       | INT_PRESSURE        | Interruption capteur de pression (V1a, V1b)                                                                                                       |
| TP31       | INT_TEMPERATURE     | Interruption capteur température/humidité (V1a, V1b)                                                                                              |
| TP32       | INT_PROXIMITY       | Interruption capteur proximité (APDS-9960, V1a, V1b)                                                                                              |
| TP45       | CSB du BME280 (U14) | Sélection du mode I2C, tirée au 3V3 (pas une interruption, voir [Capteurs et bus internes](./internal-bus.md#signaux-dinterruption-des-capteurs)) |

## Buzzer

<ReleaseTabs>
<Release releases="v1c">

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/tp-buzzer-v1c-verso.webp" alt="Gros plan de la face arrière de la STeaMi V1c : le point de test TP70, entouré et nommé. À côté, la face arrière entière avec le cadre du gros plan." loading="lazy" width="910" height="450" style={{width: '100%', maxWidth: '910px', height: 'auto'}} />
<figcaption>Face arrière : TP70.</figcaption>
</figure>

</Release>
<Release releases="v1b">

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/tp-buzzer-v1b-verso.webp" alt="Gros plan de la face arrière de la STeaMi V1b : le point de test TP70, entouré et nommé. À côté, la face arrière entière avec le cadre du gros plan." loading="lazy" width="911" height="450" style={{width: '100%', maxWidth: '911px', height: 'auto'}} />
<figcaption>Face arrière : TP70.</figcaption>
</figure>

</Release>
</ReleaseTabs>

| Test Point | Signal     | Description   |
| ---------- | ---------- | ------------- |
| TP70       | BEEPER_OUT | Sortie buzzer |

## Communication série et Jacdac

<ReleaseTabs>
<Release releases="v1c">

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/tp-serie-v1c-verso.webp" alt="Gros plan de la face arrière de la STeaMi V1c : les points de test TP43, TP44, TP73 et TP74, entourés et nommés. À côté, la face arrière entière avec le cadre du gros plan." loading="lazy" width="910" height="450" style={{width: '100%', maxWidth: '910px', height: 'auto'}} />
<figcaption>Face arrière : TP43, TP44, TP73 et TP74.</figcaption>
</figure>

</Release>
<Release releases="v1b">

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/tp-serie-v1b-verso.webp" alt="Gros plan de la face arrière de la STeaMi V1b : les points de test TP43, TP44, TP73 et TP74, entourés et nommés. À côté, la face arrière entière avec le cadre du gros plan." loading="lazy" width="911" height="450" style={{width: '100%', maxWidth: '911px', height: 'auto'}} />
<figcaption>Face arrière : TP43, TP44, TP73 et TP74.</figcaption>
</figure>

</Release>
</ReleaseTabs>

| Test Point | Signal     | Description                                     |
| ---------- | ---------- | ----------------------------------------------- |
| TP43       | T_UART2_RX | RX du LPUART1 du WB55, lien avec le F103 (PB10) |
| TP44       | T_UART2_TX | TX du LPUART1 du WB55, lien avec le F103 (PB11) |
| TP73       | UART2_TX   | TX de l'USART1 du WB55 vers le Jacdac (PB6)     |
| TP74       | UART2_RX   | RX de l'USART1 du WB55 depuis le Jacdac (PB7)   |

## Interface Microcontrôleur (STM32F103)

<ReleaseTabs>
<Release releases="v1c">

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/tp-stm32f103-v1c-verso.webp" alt="Gros plan de la face arrière de la STeaMi V1c : les points de test TP71, TP72, TP37, TP38, TP39, TP40, TP41, TP42, TP75, TP76, TP47, TP48 et TP56, entourés et nommés. À côté, la face arrière entière avec le cadre du gros plan." loading="lazy" width="910" height="450" style={{width: '100%', maxWidth: '910px', height: 'auto'}} />
<figcaption>Face arrière : TP71, TP72, TP37, TP38, TP39, TP40, TP41, TP42, TP75, TP76, TP47, TP48 et TP56.</figcaption>
</figure>

</Release>
<Release releases="v1b">

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/tp-stm32f103-v1b-verso.webp" alt="Gros plan de la face arrière de la STeaMi V1b : les points de test TP71, TP72, TP37, TP38, TP39, TP40, TP41, TP42, TP75, TP76, TP47, TP48 et TP56, entourés et nommés. À côté, la face arrière entière avec le cadre du gros plan." loading="lazy" width="911" height="450" style={{width: '100%', maxWidth: '911px', height: 'auto'}} />
<figcaption>Face arrière : TP71, TP72, TP37, TP38, TP39, TP40, TP41, TP42, TP75, TP76, TP47, TP48 et TP56.</figcaption>
</figure>

</Release>
</ReleaseTabs>

| Test Point | Signal         | Description                          |
| ---------- | -------------- | ------------------------------------ |
| TP71       | UART1_RX       | UART1 RX du STM32F103                |
| TP72       | UART1_TX       | UART1 TX du STM32F103                |
| TP37       | FLASH_RST      | Reset flash entre F103 et W25Q64     |
| TP38       | FLASH_WP       | Write Protect flash                  |
| TP39       | FLASH_CS       | Chip Select flash                    |
| TP40       | SPI1_MOSI      | SPI MOSI (F103 -> flash)             |
| TP41       | SPI1_MISO      | SPI MISO (flash -> F103)             |
| TP42       | SPI1_SCK       | SPI SCK (F103 -> flash)              |
| TP75       | PWR_EXT        | Alimentation externe F103 (V1b, V1c) |
| TP76       | PB15@STM32F103 | Broche PB15 (V1b, V1c)               |
| TP47       | PA4@STM32F103  | Broche PA4                           |
| TP48       | PA1@STM32F103  | Broche PA1                           |
| TP56       | AIN_1          | Entrée analogique F103 (V1b, V1c)    |

## Masse (GND)

<ReleaseTabs>
<Release releases="v1c">

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/tp-masse-v1c-recto.webp" alt="Gros plan de la face avant de la STeaMi V1c : les points de test TP6, TP7, TP15, TP16 et TP57, entourés et nommés. À côté, la face avant entière avec le cadre du gros plan." loading="lazy" width="912" height="450" style={{width: '100%', maxWidth: '912px', height: 'auto'}} />
<figcaption>Face avant : TP6, TP7, TP15, TP16 et TP57.</figcaption>
</figure>

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/tp-masse-v1c-verso.webp" alt="Gros plan de la face arrière de la STeaMi V1c : les points de test TP58 et TP59, entourés et nommés. À côté, la face arrière entière avec le cadre du gros plan." loading="lazy" width="910" height="450" style={{width: '100%', maxWidth: '910px', height: 'auto'}} />
<figcaption>Face arrière : TP58 et TP59.</figcaption>
</figure>

</Release>
<Release releases="v1b">

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/tp-masse-v1b-recto.webp" alt="Gros plan de la face avant de la STeaMi V1b : les points de test TP6, TP7, TP15, TP16 et TP57, entourés et nommés. À côté, la face avant entière avec le cadre du gros plan." loading="lazy" width="913" height="450" style={{width: '100%', maxWidth: '913px', height: 'auto'}} />
<figcaption>Face avant : TP6, TP7, TP15, TP16 et TP57.</figcaption>
</figure>

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/tp-masse-v1b-verso.webp" alt="Gros plan de la face arrière de la STeaMi V1b : les points de test TP58 et TP59, entourés et nommés. À côté, la face arrière entière avec le cadre du gros plan." loading="lazy" width="911" height="450" style={{width: '100%', maxWidth: '911px', height: 'auto'}} />
<figcaption>Face arrière : TP58 et TP59.</figcaption>
</figure>

</Release>
</ReleaseTabs>

| Test Point | Signal | Description                      |
| ---------- | ------ | -------------------------------- |
| TP6        | GND    | Masse                            |
| TP7        | GND    | Masse                            |
| TP15       | GND    | Masse proche des pads supérieurs |
| TP16       | GND    | Masse proche des pads supérieurs |
| TP57       | GND    | Masse                            |
| TP58       | GND    | Masse                            |
| TP59       | GND    | Masse                            |

## Alimentation pads supérieurs

<ReleaseTabs>
<Release releases="v1c">

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/tp-pads-haut-v1c-recto.webp" alt="Gros plan de la face avant de la STeaMi V1c : les points de test TP13 et TP14, entourés et nommés. À côté, la face avant entière avec le cadre du gros plan." loading="lazy" width="912" height="450" style={{width: '100%', maxWidth: '912px', height: 'auto'}} />
<figcaption>Face avant : TP13 et TP14.</figcaption>
</figure>

</Release>
<Release releases="v1b">

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/tp-pads-haut-v1b-recto.webp" alt="Gros plan de la face avant de la STeaMi V1b : les points de test TP13 et TP14, entourés et nommés. À côté, la face avant entière avec le cadre du gros plan." loading="lazy" width="913" height="450" style={{width: '100%', maxWidth: '913px', height: 'auto'}} />
<figcaption>Face avant : TP13 et TP14.</figcaption>
</figure>

</Release>
</ReleaseTabs>

| Test Point | Signal      | Description                     |
| ---------- | ----------- | ------------------------------- |
| TP13       | +3V3@1200mA | 3.3V proche des pads supérieurs |
| TP14       | +3V3@1200mA | 3.3V proche des pads supérieurs |
