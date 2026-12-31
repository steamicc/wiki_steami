---
sidebar_position: 2
title: 'Ampèremètre (en projet)'
sidebar_label: 'Ampèremètre'
description: "Fiche de l'ampèremètre Jacdac prévu pour la STeaMi : étendue de ±3 A, protection par fusible, isolation et branchement."
---

<!-- cspell:ignore shunt -->

# Ampèremètre

Mesure le courant continu qui traverse un montage : lampe, moteur, panneau solaire, consommation d'une carte.

:::info Travail en cours
Ce module est en projet : il n'est pas encore fabriqué, et sa fiche peut changer. Chaque valeur porte son origine : **décidé**, **proposé** (à valider sur un prototype) ou **fabricant** (lu dans la documentation du composant ou de Jacdac).
:::

[![Le courant du montage, jusqu'à 3 A, traverse un fusible et une petite résistance de mesure ; un convertisseur lit la tension à ses bornes. Une barrière d'isolation sépare cette partie du microcontrôleur, qui envoie la valeur à la STeaMi par Jacdac.](/img/diagrams/jacdac-projet-amperemetre.svg)](pathname:///img/diagrams/jacdac-projet-amperemetre.svg)

:::danger Jamais sur le secteur
Ce module est prévu pour la très basse tension : piles, alimentations de travaux pratiques, petits panneaux solaires. Il ne doit jamais être relié à une prise électrique ni à un appareil branché sur le secteur.
:::

## Caractéristiques

| Caractéristique    | Valeur                                                                                                      | Origine   |
| ------------------ | ----------------------------------------------------------------------------------------------------------- | --------- |
| Étendue            | ±3 A                                                                                                        | Décidé    |
| Résolution         | 1 mA                                                                                                        | Proposé   |
| Exactitude         | 1 %                                                                                                         | Proposé   |
| Chute de tension   | 150 mV au plus à 3 A, soit une résistance de mesure de 50 mΩ                                                | Proposé   |
| Protection         | Fusible remplaçable                                                                                         | Proposé   |
| Raccordement       | Deux douilles bananes de sécurité de 4 mm, d'une autre couleur que celles du voltmètre                      | Proposé   |
| Composant envisagé | Convertisseur [ADS1115](https://www.ti.com/product/ADS1115) et résistance de mesure (_shunt_)               | Proposé   |
| Service Jacdac     | [`dcCurrentMeasurement`](https://jacdac.github.io/jacdac-docs/services/dccurrentmeasurement/), `0x1912c8ae` | Fabricant |

## Branchement

Un ampèremètre se branche **en série** : ouvrir le circuit, puis faire passer le courant par le module.

L'erreur la plus courante est de le brancher en dérivation, directement sur une pile. Le courant n'est alors presque plus limité : le fusible protège le module et le montage.

## Isolation

L'entrée de mesure est isolée du reste du module, pour la même raison que celle du voltmètre : voir [Pourquoi une isolation](./voltmetre.md#isolation).

Le format, l'alimentation et les réglages communs à tous les modules sont sur la page [Modules Jacdac](./index.md#en-commun).

## Voir aussi

- [Voltmètre](./voltmetre.md)
- [Tous les modules Jacdac](./index.md)
