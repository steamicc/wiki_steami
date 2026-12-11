---
sidebar_position: 5
title: 'WSEN-HIDS'
---

# Capteur d'humidité et température WSEN-HIDS

:::info Release
Ce capteur équipe les **V1a et V1b**. Il est retiré sur la **V1c**, où le [BME280](./bme280.md) mesure la pression, l'humidité et la température (voir [Révisions](../../revisions.md#capteurs-internes)).
:::

Capteur double mesurant l'humidité relative et la température ambiante.

## Sur la carte

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/wsen-hids-v1b.webp" alt="Gros plan de la face arrière de la STeaMi V1b : le WSEN-HIDS (U13) est entouré. À côté, la face arrière entière, réduite, avec le cadre du gros plan." loading="lazy" width="911" height="450" style={{width: '100%', maxWidth: '911px', height: 'auto'}} />
<figcaption>Face arrière de la V1b : le WSEN-HIDS (U13) est entouré. À droite, la face entière et le cadre du gros plan.</figcaption>
</figure>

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

<a href="/img/schematics/composants/wsen-hids-v1b.webp" target="_blank"><img src="/img/schematics/composants/wsen-hids-v1b.webp" alt="Bloc « Capteur de température & humidité WURTH » de la feuille FP12 de la V1b : le WSEN-HIDS (U13), relié au bus I2C, adresses 0xBE et 0xBF." loading="lazy" width="864" height="672" style={{width: '100%', maxWidth: '648px', height: 'auto'}} /></a>

[Feuille FP12 entière, en PDF](/docs/schematics/FP12-Capteurs.pdf). C'est la page 13 sur 16 du [schéma complet de la V1b](https://github.com/steamicc/steami-reference-design/blob/main/V1b-IndB1/Schematic/STeaMi-Schematic.PDF). Fichier source Altium de la feuille : [STeaMi-FP12-Capteur_interne.SchDoc](https://github.com/steamicc/steami-reference-design/blob/main/V1b-IndB1/Altium/STeaMi-FP12-Capteur_interne.SchDoc).

## Voir aussi

- [Driver MicroPython : wsen-hids](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/wsen-hids)
- [Tous les capteurs](./index.md)
