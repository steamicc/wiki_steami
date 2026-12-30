---
sidebar_position: 6
title: 'Révisions'
description: Identifier sa version de carte STeaMi (V1a, V1b ou V1c) en un coup d'œil et comparer les différences entre releases.
---

import TOCInline from '@theme/TOCInline';

# Révisions de la carte

La carte STeaMi V1 existe en trois releases : **V1a**, **V1b** et **V1c**. Les programmes du wiki fonctionnent sur toutes les versions grâce à la bibliothèque `steami`, qui choisit automatiquement le bon capteur et le bon écran. Les principales différences concernent l'écran, le port USB, les capteurs d'environnement et les connecteurs I2C externes.

La V1a n'a été produite qu'en très petit nombre, et toutes ses cartes ont été récupérées : les cartes en circulation sont des V1b et des V1c. Son microcontrôleur, trop petit pour le firmware MicroPython, n'accepte que les programmes Arduino (voir [Alimentation et microcontrôleurs](#alimentation-et-microcontrôleurs)).

Dans le reste du wiki, seules les sections qui diffèrent sont présentées en onglets **V1a / V1b / V1c** ; le choix d'un onglet est mémorisé pour toutes les pages (V1c par défaut).

<TOCInline toc={toc} maxHeadingLevel={2} />

## Identifier sa version

### En 10 secondes, à l'œil

Deux repères suffisent le plus souvent : le **port USB** tout en haut de la carte (**USB-C** sur la V1c, **micro-USB** sur les V1a et V1b) et la **couleur du circuit imprimé**.

<div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', justifyContent: 'center', margin: '1.25rem 0 1.5rem' }}>
  <figure style={{ textAlign: 'center', margin: 0, maxWidth: '235px' }}>
    <img src="/img/hardware/steami-v1c-recto.webp" alt="Carte STeaMi V1c vue de face : circuit imprimé noir et écran rond couleur, le connecteur USB-C dépasse à peine en haut" loading="lazy" style={{ width: '165px', height: 'auto' }} />
    <figcaption style={{ fontSize: '0.85rem' }}><strong>V1c</strong><br />USB-C · écran couleur · PCB noir</figcaption>
  </figure>
  <figure style={{ textAlign: 'center', margin: 0, maxWidth: '235px' }}>
    <img src="/img/hardware/steami-v1b-recto.webp" alt="Carte STeaMi V1b de série vue de face : circuit imprimé noir et écran rond OLED monochrome, le connecteur micro-USB dépasse à peine en haut" loading="lazy" style={{ width: '165px', height: 'auto' }} />
    <figcaption style={{ fontSize: '0.85rem' }}><strong>V1b (série)</strong><br />micro-USB · monochrome · PCB noir</figcaption>
  </figure>
  <figure style={{ textAlign: 'center', margin: 0, maxWidth: '235px' }}>
    <img src="/img/hardware/steami-front.png" alt="Carte STeaMi au circuit imprimé vert (V1a ou prototype V1b) : connecteur micro-USB et écran OLED monochrome" loading="lazy" style={{ width: '165px', height: 'auto' }} />
    <figcaption style={{ fontSize: '0.85rem' }}><strong>V1a (ou proto V1b)</strong><br />micro-USB · monochrome · PCB vert</figcaption>
  </figure>
</div>

| Repère                     | V1a et V1b                                        | V1c                                |
| -------------------------- | ------------------------------------------------- | ---------------------------------- |
| Connecteur USB             | Micro-USB                                         | USB-C                              |
| Écran                      | OLED rond 128 × 128, monochrome                   | TFT rond 240 × 240, couleur        |
| Connecteurs I2C (J3/J4)    | JST PH, pas 2 mm                                  | JST SH, pas 1 mm (Qwiic/STEMMA QT) |
| Capteurs internes          | WSEN-PADS, WSEN-HIDS, APDS-9960                   | BME280 (pression, humidité, temp.) |
| Couleur du circuit imprimé | Vert (V1a et prototypes V1b), noir (V1b de série) | Noir                               |

Le circuit imprimé est vert jusqu'à l'indice B1 du circuit imprimé (cartes V1a et prototypes V1b) et noir à partir de l'indice B2, utilisé pour les V1b de série (voir [Indices du circuit imprimé](#indices-du-circuit-imprimé)).

### Les différences en gros plan

Les mêmes zones des deux cartes, à la même échelle, V1b à gauche et V1c à droite.

<figure style={{margin: '0 0 1.25rem'}}>
<img src="/img/hardware/sur-la-carte/comparaison-usb.webp" alt="Gros plans à la même échelle du port USB, sur la face arrière : à gauche la V1b et son connecteur micro-USB, à droite la V1c et son connecteur USB-C, plus large." loading="lazy" width="1216" height="484" style={{width: '100%', maxWidth: '1216px', height: 'auto'}} />
<figcaption>Port USB (face arrière) : micro-USB sur la V1b, USB-C sur la V1c.</figcaption>
</figure>

<figure style={{margin: '0 0 1.25rem'}}>
<img src="/img/hardware/sur-la-carte/comparaison-connecteur-i2c.webp" alt="Gros plans à la même échelle du connecteur I2C J3, sur la face arrière : à gauche la V1b et son grand connecteur JST PH blanc, à droite la V1c et son connecteur Qwiic, nettement plus petit." loading="lazy" width="1216" height="484" style={{width: '100%', maxWidth: '1216px', height: 'auto'}} />
<figcaption>Connecteur I2C J3 (face arrière) : JST PH au pas de 2 mm sur la V1b, JST SH au pas de 1 mm (Qwiic, STEMMA QT) sur la V1c.</figcaption>
</figure>

<figure style={{margin: '0 0 1.25rem'}}>
<img src="/img/hardware/sur-la-carte/comparaison-capteurs.webp" alt="Gros plans à la même échelle de la face avant, près des pads crocodile de droite : à gauche la V1b avec l'APDS-9960 (U15) et le WSEN-PADS (U12), à droite la V1c avec le BME280 (U14), un petit boîtier métallique carré." loading="lazy" width="1216" height="484" style={{width: '100%', maxWidth: '1216px', height: 'auto'}} />
<figcaption>Capteurs d'environnement (face avant, près des pads crocodile de droite) : APDS-9960 (U15) et WSEN-PADS (U12) sur la V1b, BME280 (U14) sur la V1c.</figcaption>
</figure>

### Vérifier par programme

La révision et le nom de la carte sont stockés dans la zone de configuration du STM32F103 (DAPLink). En MicroPython, `Steami.config()` les lit par le pont I2C `daplink_bridge` (voir [Lire la configuration](../software/micropython/explorer/fichiers/configuration.md#lire-la-configuration) et [DAPLink : API MicroPython](../software/reference/daplink/api-micropython.md)) :

```python file=.external/micropython-steami-sample/examples/stockage/lire-configuration/main.py

```

**Dossier** : <LienSample id="stockage/lire-configuration" />.

`board_name` et `board_revision` valent `None` quand la zone de configuration ne contient pas ces valeurs, par exemple quand elle est vide. La dernière ligne donne la release reconnue et la façon dont elle a été trouvée.

Les cartes déjà distribuées n'ont pas toutes un code de révision : l'écran [Préparer les cartes](../software/preparer/preparer-cartes/installations.md#code-de-révision) l'ajoute aux V1c. Sans ce code, un programme reconnaît la release à ses capteurs (BME280 sur la V1c, WSEN-HIDS, WSEN-PADS et APDS-9960 sur les V1a et V1b). Si le firmware DAPLink de la carte a une zone de configuration, la première ligne `[STeaMi] Board …` des bibliothèques MicroPython et Arduino le signale par `, no revision in the board config`, par exemple `[STeaMi] Board V1c (detected: BME280 at 0x76, no revision in the board config)`.

### Codes de révision usine

La révision est un code décimal de trois chiffres, écrit en usine :

| Chiffre   | Signification    | Valeurs                                                         |
| --------- | ---------------- | --------------------------------------------------------------- |
| centaines | génération       | 1 = V1                                                          |
| dizaines  | release          | 1 = a, 2 = b, 3 = c                                             |
| unités    | indice du schéma | 0 = prototype (indices A, B, C), 1 = série (indices A1, B1, C1) |

| Code | Indice | Release | Rôle      |
| ---- | ------ | ------- | --------- |
| 110  | A      | V1a     | prototype |
| 111  | A1     | V1a     | série     |
| 120  | B      | V1b     | prototype |
| 121  | B1     | V1b     | série     |
| 130  | C      | V1c     | prototype |
| 131  | C1     | V1c     | série     |

Les indices sont ceux du tableau [Releases et indices du schéma](#releases-et-indices-du-schéma). Une autre valeur, comme le `3` écrit par d'anciens exemples, n'est pas un code valide.

## Différences par fonction

Les V1a et V1b embarquent les mêmes capteurs. Leurs principales différences concernent l'interface entre le STM32WB55 et le STM32F103, notamment le rôle de PB2 et le circuit de reset. Les tableaux ci-dessous détaillent les différences entre les trois releases.

### Écran

| Élément                 | V1a                                        | V1b                                    | V1c                                                  |
| ----------------------- | ------------------------------------------ | -------------------------------------- | ---------------------------------------------------- |
| Écran                   | OLED rond Winstar WEO128128BWPP3N00001 (1) | OLED rond Winstar WEO128128BWPP3N00001 | TFT rond Winstar WF0128BTYAA4DNN0                    |
| Contrôleur              | SSD1327                                    | SSD1327                                | GC9A01                                               |
| Résolution              | 128 × 128, 16 niveaux de gris              | 128 × 128, 16 niveaux de gris          | 240 × 240, couleur                                   |
| Connecteur J7           | Molex 52435-2471, 24 positions             | Molex 52435-2471, 24 positions         | F32R-1A7H1-11018, 18 positions                       |
| Alimentation de l'écran | +3V3 et +14V5 (élévateur LMR62421, U4)     | +3V3 et +14V5 (élévateur LMR62421, U4) | +3V3, rétroéclairage LED ; U4 et ses passifs retirés |
| Signaux SPI (STM32WB55) | Identiques                                 | Identiques                             | Identiques                                           |

(1) L'écran ne figure dans aucune nomenclature. Pour la V1a, la référence vient du dossier de conception ; le connecteur J7 et l'élévateur U4 de la nomenclature A sont identiques à ceux de la V1b.

### Capteurs internes

| Capteur                     | V1a                             | V1b                            | V1c                                                 |
| --------------------------- | ------------------------------- | ------------------------------ | --------------------------------------------------- |
| WSEN-PADS (pression, U12)   | Monté                           | Monté                          | Retiré                                              |
| WSEN-HIDS (humidité, U13)   | Monté                           | Monté                          | Retiré                                              |
| APDS-9960 (lumière, U15)    | Monté                           | Monté                          | Retiré                                              |
| BME280 (U14)                | Variante au schéma, non monté   | Empreinte au schéma, non monté | Monté, I2C1, adresse 0x76 (« ou BME680 » au schéma) |
| BNO055 (U16) et quartz X3   | Variantes au schéma, non montés | Au schéma, non montés          | Retirés du schéma                                   |
| ISM330DLC, LIS2MDL, VL53L1X | Montés                          | Montés                         | Montés                                              |

La nomenclature de l'indice A liste aussi le BME280 et le BNO055. Ces deux composants sont des variantes du schéma et ne sont pas montés sur les V1a de série.

### USB

| Élément        | V1a et V1b                    | V1c                           |
| -------------- | ----------------------------- | ----------------------------- |
| Connecteur J2  | Micro-USB GCT USB3080-30-00-A | USB-C UJ20-C-H-G-SMT-4-P16-TR |
| Résistances CC | (aucune)                      | R5 et R25, 5,1 kΩ             |
| Protection D1  | Wurth WE-TVS 824015           | Wurth 82400274                |

### Connecteurs I2C externes (J3, J4)

| Élément       | V1a et V1b                  | V1c                         |
| ------------- | --------------------------- | --------------------------- |
| Référence     | JST S4B-PH-SM4-TB, pas 2 mm | JST SM04B-SRSS-TB, pas 1 mm |
| Compatibilité | JST PH 4 broches            | Qwiic / STEMMA QT           |
| Bus           | I2C3 (PC0, PC1)             | I2C3 (PC0, PC1)             |

### Alimentation et microcontrôleurs

| Élément                 | V1a                                      | V1b                                    | V1c                        |
| ----------------------- | ---------------------------------------- | -------------------------------------- | -------------------------- |
| Microcontrôleur         | STM32WB55RC, 256 Ko de flash             | STM32WB55RG, 1 Mo de flash             | Identique V1b              |
| Alimentation Jacdac     | 5V, élévateur AP3015 (U22), ajouté en A1 | 5V, élévateur AP3015 (U22)             | 5V, élévateur AP3015 (U22) |
| Broche PB2 du STM32WB55 | `I2C_INT`                                | `ON/OFF_+3V3_STLINK`                   | `ON/OFF_+3V3_STLINK`       |
| Bus I2C1                | Pull-up R15/R16 non montées              | Pull-up R15/R16 4,7 kΩ, R106/R108 10 Ω | Identique V1b              |
| Reset côté STM32F103    | Tampon 74LVC1G07 (U18)                   | U18 retiré, MOSFET BSS8402DW (T4)      | Identique V1b              |

Les V1b et V1c utilisent un STM32WB55RG (1 Mo de flash, 256 Ko de SRAM). La V1a a un STM32WB55RC (256 Ko de flash), comme le prévoient sa nomenclature et le dossier de conception : le firmware MicroPython, d'environ 550 Ko, n'y tient pas, alors que les programmes Arduino y fonctionnent.

Côté STM32WB55, le brochage est identique entre la V1b et la V1c. Entre la V1a et la V1b, seules la broche PB2 et les résistances du bus I2C1 changent.

### LEDs

| V1a et V1b | V1c          | Fonction                  |
| ---------- | ------------ | ------------------------- |
| LED2       | `LED_CHG`    | Charge batterie (rouge)   |
| LED3       | `LED_DAP`    | DAPLink (bleue)           |
| LED4       | `LED_COM`    | Communication (verte)     |
| LED5       | `LED_STATUS` | Statut ST-Link (bicolore) |
| LED6       | `LED_BLE`    | Bluetooth (bleue)         |
| LED7       | `LED_RBG`    | LED RGB utilisateur       |

Seuls les repères changent ; le câblage des LEDs est identique. `LED_RBG` est le repère tel qu'il est écrit dans le schéma C.

Le schéma comporte aussi, sur les trois releases, une LED verte LED1 (150060VS75000, avec R1 de 470 Ω) sur la feuille du chargeur BQ24075. Elle est listée dans les nomenclatures des indices A et C, mais pas dans celle de l'indice B1. Elle n'a été montée que sur les premiers prototypes de l'indice A : toujours allumée, elle était gênante, et les autres cartes, y compris les V1b de série et les prototypes V1c, ne l'ont pas.

## Releases et indices du schéma

Chaque release correspond à une série d'indices du schéma. Les premiers indices de chaque série ont servi à fabriquer quelques prototypes ; l'indice final est celui des cartes diffusées : **A1** pour la V1a, **B1** pour la V1b et **C1** pour la V1c.

![Frise des six indices de conception : A (V1a, prototype, 19/08/2021, 5 cartes), A1 (V1a, série, 02/02/2022, 50 cartes), B (V1b, prototype, 06/02/2024, 5 cartes), B1 (V1b, série, 27/06/2024, 100 cartes, circuit imprimé noir), C (V1c, prototype, 17/07/2025, 5 cartes, écran couleur et USB-C), C1 (V1c, série, 400 cartes, variante de nomenclature de C)](/img/diagrams/frise-revisions.svg)

| Indice | Release | Rôle      | Cartes fabriquées | Date du cartouche | Description du cartouche                                                   | Fichiers disponibles                                                                                                                       |
| ------ | ------- | --------- | ----------------- | ----------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| A      | V1a     | Prototype | 5                 | 19/08/2021        | Création                                                                   | [Dossier de fabrication](https://github.com/steamicc/steami-reference-design/tree/main/V1a-IndA) (schéma, nomenclature, Gerber, placement) |
| A1     | V1a     | Série     | 50                | 02/02/2022        | Update Power JACDAC                                                        | [Schéma](https://github.com/steamicc/steami-reference-design/blob/main/V1a-IndA/Schematic/STE01-IndA1-Schematique.pdf)                     |
| B      | V1b     | Prototype | 5                 | 06/02/2024        | Update I2C1, USART1, RST, SPI1                                             | Aucun fichier propre                                                                                                                       |
| B1     | V1b     | Série     | 100               | 27/06/2024        | R14 R15 4.7K add R110                                                      | [Dossier complet](https://github.com/steamicc/steami-reference-design/tree/main/V1b-IndB1) (sources Altium, Gerber)                        |
| C      | V1c     | Prototype | 5                 | 17/07/2025        | Update Display, J4, J3, USB-C                                              | [Dossier de fabrication](https://github.com/steamicc/steami-reference-design/tree/main/V1c-IndC) (schéma, nomenclature, placement)         |
| C1     | V1c     | Série     | 400               | (aucune)          | Variante de nomenclature de l'indice C (même schéma, même circuit imprimé) | Aucun                                                                                                                                      |

Les dates et descriptions sont celles du cartouche des schémas Altium.

### Indices du circuit imprimé

Le circuit imprimé a ses propres indices, qui ne suivent pas exactement ceux du schéma. Son cartouche (plan d'assemblage de l'indice C) liste :

| Indice PCB | Date       | Description                      |
| ---------- | ---------- | -------------------------------- |
| A          | 16/12/2021 | Création                         |
| A1         | 01/02/2022 | Mise à jour Power JACDAC         |
| A2         | 31/03/2023 | Update LED5, Polygon, StackLayer |
| B          | 12/02/2023 | I2C bus, F103->I2C1&SPI2, RESET  |
| B1         | 27/06/2024 | Add R110 et R14 R15 4.7K         |
| B2         | 22/10/2024 | Update Impédance & doigt doré    |
| C          | 17/07/2025 | Update USB-C, Display, J3, J4    |

Les 100 cartes V1b de série associent le schéma B1 au circuit imprimé **B2** : PCB noir et connecteur de bord à doigts dorés. Les cartes V1c (C et C1) utilisent le circuit imprimé C, noir lui aussi.

### Fichiers manquants

Quand le fichier de l'indice final manque, les tableaux de cette page s'appuient sur l'indice précédent :

- **V1a** : schéma A1, mais nomenclature de l'indice A. Elle ne contient pas les composants ajoutés par l'indice A1 (alimentation Jacdac, voir plus bas) et peut différer des cartes V1a sur d'autres points.
- **V1c** : schéma de l'indice C, valable aussi pour C1, et nomenclature de l'indice C. Les composants modifiés par la nomenclature C1 ne sont pas encore documentés.

:::caution À confirmer

- La nomenclature de l'indice C1 (V1c diffusée) et celle de l'indice A1 (V1a diffusée) n'ont pas été retrouvées.
- L'indice du circuit imprimé des 50 cartes V1a de série (A1 ou A2) n'est pas connu.
- La date de l'indice B du circuit imprimé (12/02/2023) précède celle de l'indice B du schéma (06/02/2024) ; l'une des deux contient peut-être une erreur d'année.

:::

## Écarts aux exigences

Le [dossier de conception](../design/index.md) liste les exigences de la carte. Certaines releases s'en écartent ; ces écarts sont signalés ici et dans les pages de conception concernées.

| Exigence       | Release                  | Écart                                                                                                                                                                      |
| -------------- | ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FCT-01, 59, 61 | V1c                      | L'exigence impose un connecteur micro-USB ; la V1c utilise un connecteur USB-C.                                                                                            |
| FCT-16         | V1a, V1b, V1c            | Les contrôleurs SSD1327 (OLED de la V1a et de la V1b) et GC9A01 (TFT de la V1c) ne font pas partie de la liste autorisée (ST7735, ILI9341, ILI9163C).                      |
| FCT-26         | V1a, V1b, V1c            | Aucun bouton d'alimentation : les schémas et les nomenclatures ne comptent que les boutons SW1 à SW5 (Reset, joystick, Menu, B, A).                                        |
| FCT-43         | V1c                      | Le capteur de lumière, couleur et geste (APDS-9960) est retiré.                                                                                                            |
| FCT-44         | V1c                      | La pression est mesurée par le BME280, et non par un LPS22HH ou un WSEN-PADS.                                                                                              |
| FCT-45         | V1c                      | L'humidité et la température sont mesurées par le BME280, et non par un HTS221 ou un WSEN-HIDS.                                                                            |
| FCT-52         | V1a, V1b                 | Les connecteurs J3 et J4 sont des JST PH au pas de 2 mm, incompatibles avec les câbles Qwiic/STEMMA QT.                                                                    |
| FCT-57         | V1a (indice A)           | Le dessin d'assemblage de l'indice A donne à J8 une empreinte de 2 × 5 pastilles au pas de 1,27 mm, et non un connecteur d'une rangée.                                     |
| FCT-58         | V1a, V1b, V1c            | Le brochage de J8 suit l'ordre GND, VREF, SWDIO, NRST, SWCLK (broches 1, 3, 5, 7 et 9), et non l'ordre recommandé GND, SWCLK, 3V, SWDIO.                                   |
| PHY-01         | V1a (indice A), V1b, V1c | Le circuit imprimé mesure environ 61,3 × 91,9 mm : sa largeur, prise aux languettes Jacdac, dépasse les 60 mm exigés. Aucun dessin d'assemblage n'existe pour l'indice A1. |
| ENV-01         | V1a, V1b, V1c            | L'écran ne couvre pas les 85 °C exigés : d'après les fiches techniques de Winstar, l'OLED des V1a et V1b fonctionne de -40 °C à 80 °C, le TFT de la V1c de -20 °C à 70 °C. |

:::caution À confirmer

- **FCT-19 (V1c)** : le schéma relie le rétroéclairage au +3V3 et à la masse via R57 et R62. La nomenclature C les indique non montées. Leur montage sur les cartes de série reste à confirmer.

:::

## Voir aussi

- [Vue d'ensemble](../overview/index.md)
- [Schémas et reference design](./schematic.md)
- [Conception et exigences](../design/index.md)
- [Écran](./main-components/display.md)
