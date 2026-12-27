---
sidebar_position: 5
title: 'MCU et stockage'
---

# Microcontrôleur et stockage

## Exigences

| ID     | Nom                     | Description                                                                                                                                                                                                                                                                                           | Implémentation          |
| ------ | ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| FCT-35 | Microcontrôleur         | Le système doit intégrer un microcontrôleur ARM Cortex-M STM32WB55 de STMicroelectronics.                                                                                                                                                                                                             | STM32WB55RG (Cortex-M4) |
| FCT-36 | Microcontrôleur - RAM   | Le système doit intégrer un MCU avec assez de RAM pour des opérations graphiques de base : au moins deux tampons d'affichage pour le double buffering, plus deux ou trois que l'utilisateur emploiera probablement pour des sprites. Avec la fragmentation du tas, cela impose au moins 96 Ko de RAM. | 256 Ko SRAM             |
| FCT-37 | Microcontrôleur - Flash | Le système doit intégrer un MCU avec au moins 512 Ko de mémoire flash.                                                                                                                                                                                                                                | 1 Mo Flash              |
| FCT-38 | Microcontrôleur - Speed | Le système doit intégrer un MCU avec une vitesse de processeur d'au moins 64 MHz.                                                                                                                                                                                                                     | ARM Cortex-M4 @ 64 MHz  |
| FCT-39 | Internal sensors - Bus  | Tous les capteurs internes doivent être connectés sur le premier bus I2C.                                                                                                                                                                                                                             | I2C1 (PB8/PB9)          |

Les V1b et V1c utilisent un STM32WB55RG. La V1a, produite en très petit nombre et dont toutes les cartes ont été récupérées, avait un STM32WB55RC (256 Ko de flash), qui ne respecte pas l'exigence FCT-37 (voir [Révisions](../hardware/revisions.md#alimentation-et-microcontrôleurs)).

## Choix de conception

### Microcontrôleur applicatif (FP6)

Le STM32WB55RG a été sélectionné pour ses capacités multiprotocoles sans fil (BLE, OpenThread, ZigBee) tout en offrant des performances suffisantes pour les opérations graphiques et le traitement des capteurs.

- **Composant** : STMicroelectronics STM32WB55RG
- **Cœur** : ARM Cortex-M4 @ 64 MHz
- **Mémoire Flash** : 1 Mo (dépasse l'exigence de 512 Ko)
- **RAM** : 256 Ko SRAM
- **Communication sans fil** : Bluetooth BLE 5.2, OpenThread, ZigBee
- **Antenne** : Antenne interne intégrée
- **Filtre RF** : MLPF-WB55-01E3 (passe-bas 2.45 GHz)
- **Horloge** : Quartz 32 MHz + Quartz 32 KHz (RTC)
- **Boîtier** : VFQFPN68

### Bus et périphériques

Le MCU organise ses périphériques sur plusieurs bus pour séparer les usages internes et externes :

[![Autour du STM32WB55, trois liaisons restent dans la carte : I2C1 pour les capteurs, la jauge et le STM32F103, SPI1 pour l'écran, UART pour la console vers le STM32F103. Deux bus vont aux connecteurs : I2C3 sur P19 et P20 du connecteur de bord et sur les prises Qwiic, SPI2 sur P13 à P15. Un module mal branché dehors ne bloque pas les capteurs de la carte.](/img/diagrams/conception-bus.svg)](pathname:///img/diagrams/conception-bus.svg)

- **I2C1** (interne) : capteurs, jauge batterie ; bus partagé avec le STM32F103
- **I2C3** (externe) : connecteur edge, STEMMA/Qwiic
- **SPI1** (interne) : écran (OLED sur la V1a et la V1b, TFT sur la V1c)
- **SPI2** (externe) : connecteur edge
- **UART** : communication série avec le microcontrôleur interface

### Pourquoi un bus I2C unique pour les capteurs (FCT-39) ?

Regrouper tous les capteurs internes sur I2C1 simplifie le routage PCB et permet au STM32F103 (DAPLink) d'accéder également aux capteurs via le même bus. Les capteurs de distance et de mouvement et la boussole ont chacun leur ligne d'interruption : le programme n'a pas à les interroger sans cesse.

[![Sur la V1c, les deux fils SCL et SDA du bus I2C1 relient le STM32WB55 à sept composants, chacun avec son adresse : la boussole LIS2MDL à 0x1E, le MCP23009 à 0x20, le capteur de distance VL53L1X à 0x29, le STM32F103 à 0x3B, la jauge BQ27441 à 0x55, le capteur de mouvement ISM330DLC à 0x6B et le BME280 à 0x76. Sans bus partagé, il faudrait quatorze fils.](/img/diagrams/conception-un-seul-bus.svg)](pathname:///img/diagrams/conception-un-seul-bus.svg)

## Voir aussi

- [Matériel](../hardware/index.md)
- [Composants : Circuits intégrés](../hardware/components/integrated-circuits.md)
- [Pin Mapping : Bus internes](../hardware/pin-mapping/internal-bus.md)
- [Conception : Communication](./communication.md)
