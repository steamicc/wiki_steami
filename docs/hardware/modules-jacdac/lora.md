---
sidebar_position: 6
title: 'Liaison LoRa (en projet)'
sidebar_label: 'Liaison LoRa'
description: "Fiche du module LoRa Jacdac prévu pour la STeaMi, sur la base du Grove Wio-E5 : portée, réseau LoRaWAN, règles d'émission et consommation."
---

<!-- cspell:ignore LoRaWAN Seeed Wio Things dBm -->

# Liaison LoRa

Envoie de courts messages à plusieurs kilomètres, sans Wi-Fi ni téléphone : station météo au fond d'un jardin, ruche, niveau d'une rivière. Ce module ne mesure rien : il transmet les mesures de la carte.

:::info Travail en cours
Ce module est en projet : son programme et son câble ne sont pas encore faits, et sa fiche peut changer. Chaque valeur porte son origine : **décidé**, **proposé** (à valider sur un prototype) ou **fabricant** (lu dans la documentation du composant ou de Jacdac).
:::

[![La STeaMi envoie un message par Jacdac au module LoRa. Une seule puce y réunit le microcontrôleur et la radio, reliée à une antenne. Le message part vers une passerelle LoRaWAN ou vers une autre carte équipée du même module, et une réponse peut revenir.](/img/diagrams/jacdac-projet-lora.svg)](pathname:///img/diagrams/jacdac-projet-lora.svg)

## Caractéristiques

| Caractéristique | Valeur                                                                                                                          | Origine           |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| Base            | Carte [Grove - Wio-E5](https://wiki.seeedstudio.com/Grove_LoRa_E5_New_Version/) de Seeed, avec un nouveau programme             | Décidé            |
| Raccordement    | Câble adaptateur Grove vers Jacdac, à fabriquer                                                                                 | Décidé            |
| Puce            | STM32WLE5JC : microcontrôleur et radio LoRa réunis                                                                              | Fabricant         |
| Bande           | 868 MHz (EU868)                                                                                                                 | Proposé           |
| Portée          | Jusqu'à 10 km en terrain dégagé ; bien moins en ville ou dans un bâtiment                                                       | Fabricant (10 km) |
| Modes           | Réseau LoRaWAN, et liaison directe entre deux cartes                                                                            | Proposé           |
| Consommation    | [111 mA à pleine puissance (22 dBm), 6,7 mA en réception](https://wiki.seeedstudio.com/LoRa-E5_STM32WLE5JC_Module/), sous 3,3 V | Fabricant         |
| Service Jacdac  | Aucun n'existe : à définir                                                                                                      | —                 |

## Le câble Grove vers Jacdac {#cable}

La ligne Jacdac n'a besoin que de trois fils. D'après le [schéma de la carte Grove](https://files.seeedstudio.com/products/113020091/Grove%20-%20LoRa%20-E5%20v1.0.pdf), le câble serait le suivant (proposé) :

| Broche du connecteur Grove | Signal de la carte Grove | Côté Jacdac  |
| -------------------------- | ------------------------ | ------------ |
| 1                          | TX (broche PB6)          | Données      |
| 2                          | RX (broche PB7)          | Non relié    |
| 3                          | VCC                      | Alimentation |
| 4                          | GND                      | Masse        |

La puce peut émettre et recevoir sur sa seule broche TX, comme le demande Jacdac. La carte Grove n'a qu'un connecteur : elle se place au bout de la chaîne.

## LoRa et LoRaWAN

- **LoRa** est la radio : elle porte loin, mais transmet lentement. Un message contient quelques dizaines d'octets, pas une image ni du son.
- **LoRaWAN** est un réseau qui l'utilise. Des passerelles reçoivent les messages et les transmettent par Internet. Il faut donc une passerelle à portée : celle de l'établissement, ou celle d'un réseau partagé comme The Things Network.
- **Entre deux cartes**, aucune passerelle n'est nécessaire, mais chacune doit avoir son module.

## Parler peu {#temps-emission}

La bande de 868 MHz est partagée par beaucoup d'appareils. Sur les canaux courants, un appareil n'a le droit d'émettre que [1 % du temps](https://www.thethingsnetwork.org/docs/lorawan/duty-cycle/), et The Things Network limite chaque appareil à 30 secondes d'émission par jour.

Un relevé toutes les quinze minutes convient ; un relevé par seconde est impossible. Le module devra refuser d'émettre trop souvent et dire quand réessayer (proposé).

## Protéger les clés

Un appareil rejoint un réseau LoRaWAN avec une clé secrète. Elle sera gardée dans le module et ne pourra pas être relue (proposé), car les messages Jacdac ne sont pas chiffrés. Ne jamais la publier avec un programme.

## Points à résoudre

- **Vitesse du câble.** Entre la puce et le connecteur Grove, la carte porte un adaptateur de niveau prévu pour une liaison lente : un transistor et une résistance de 10 kΩ vers l'alimentation. Il risque de déformer les signaux Jacdac, à 1 Mbit/s, et tire la ligne vers 5 V au lieu de 3,3 V. Un essai à l'oscilloscope dira si le câble suffit ; sinon, il faudra contourner ce transistor et retirer sa résistance.
- **Courant.** À pleine puissance, l'émission dépasse les 100 mA prévus pour toute la chaîne. Le programme doit limiter la puissance ; un module d'alimentation, comme le Power du kit B, peut aussi être nécessaire.
- **Programme.** La carte Grove est vendue avec un programme qui se commande par une liaison série. Le remplacer par un programme qui parle Jacdac demande une sonde de programmation, et l'opération est définitive : le programme d'origine ne peut pas être remis.
- **Réglementation.** Changer le programme d'un appareil radio peut imposer de nouveaux essais de conformité.

Le format, l'alimentation et les réglages communs à tous les modules sont sur la page [Modules Jacdac](./index.md#en-commun).

## Voir aussi

- [Tous les modules Jacdac](./index.md)
