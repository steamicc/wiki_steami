---
title: Entrée analogique
sidebar_position: 3
description: "Lire une tension, par exemple celle d'un potentiomètre."
---

<!-- cspell:ignore activites projets -->

# Entrée analogique

![Un personnage tourne un gros bouton ; le niveau monte dans une éprouvette graduée](/img/software/explorer/broches-entree-analogique-banniere.webp)

<Vittascience>

Ce programme écrit chaque seconde dans la console la tension de la broche P0, en volts. Le bloc **lire la broche analogique …** donne une valeur de 0 à 4095, et **convertir … sur 12 bits en tension** la change en volts (le choix **16** bits sert aux valeurs de 0 à 65535) :

</Vittascience>

<MakeCode>

Ce programme écrit chaque seconde dans la console la tension de la broche P0, en volts. Le bloc **valeur analogique de la broche …** donne une valeur de 0 (0 V) à 1023 (3,3 V), et un calcul la change en volts. Six broches mesurent une tension : P0, P1, P2, P3, P4 et P10.

</MakeCode>

<Blocs sample="io/entree-analogique" alt="Programme en blocs : répéter indéfiniment, lire la broche analogique P0, convertir la valeur en volts et l'écrire dans la console, attendre 1 seconde" />

## Essayer

La tension sur une broche ne doit jamais dépasser 3,3 V : alimenter le potentiomètre avec 3V3, jamais avec du 5 V.

[![Un potentiomètre de 10 kΩ entre 3V3 et GND, son curseur sur P0 : du côté de GND, environ 0 V ; au milieu, environ 1,65 V ; du côté de 3V3, environ 3,3 V](/img/diagrams/broches-entree-analogique-blocs.svg)](pathname:///img/diagrams/broches-entree-analogique-blocs.svg)

1. Carte débranchée (câble USB, et batterie si elle est branchée), relier une patte du bord du potentiomètre à 3V3, l'autre patte du bord à GND, et la patte du milieu, le curseur, à P0. Placer le bouton vers le milieu. Vérifier qu'aucun fil ne relie 3V3 directement à GND, puis brancher la carte.
2. Lancer le programme : la console écrit une tension chaque seconde, sans s'arrêter.
3. Tourner lentement le bouton d'un bout à l'autre : la tension va d'environ 0 V à environ 3,3 V. Vers le milieu, elle est proche de 1,65 V. Si la valeur baisse au lieu de monter, tourner dans l'autre sens.
4. Débrancher la carte, retirer le potentiomètre et relier P0 à GND par un seul fil, puis relancer : la tension est proche de 0 V. Déplacer ce fil, carte débranchée, de GND à 3V3 : elle est proche de 3,3 V.
5. Débrancher la carte, retirer le fil, puis relancer : une broche qui n'est reliée à rien donne une valeur qui flotte, autour de 1 V sur la carte d'essai.
