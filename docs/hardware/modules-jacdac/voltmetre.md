---
sidebar_position: 1
title: 'Voltmètre (en projet)'
sidebar_label: 'Voltmètre'
description: 'Fiche du voltmètre Jacdac prévu pour la STeaMi : étendue de ±25 V, isolation, branchement et valeurs visées.'
---

# Voltmètre

Mesure la tension continue entre deux points d'un montage : pile, dipôle, panneau solaire, charge d'un condensateur.

:::info Travail en cours
Ce module est en projet : il n'est pas encore fabriqué, et sa fiche peut changer. Chaque valeur porte son origine : **décidé**, **proposé** (à valider sur un prototype) ou **fabricant** (lu dans la documentation du composant ou de Jacdac).
:::

[![Deux bornes du montage, jusqu'à 25 V, entrent dans le module : un pont diviseur et un convertisseur mesurent la tension. Une barrière d'isolation sépare cette partie du microcontrôleur, qui envoie la valeur à la STeaMi par Jacdac.](/img/diagrams/jacdac-projet-voltmetre.svg)](pathname:///img/diagrams/jacdac-projet-voltmetre.svg)

:::danger Jamais sur le secteur
Ce module est prévu pour la très basse tension : piles, alimentations de travaux pratiques, petits panneaux solaires. Il ne doit jamais être relié à une prise électrique ni à un appareil branché sur le secteur.
:::

## Caractéristiques

| Caractéristique     | Valeur                                                                                                      | Origine   |
| ------------------- | ----------------------------------------------------------------------------------------------------------- | --------- |
| Étendue             | ±25 V                                                                                                       | Décidé    |
| Résolution          | 1 mV jusqu'à 5 V, 10 mV au-delà                                                                             | Proposé   |
| Exactitude          | 1 %                                                                                                         | Proposé   |
| Résistance d'entrée | 1 MΩ ou plus                                                                                                | Proposé   |
| Cadence             | 10 mesures par seconde ; enregistrement rapide à l'étude                                                    | Proposé   |
| Raccordement        | Deux douilles bananes de sécurité de 4 mm                                                                   | Proposé   |
| Composant envisagé  | Convertisseur [ADS1115](https://www.ti.com/product/ADS1115)                                                 | Proposé   |
| Service Jacdac      | [`dcVoltageMeasurement`](https://jacdac.github.io/jacdac-docs/services/dcvoltagemeasurement/), `0x1633ac19` | Fabricant |

## Branchement

Comme tout voltmètre, il se branche **en dérivation** : ses deux bornes de part et d'autre du dipôle étudié. Sa grande résistance d'entrée évite de perturber le montage.

Un branchement inversé ne l'abîme pas : la valeur devient négative.

## Pourquoi une isolation {#isolation}

Tous les modules Jacdac partagent la même masse. Sans isolation, un voltmètre et un [ampèremètre](./amperemetre.md) placés dans le même montage relieraient deux de ses points par cette masse, et en mettraient une partie en court-circuit.

Une barrière isole donc l'entrée de mesure du reste du module. Son niveau d'isolation reste à fixer.

## Module séparé de l'ampèremètre

Le voltmètre et l'ampèremètre sont deux modules distincts (décidé). Chacun se place dans le montage comme l'appareil de travaux pratiques du même nom.

Le format, l'alimentation et les réglages communs à tous les modules sont sur la page [Modules Jacdac](./index.md#en-commun).

## Voir aussi

- [Ampèremètre](./amperemetre.md)
- [Tous les modules Jacdac](./index.md)
