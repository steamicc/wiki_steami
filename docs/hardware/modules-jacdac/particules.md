---
sidebar_position: 5
title: 'Capteur de particules fines (en projet)'
sidebar_label: 'Particules fines'
description: 'Fiche du capteur de particules fines Jacdac prévu pour la STeaMi : capteur SPS30, PM2,5 et PM10, alimentation et limites de la mesure.'
---

<!-- cspell:ignore Sensirion -->

# Capteur de particules fines

Mesure les poussières en suspension dans l'air, en microgrammes par mètre cube (µg/m³) : craie, fumée, pollen, circulation routière.

:::info Travail en cours
Ce module est en projet : il n'est pas encore fabriqué, et sa fiche peut changer. Chaque valeur porte son origine : **décidé**, **proposé** (à valider sur un prototype) ou **fabricant** (lu dans la documentation du composant ou de Jacdac).
:::

[![Un petit ventilateur aspire l'air dans le capteur SPS30, qui compte les particules avec un laser. Le microcontrôleur du module envoie les concentrations à la STeaMi par Jacdac. Le capteur demande au moins 4,5 V : un élévateur de tension est nécessaire.](/img/diagrams/jacdac-projet-particules.svg)](pathname:///img/diagrams/jacdac-projet-particules.svg)

## Caractéristiques

| Caractéristique         | Valeur                                                             | Origine   |
| ----------------------- | ------------------------------------------------------------------ | --------- |
| Composant envisagé      | [SPS30](https://sensirion.com/products/catalog/SPS30) de Sensirion | Proposé   |
| Mesures                 | PM1, PM2,5 et PM10, en µg/m³                                       | Proposé   |
| Cadence                 | Une mesure par seconde                                             | Proposé   |
| Alimentation du capteur | 4,5 à 5,5 V                                                        | Fabricant |
| Consommation du capteur | 55 mA en mesure, jusqu'à 80 mA au démarrage                        | Fabricant |
| Durée de vie du capteur | Plus de 10 ans                                                     | Fabricant |
| Service Jacdac          | Aucun n'existe pour ces concentrations : à définir                 | —         |

PM2,5 désigne les particules de moins de 2,5 micromètres, PM10 celles de moins de 10 micromètres. Les plus petites vont le plus loin dans les poumons.

## Point à résoudre : l'alimentation

La ligne Jacdac peut descendre à 3,5 V, alors que le capteur demande au moins 4,5 V. Le module doit donc élever la tension, ce qui augmente le courant pris à la carte. À lui seul, il pourrait utiliser presque tout le courant prévu : un module d'alimentation, comme le Power du kit B, est conseillé.

## Limite de la mesure

Ce capteur donne un repère pour comparer des lieux ou des moments. Il ne remplace pas les appareils des réseaux officiels de surveillance de l'air.

Le format, l'alimentation et les réglages communs à tous les modules sont sur la page [Modules Jacdac](./index.md#en-commun).

## Voir aussi

- [Capteur de CO₂](./co2.md)
- [Tous les modules Jacdac](./index.md)
