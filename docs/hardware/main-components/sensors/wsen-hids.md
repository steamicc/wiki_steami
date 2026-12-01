---
sidebar_position: 5
title: 'WSEN-HIDS'
---

# Capteur d'humidité et température — WSEN-HIDS

:::info Release
Ce capteur équipe la **V1b** ; pour la V1a, il figure dans la nomenclature de l'indice A mais son montage reste à confirmer. Il est retiré sur la **V1c**, où le [BME280](./bme280) mesure la pression, l'humidité et la température (voir [Révisions](../../revisions#capteurs-internes)).
:::

Capteur double mesurant l'humidité relative et la température ambiante.

## Caractéristiques

| Caractéristique | Détail                                                                        |
| --------------- | ----------------------------------------------------------------------------- |
| Modèle          | [2525020210001](https://www.we-online.com/en/components/products/WSEN-HIDS_1) |
| Fabricant       | Wurth Elektronik                                                              |
| Mesures         | Humidité relative + température                                               |
| Interface       | I2C / SPI                                                                     |
| Adresse I2C     | 0x5F (7 bits)                                                                 |
| Datasheet       | [WSEN-HIDS](https://www.we-online.com/en/components/products/WSEN-HIDS_1)     |

:::tip
Le capteur de température doit être thermiquement éloigné de tout composant chauffant pour garantir la précision des mesures.
:::

## Schémas

L'image et les liens ci-dessous viennent du schéma de l'indice B1 (V1b) : ce capteur ne figure pas sur la feuille FP12 de l'indice C (V1c).

[![Schéma FP12-Capteurs](/img/schematics/FP12-Capteurs.png)](/docs/schematics/FP12-Capteurs.pdf)

- [Schéma V1b (PDF) — FP12, page 13/16](https://github.com/steamicc/steami-reference-design/blob/main/V1b-IndB1/Schematic/STeaMi-Schematic.PDF)
- [Schéma Altium V1b — FP12](https://github.com/steamicc/steami-reference-design/blob/main/V1b-IndB1/Altium/STeaMi-FP12-Capteur_interne.SchDoc)

## Voir aussi

- [Driver MicroPython — wsen-hids](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/wsen-hids)
- [Tous les capteurs](./)
