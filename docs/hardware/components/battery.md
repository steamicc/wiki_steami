---
sidebar_position: 12
title: 'Batterie'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Batterie

[![Face arrière d'une V1c. La batterie se branche sur J1. L'USB-C, J2, apporte l'énergie de la charge. U1, le BQ24075, charge la batterie. U2, le BQ27441, mesure la charge restante.](/img/hardware/reperes/batterie.webp)](pathname:///img/hardware/reperes/batterie.webp)

| Composant                   | Description                      | Qte |
| --------------------------- | -------------------------------- | --- |
| Polymer Lithium-Ion Battery | Batterie LiPo 3,7 V, non fournie | 0   |

## Référence

La batterie n'est pas fournie avec la carte : choisir une batterie LiPo 3,7 V munie d'un connecteur compatible (voir [Caractéristiques](#caractéristiques)). Sa capacité est libre ; elle fixe l'autonomie. Avant d'acheter, lire les [précautions sur la prise et la polarité](../ou-se-procurer.md#batterie).

La batterie ne figure pas dans la [nomenclature de l'indice C publiée](https://github.com/steamicc/steami-reference-design/blob/main/V1c-IndC/BOM/STE01-Carte_Education-VerC-Nomenclature.xls) (V1c), ni dans celle de l'indice B1.

<ReleaseTabs>
<Release releases="v1b">

La documentation de conception de l'indice B1 cite une batterie **ACCU-LP903450** (Cellevia LP903450, 3,7 V) au repère BAT1, comme exemple de batterie compatible. Sa fiche technique est la [fiche CEL0009](https://www.tme.eu/Document/01754da9c4096903311446f0fa7edecb/cel0009.pdf) du distributeur TME.

</Release>
<Release releases="v1a v1c">

Aucune batterie n'est référencée pour cette release. Pour la V1b, la documentation de conception de l'indice B1 cite un exemple de batterie compatible : voir l'onglet V1b.

</Release>
</ReleaseTabs>

## Caractéristiques

- **Technologie** : Lithium-Polymère (LiPo)
- **Tension nominale** : 3.7V
- **Fournie** : non, à acheter à part
- **Intégration** : Peut être fixée à l'arrière de la carte
- **Connecteur** : Amphenol 10114830-10102LF (header SMD 2 positions, pas 1.25 mm)

## Autonomie

L'autonomie dépend de la batterie choisie. Les objectifs de conception sont d'environ 1 jour en mode standard ([FCT-06](../../design/power.md)) et de 5 à 10 jours en mode basse consommation ([FCT-07](../../design/power.md)).

## Gestion

- **Chargeur** : [BQ24075RGT](../main-components/power/bq24075.md) (par le connecteur USB J2 : micro-USB sur la V1a et la V1b, USB-C sur la V1c ; 500 mA minimum)
- **Jauge** : [BQ27441DRZR-G1A](../main-components/power/bq27441.md) (mesure I2C de l'état de charge)

## Voir aussi

- [Alimentation](../main-components/power/index.md) : chaîne d'alimentation complète
- [Conception : Alimentation](../../design/power.md)
