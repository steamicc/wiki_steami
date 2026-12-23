---
title: Pads
sidebar_position: 3
description: Utiliser les pads P24, P25, P28 et P29 de la carte STeaMi avec les blocs.
---

Les pads P24, P25, P28 et P29 se règlent en entrée, avec ou sans tirage vers le haut, ou en sortie. Ce programme lit P24 en entrée avec tirage haut : il vaut 1, et 0 quand le pad est relié à la masse (GND).

<Blocs sample="io/pads" alt="Programme en blocs : au démarrage, configurer la broche P24 en entrée avec résistance de tirage ; répéter indéfiniment, écrire dans la console lire l'état de la broche P24, attendre 1 seconde" />

## Les pads avec le pilote `mcp23009e` {#les-pads-avec-le-driver-mcp23009e}

Le pilote de l'expandeur pilote les mêmes pads comme des broches, sans bloc : voir [Les pads avec le pilote `mcp23009e`](/docs/software/micropython/explorer/led-boutons/pads#les-pads-avec-le-driver-mcp23009e).
