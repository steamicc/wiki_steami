---
title: Pads
sidebar_position: 3
description: Utiliser les pads P24, P25, P28 et P29 de la carte STeaMi avec les blocs.
---

![Un personnage tient un câble à pinces crocodile entre deux grands anneaux dorés](/img/software/explorer/pads-banniere.webp)

Les pads P24, P25, P28 et P29 se règlent en entrée, avec ou sans tirage vers le haut, ou en sortie.

<MakeCode>

MakeCode les appelle des **pastilles** : leurs blocs sont dans la catégorie **Pastilles**. **la pastille … touche GND** répond vrai ou faux, et **quand la pastille … touche GND** lance des blocs au moment du contact. En sortie, **écrire 0 sur la pastille …** la relie à GND, et **écrire 1** la relâche.

</MakeCode>

Ce programme lit P24 en entrée avec tirage haut : il vaut 1, et 0 quand le pad est relié à la masse (GND).

<Blocs sample="io/pads" alt="Programme en blocs : au démarrage, configurer la broche P24 en entrée avec résistance de tirage ; répéter indéfiniment, écrire dans la console lire l'état de la broche P24, attendre 1 seconde" />

## Essayer

[![Un fil à pinces crocodile de P24 au pad GND de gauche : P24 vaut 1 sans le fil, 0 avec](/img/diagrams/commandes-pads.svg)](pathname:///img/diagrams/commandes-pads.svg)

1. Lancer le programme sans rien brancher : la console écrit `1` chaque seconde.
2. Accrocher une pince d'un fil crocodile à P24, et toucher le pad GND de gauche avec l'autre : la ligne suivante écrit `0`. Ne jamais relier 3V3 et GND, ni avec un fil, ni avec une pince : c'est un court-circuit.
3. Retirer la pince de GND : `1` revient.

## Les pads avec le pilote `mcp23009e` {#les-pads-avec-le-driver-mcp23009e}

Le pilote de l'expandeur pilote les mêmes pads comme des broches, sans bloc : voir [Les pads avec le pilote `mcp23009e`](/docs/software/micropython/explorer/led-boutons/pads#les-pads-avec-le-driver-mcp23009e).
