---
sidebar_position: 6
title: 'Liaison LoRa (en projet)'
sidebar_label: 'Liaison LoRa'
description: "Fiche du module LoRa Jacdac prévu pour la STeaMi, sur la base du Grove Wio-E5 : portée, réseau LoRaWAN, règles d'émission et consommation."
---

<!-- cspell:ignore LoRaWAN Seeed Wio Things dBm -->

# Liaison LoRa

Envoie de courts messages à plusieurs kilomètres, sans Wi-Fi ni téléphone : station météo au fond d'un jardin, ruche, niveau d'une rivière. Ce module ne mesure rien : il transmet les mesures de la carte.

:::info En projet
Ce module n'est pas encore fabriqué, et sa fiche peut changer. Chaque valeur porte son origine : **décidé**, **proposé** (à valider sur un prototype) ou **fabricant** (lu dans la documentation du composant ou de Jacdac).
:::

[![La STeaMi envoie un message par Jacdac au module LoRa. Une seule puce y réunit le microcontrôleur et la radio, reliée à une antenne. Le message part vers une passerelle LoRaWAN ou vers une autre carte équipée du même module, et une réponse peut revenir.](/img/diagrams/jacdac-projet-lora.svg)](pathname:///img/diagrams/jacdac-projet-lora.svg)

## Caractéristiques

| Caractéristique | Valeur                                                                                                                          | Origine           |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| Base            | [Grove - Wio-E5](https://wiki.seeedstudio.com/Grove_LoRa_E5_New_Version/) de Seeed, modifié pour Jacdac                         | Décidé            |
| Puce            | STM32WLE5JC : microcontrôleur et radio LoRa réunis                                                                              | Fabricant         |
| Bande           | 868 MHz (EU868)                                                                                                                 | Proposé           |
| Portée          | Jusqu'à 10 km en terrain dégagé ; bien moins en ville ou dans un bâtiment                                                       | Fabricant (10 km) |
| Modes           | Réseau LoRaWAN, et liaison directe entre deux cartes                                                                            | Proposé           |
| Consommation    | [111 mA à pleine puissance (22 dBm), 6,7 mA en réception](https://wiki.seeedstudio.com/LoRa-E5_STM32WLE5JC_Module/), sous 3,3 V | Fabricant         |
| Service Jacdac  | Aucun n'existe : à définir                                                                                                      | —                 |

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

- **Courant.** À pleine puissance, l'émission dépasse les 100 mA prévus pour toute la chaîne. Il faut limiter la puissance et prévoir une réserve d'énergie dans le module.
- **Programme.** Le Grove Wio-E5 est vendu avec un programme qui se commande par une liaison série. Il doit être remplacé par un programme qui parle Jacdac.
- **Réglementation.** Changer le programme ou l'antenne d'un appareil radio peut imposer de nouveaux essais de conformité.

Le format, l'alimentation et les réglages communs à tous les modules sont sur la page [Modules Jacdac](./index.md#en-commun).

## Voir aussi

- [Tous les modules Jacdac](./index.md)
