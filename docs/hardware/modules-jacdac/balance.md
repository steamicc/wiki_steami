---
sidebar_position: 4
title: 'Balance (en projet)'
sidebar_label: 'Balance'
description: 'Fiche de la balance Jacdac prévue pour la STeaMi : étendue, tare, étalonnage et variante pour les petites masses.'
---

# Balance

Mesure la masse d'un objet posé sur un plateau : masse volumique, évaporation, croissance d'une plante, réaction chimique.

:::info Travail en cours
Ce module est en projet : il n'est pas encore fabriqué, et sa fiche peut changer. Chaque valeur porte son origine : **décidé**, **proposé** (à valider sur un prototype) ou **fabricant** (lu dans la documentation du composant ou de Jacdac).
:::

[![Le poids de l'objet déforme une cellule de charge sous le plateau. Un convertisseur mesure cette déformation, le microcontrôleur du module en tire une masse et l'envoie à la STeaMi par Jacdac.](/img/diagrams/jacdac-projet-balance.svg)](pathname:///img/diagrams/jacdac-projet-balance.svg)

## Caractéristiques

| Caractéristique    | Valeur                                                                                    | Origine   |
| ------------------ | ----------------------------------------------------------------------------------------- | --------- |
| Étendue            | 0 à 5 kg ; variante de 0 à 500 g pour la chimie                                           | Proposé   |
| Résolution         | 1 g                                                                                       | Proposé   |
| Exactitude         | 0,2 % de l'étendue après étalonnage, soit 10 g sur 5 kg                                   | Proposé   |
| Cadence            | 10 mesures par seconde                                                                    | Proposé   |
| Composant envisagé | Cellule de charge et convertisseur HX711                                                  | Proposé   |
| Mécanique          | Plateau, et butée contre la surcharge                                                     | Proposé   |
| Service Jacdac     | [`weightScale`](https://jacdac.github.io/jacdac-docs/services/weightscale/), `0x1f4d5040` | Fabricant |

## Utilisation prévue

1. Poser le récipient vide, puis demander la **tare** : la balance repart de zéro.
2. Ajouter l'objet ou le liquide à peser.
3. Pour l'**étalonnage**, poser une masse connue et donner sa valeur au module.

La tare et l'étalonnage font déjà partie du service Jacdac.

## Mesurer une force

Avec un crochet à la place du plateau, le même module pourrait servir de dynamomètre, jusqu'à 50 N environ. Cette variante est à l'étude.

Le format, l'alimentation et les réglages communs à tous les modules sont sur la page [Modules Jacdac](./index.md#en-commun).

## Voir aussi

- [Tous les modules Jacdac](./index.md)
