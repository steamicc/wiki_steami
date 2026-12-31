---
sidebar_position: 7
title: 'Où se procurer le matériel'
description: 'Pages des fabricants et boutiques pour le matériel à acheter à part : modules Jacdac, modules Qwiic et STEMMA QT, robot, batterie et composants des montages.'
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore Keycap keycap Kubii Gotronic Keyestudio Hydroponics Pimoroni LYWSD -->

# Où se procurer le matériel

La plupart des activités du wiki demandent seulement la carte. Cette page dit où trouver le reste : la page du fabricant, et une boutique française quand il y en a une.

Les liens ont été relevés en décembre 2026. Les prix et les stocks changent : les consulter dans la boutique. Ces boutiques sont citées à titre d'exemple, sans partenariat ; d'autres vendent les mêmes produits.

<TOCInline toc={toc} />

## Modules Jacdac

Ces modules se branchent sur le [connecteur Jacdac](./main-components/connectors/jacdac.md) de la carte. Ils se vendent par kits.

| Kit                                       | Page du fabricant                                                                                                | Boutique française                                                                                  |
| ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| [Kit A](#kit-a)                           | [KittenBot](https://www.kittenbot.cc/products/jacdac-kit-a)                                                      | Aucune connue                                                                                       |
| [Kit B](#kit-b)                           | [KittenBot](https://www.kittenbot.cc/products/jacdac-kit-b-elite-module-suite-redefining-electronic-interfacing) | Aucune connue                                                                                       |
| [Climate Action Kit](#climate-action-kit) | [Forward Education](https://forwardedu.com/products/climate-action-kit)                                          | [Kubii](https://www.kubii.com/fr/kits-micro-controleurs/4297-climate-action-kit-3272496318038.html) |
| [Capteur de pH](#capteur-ph)              | [Forward Education](https://forwardedu.com/collections/shop-all/products/smart-hydroponics-kit)                  | Aucune connue                                                                                       |

:::note Achat à l'étranger

Les boutiques de KittenBot et de Forward Education vendent depuis l'étranger. Avant de commander, vérifier la livraison en France, son prix et son délai : des frais de douane et la TVA peuvent s'ajouter. Un établissement scolaire a intérêt à demander d'abord un devis.

:::

### Kit A de KittenBot {#kit-a}

Six modules pour débuter : bouton, bouton rotatif, curseur, lumière, aimant et anneau de LED. La version vendue avec un adaptateur pour micro:bit n'est pas nécessaire : la STeaMi a déjà un connecteur Jacdac.

<PhotosJacdac achat={false} modules={['keycap-button', 'rotary-button', 'slider', 'light-sensor', 'magnet-sensor', 'rgb-ring']} />

### Kit B de KittenBot {#kit-b}

Huit modules, dont le module Power, qui alimente ceux qui demandent plus de courant que la carte n'en fournit (voir [Alimentation](../software/micropython/parcours/jacdac/index.md#alimentation)).

<PhotosJacdac achat={false} modules={['accelerometer', 'env-sensor', 'haptic-output', 'power', 'relay', 'rgb-strip', 'servo', 'ultrasonic-sensor']} />

### Climate Action Kit de Forward Education {#climate-action-kit}

Sept modules pour les projets sur l'environnement. Le kit est prévu pour une carte micro:bit, qui n'est pas nécessaire avec la STeaMi.

<PhotosJacdac achat={false} modules={['moisture-sensor', 'solar-sensor', 'sonar-sensor', 'line-sensor', 'dial-button', 'touch-sensor', 'led-lights']} />

### Capteur de pH de Forward Education {#capteur-ph}

Ce capteur ne fait pas partie du Climate Action Kit. Il est livré avec sa sonde dans le Smart Hydroponics Kit. Pour l'acheter seul, poser la question au fabricant.

<PhotosJacdac achat={false} modules={['ph-sensor']} />

## Modules Qwiic et STEMMA QT {#qwiic}

Ces modules se branchent avec un câble sur les [connecteurs I2C](./main-components/connectors/stemma-qwiic.md) de la V1c. Sur une V1a ou une V1b, il faut en plus un câble adaptateur, de JST PH vers JST SH.

| Matériel                | Page du fabricant                                                                                        | Boutique française                                                                                                                                                                                                          |
| ----------------------- | -------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Module BME280           | [SparkFun](https://www.sparkfun.com/products/15440) ou [Adafruit](https://www.adafruit.com/product/2652) | [Gotronic](https://www.gotronic.fr/art-capteur-bme280-sen-15440-32528.htm) (modèle SparkFun)                                                                                                                                |
| Câble Qwiic / STEMMA QT | Plusieurs fabricants                                                                                     | [Gotronic](https://www.gotronic.fr/art-cordon-qwiic-stemma-qt-qw-4mm50-31378.htm) (5 cm) ou [Kubii](https://www.kubii.com/fr/hub-cables-adaptateurs/4445-2128-cable-jst-sh-qwiic-stemma-qt-qwst-3272496319561.html) (20 cm) |

Le câble est vendu à part.

## Composants des montages {#montages}

Pour les montages sur plaque d'essai en [MicroPython](../software/micropython/apprendre/montages/index.md), en [Arduino](../software/arduino/apprendre/montages/index.md) ou en [blocs](../software/blocs/apprendre/montages/index.md). Ces composants existent chez de nombreux fabricants : seule la valeur compte.

| Matériel                                  | Boutique française                                                                              |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Adaptateur micro:bit pour connecteur edge | [Gotronic](https://www.gotronic.fr/art-adaptateur-micro-bit-vers-contacts-males-35377.htm)      |
| Plaque d'essai                            | [Gotronic](https://www.gotronic.fr/art-plaque-d-essais-bcs100-6932.htm)                         |
| LED de 5 mm                               | [Gotronic](https://www.gotronic.fr/art-led-5-mm-rouge-l53it-252.htm) (rouge)                    |
| Résistances de 330 Ω                      | [Gotronic](https://www.gotronic.fr/art-10-resistances-1-4w-330-8486-2570.htm) (lot de 10)       |
| Résistances de 10 kΩ                      | [Gotronic](https://www.gotronic.fr/art-10-resistances-1-4w-10k-8486-19.htm) (lot de 10)         |
| Potentiomètre de 10 kΩ                    | [Gotronic](https://www.gotronic.fr/art-potentiometre-lineaire-10k-937-11108.htm)                |
| Photorésistance                           | [Gotronic](https://www.gotronic.fr/art-photoresistance-pgm5649d-39770.htm)                      |
| Fils pour plaque d'essai                  | [Gotronic](https://www.gotronic.fr/art-boite-de-140-ponts-de-connexion-6864.htm) (boîte de 140) |

## Robot Keyestudio {#robot}

Le [robot des activités](../software/micropython/parcours/robot/index.md) est le KS4034F de Keyestudio. Le fabricant en donne la [documentation](<https://wiki.keyestudio.com/KS4034(KS4034F)KS4035(KS4035F)_Keyestudio_Microbit_4WD_Mecanum_Robot_Car_V2.0>) et le vend dans [sa boutique](https://www.keyestudio.com/products/keyestudio-micro-bit-4wd-mecanum-robot-car-v20-diy-smart-kit-with-microbit-board), depuis l'étranger. Aucune boutique française spécialisée n'est connue. Certaines versions contiennent une carte micro:bit, inutile avec la STeaMi : bien lire le contenu et la référence avant de commander.

## Batterie {#batterie}

Choisir une batterie LiPo de 3,7 V. Aucun modèle n'est recommandé ici : aucun n'a été vérifié avec la carte pour cette page.

:::warning Vérifier la prise et la polarité

La prise de la carte a un pas de **1,25 mm**. Beaucoup de batteries vendues pour les cartes programmables ont une prise JST PH de **2 mm**, qui ne convient pas. Le sens des fils change aussi d'un vendeur à l'autre : comparer les fils + et − avec la carte avant de brancher. Une batterie branchée à l'envers peut abîmer la carte et devenir dangereuse.

:::

Les caractéristiques attendues sont dans [Batterie](./components/battery.md).

## Avant d'acheter ailleurs {#verifier-boutique}

Une boutique inconnue qui affiche de très fortes remises peut être fausse. Avant de payer, vérifier que ses mentions légales donnent le nom de l'entreprise, son adresse et son numéro SIREN. S'ils manquent, ne pas commander.
