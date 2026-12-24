---
title: 'Démos Jacdac'
sidebar_label: Démos
sidebar_position: 7
description: 'Quatre Pong Jacdac sur la carte STeaMi en Arduino : seul ou à deux, avec des curseurs ou des boutons rotatifs comme manettes.'
---

import DocCardList from '@theme/DocCardList';

<!-- cspell:ignore Jacdac jacdac moities -->

# Démos Jacdac

Ces quatre jeux combinent les modules Jacdac et l'écran rond de la carte. Les modules se branchent dans n'importe quel ordre sur le connecteur Jacdac.

| Démo                                        | Modules                       | En bref                                      |
| ------------------------------------------- | ----------------------------- | -------------------------------------------- |
| [Pong](./pong.md)                           | curseur, anneau, bouton carré | renvoyer la balle sur l'écran rond           |
| [Pong à deux](./pong-duel.md)               | deux curseurs                 | un joueur en haut, un en bas                 |
| [Pong, chacun sa moitié](./pong-moities.md) | deux curseurs                 | défendre une moitié du bord rond             |
| [Pong circulaire](./pong-rond.md)           | deux boutons rotatifs         | des raquettes qui tournent autour de l'écran |

Le kit A ne contient qu'un exemplaire de chaque module : le Pong, chacun sa moitié, demande un second module Slider. Le Pong à deux et le Pong circulaire se jouent aussi avec un curseur et un bouton rotatif. Quand deux modules sont identiques, le croquis demande de bouger chacun d'eux au démarrage, pour savoir lequel est lequel (voir [Plusieurs modules du même type](../plusieurs-modules.md)).

Un module débranché n'arrête pas le croquis : sa raquette attend qu'il soit rebranché (voir [Module absent](../index.md#module-absent)).

## Les pages

<DocCardList />
