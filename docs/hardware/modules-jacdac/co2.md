---
sidebar_position: 3
title: 'Capteur de CO₂ (en projet)'
sidebar_label: 'Capteur de CO₂'
description: "Fiche du capteur de CO₂ Jacdac prévu pour la STeaMi : capteur SCD41, exactitude, étalonnage à l'air extérieur et pointes de courant."
---

<!-- cspell:ignore Sensirion -->

# Capteur de CO₂

Mesure la concentration en dioxyde de carbone de l'air, en parties par million (ppm) : aération d'une salle, respiration, photosynthèse, fermentation.

:::info Travail en cours
Ce module est en projet : il n'est pas encore fabriqué, et sa fiche peut changer. Chaque valeur porte son origine : **décidé**, **proposé** (à valider sur un prototype) ou **fabricant** (lu dans la documentation du composant ou de Jacdac).
:::

[![L'air de la pièce atteint un capteur optique SCD41, lu par le microcontrôleur du module, qui envoie la valeur en ppm à la STeaMi par Jacdac. Une réserve d'énergie dans le module fournit les pointes de courant du capteur.](/img/diagrams/jacdac-projet-co2.svg)](pathname:///img/diagrams/jacdac-projet-co2.svg)

## Caractéristiques

| Caractéristique         | Valeur                                                                                  | Origine   |
| ----------------------- | --------------------------------------------------------------------------------------- | --------- |
| Composant envisagé      | [SCD41](https://sensirion.com/products/catalog/SCD41) de Sensirion                      | Proposé   |
| Exactitude              | ±(50 ppm + 2,5 % de la valeur) de 400 à 1 000 ppm, ±(50 ppm + 3 %) de 1 001 à 2 000 ppm | Fabricant |
| Autres mesures          | Température et humidité, par le même capteur                                            | Fabricant |
| Cadence                 | Une mesure toutes les 5 secondes                                                        | Proposé   |
| Consommation du capteur | 15 mA en moyenne, avec des pointes de 175 à 205 mA sous 3,3 V                           | Fabricant |
| Service Jacdac          | [`eCO2`](https://jacdac.github.io/jacdac-docs/services/eco2/), `0x169c9dc6`             | Fabricant |

Le SCD41 mesure vraiment le CO₂, par un procédé optique. D'autres capteurs, moins chers, donnent un « équivalent CO₂ » calculé à partir d'autres gaz : il ne convient pas pour une expérience sur la respiration ou la photosynthèse.

## Étalonnage {#etalonnage}

L'air extérieur contient un peu plus de 400 ppm de CO₂ : il sert de référence. L'étalonnage prévu se fait dehors, par une commande, en laissant d'abord le capteur se stabiliser.

Le capteur sait aussi se corriger tout seul, mais il suppose alors de retrouver régulièrement de l'air frais. Dans une salle rarement aérée, cette correction fausse la mesure : elle pourra être coupée (proposé).

## Point à résoudre : les pointes de courant

En moyenne, le capteur consomme peu. Mais ses pointes dépassent les 100 mA prévus pour toute la chaîne. Le module doit donc contenir une réserve d'énergie et limiter le courant qu'il demande à la carte. Ce montage reste à mesurer sur un prototype.

Le format, l'alimentation et les réglages communs à tous les modules sont sur la page [Modules Jacdac](./index.md#en-commun).

## Voir aussi

- [Capteur de particules fines](./particules.md)
- [Tous les modules Jacdac](./index.md)
