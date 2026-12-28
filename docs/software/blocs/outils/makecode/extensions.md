---
title: Les extensions
sidebar_position: 8
description: 'Ajouter à MakeCode les blocs des modules Jacdac branchés sur la carte STeaMi.'
---

<!-- cspell:ignore jacdac -->

# Les extensions

Une extension ajoute des blocs à un projet. Celles de la carte STeaMi servent aux **modules Jacdac** : bouton, potentiomètre, servomoteur, ruban de LED, capteurs… Un module se branche sur le connecteur Jacdac de la carte, sans soudure.

## Ajouter une extension

1. Cliquer sur **Extensions**, en bas des catégories (ou la roue dentée, puis **Extensions**).
2. Choisir l'extension du module, par exemple **jacdac-button** pour un bouton.

![La page Extensions : jacdac, jacdac-accelerometer, jacdac-button, jacdac-distance, jacdac-explorer, jacdac-humidity…](/img/software/makecode/extensions.webp)

La catégorie **Modules** apparaît, avec les blocs du module, en anglais :

![La catégorie Modules et les blocs du bouton Jacdac](/img/software/makecode/modules.webp)

L'extension n'est ajoutée qu'au projet ouvert. Un projet peut en contenir plusieurs, une par sorte de module.

## Quelle extension pour quel module ?

| Extension                                                                | Module                                          |
| ------------------------------------------------------------------------ | ----------------------------------------------- |
| `jacdac-button`, `jacdac-potentiometer`, `jacdac-rotary-encoder`         | bouton, potentiomètre, bouton rotatif           |
| `jacdac-led`, `jacdac-led-strip`                                         | LED, ruban de LED                               |
| `jacdac-servo`, `jacdac-relay`, `jacdac-vibration-motor`                 | servomoteur, relais, vibreur                    |
| `jacdac-temperature`, `jacdac-humidity`, `jacdac-soil-moisture`          | température, humidité de l'air, humidité du sol |
| `jacdac-light-level`, `jacdac-reflected-light`                           | lumière ambiante, lumière réfléchie             |
| `jacdac-distance`, `jacdac-accelerometer`, `jacdac-magnetic-field-level` | distance, mouvement, aimant                     |

## Voir les modules sans programmer

Le programme [Voir ses modules Jacdac sur l'écran](../../parcours/jacdac/index.md) reconnaît tous les modules branchés et affiche leurs mesures. L'extension `jacdac-explorer` ajoute son unique bloc à un projet.

## Essayer sans module

Quand un projet utilise une extension Jacdac, un second panneau s'ouvre sous la carte simulée, pour y ajouter des modules simulés. Il est en anglais.

## Les autres extensions

MakeCode propose aussi d'importer une extension par son adresse. Celles écrites pour la carte micro:bit s'appuient sur son matériel et ne conviennent en général pas à la carte STeaMi.

## Voir aussi

- [Voir ses modules Jacdac sur l'écran](../../parcours/jacdac/index.md)
- [Le connecteur Jacdac](../../../micropython/explorer/broches/uart.md#connecteur-jacdac-usart1)
