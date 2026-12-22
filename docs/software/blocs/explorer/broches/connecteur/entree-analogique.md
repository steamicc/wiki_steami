---
title: Entrée analogique
sidebar_position: 3
description: "Lire une tension, par exemple celle d'un potentiomètre."
---

<!-- cspell:ignore activites projets -->

# Entrée analogique

Ce programme écrit chaque seconde dans la console la tension de la broche P0, en volts. Le bloc **lire la broche analogique …** donne une valeur de 0 à 4095, et **convertir … sur 12 bits en tension** la change en volts (le choix **16** bits sert aux valeurs de 0 à 65535) :

<Blocs sample="io/entree-analogique" alt="Programme en blocs : répéter indéfiniment, écrire dans la console convertir lire la broche analogique P0 sur 12 bits en tension, attendre 1 seconde" />

Une broche qui n'est reliée à rien donne une valeur qui flotte, autour de 1 V sur la carte d'essai.
