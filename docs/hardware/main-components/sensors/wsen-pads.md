---
sidebar_position: 4
title: 'WSEN-PADS'
---

# Capteur de pression WSEN-PADS

:::info Release
Ce capteur équipe les **V1a et V1b**. Il est retiré sur la **V1c**, où le [BME280](./bme280.md) mesure la pression, l'humidité et la température (voir [Révisions](../../revisions.md#capteurs-internes)).
:::

Capteur de pression absolue avec haute résolution 24 bits. Permet de mesurer la pression atmosphérique et d'estimer l'altitude.

## Sur la carte

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/wsen-pads-v1b.webp" alt="Gros plan de la face avant de la STeaMi V1b : le WSEN-PADS (U12) est entouré. À côté, la face avant entière, réduite, avec le cadre du gros plan." loading="lazy" width="913" height="450" style={{width: '100%', maxWidth: '913px', height: 'auto'}} />
<figcaption>Face avant de la V1b : le WSEN-PADS (U12) est entouré. À droite, la face entière et le cadre du gros plan.</figcaption>
</figure>

## Caractéristiques

| Caractéristique | Détail                                                                        |
| --------------- | ----------------------------------------------------------------------------- |
| Modèle          | [2511020213301](https://www.we-online.com/en/components/products/WSEN-PADS_1) |
| Fabricant       | Wurth Elektronik                                                              |
| Plage           | 26 kPa à 126 kPa (absolu)                                                     |
| Résolution      | 24 bits                                                                       |
| Interface       | I2C / SPI                                                                     |
| Adresse I2C     | 0x5D (7 bits)                                                                 |
| Boîtier         | 10-WFLGA                                                                      |
| Datasheet       | [WSEN-PADS](https://www.we-online.com/en/components/products/WSEN-PADS_1)     |

## Schémas

L'image et les liens ci-dessous viennent du schéma de l'indice B1 (V1b) : ce capteur ne figure pas sur la feuille FP12 de l'indice C (V1c).

<a href="/img/schematics/composants/wsen-pads-v1b.webp" target="_blank"><img src="/img/schematics/composants/wsen-pads-v1b.webp" alt="Bloc « Capteur de pression WURTH » de la feuille FP12 de la V1b : le WSEN-PADS (U12), relié au bus I2C, adresses 0xBA et 0xBB." loading="lazy" width="1105" height="672" style={{width: '100%', maxWidth: '829px', height: 'auto'}} /></a>

[Feuille FP12 entière, en PDF](/docs/schematics/FP12-Capteurs.pdf). C'est la page 13 sur 16 du [schéma complet de la V1b](https://github.com/steamicc/steami-reference-design/blob/main/V1b-IndB1/Schematic/STeaMi-Schematic.PDF). Fichier source Altium de la feuille : [STeaMi-FP12-Capteur_interne.SchDoc](https://github.com/steamicc/steami-reference-design/blob/main/V1b-IndB1/Altium/STeaMi-FP12-Capteur_interne.SchDoc).

## Voir aussi

- [Driver MicroPython : wsen-pads](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/wsen-pads)
- [Tous les capteurs](./index.md)
