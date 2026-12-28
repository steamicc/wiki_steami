---
title: Installer une bibliothèque
sidebar_position: 3
description: "Ajouter à la carte un module que le firmware n'a pas."
---

<!-- cspell:ignore activites projets -->

# Installer une bibliothèque

Presque toutes les bibliothèques de la carte sont déjà dans MicroPython. **Téléverser** installe lui-même les autres dans `/flash/lib` :

- **`jacdac`**, quand le programme l'importe ;
- **les pilotes des V1a et V1b** (`apds9960`, `wsen_hids`, `wsen_pads`), sur ces cartes seulement.

![Dans le firmware : la bibliothèque steami, l’écran et les pilotes communs à toutes les cartes, rien à installer. Dans /flash/lib : un fichier jacdac_… par module Jacdac, et les pilotes apds9960, wsen_hids et wsen_pads, pour les cartes V1a et V1b seulement. Installer MicroPython vide /flash.](/img/diagrams/pratique-bibliotheques.svg)

Une autre bibliothèque se copie comme un module, avec le panneau **Fichiers** (voir [Le panneau Fichiers](/docs/software/micropython/outils/vittascience/fichiers#le-panneau-fichiers)).
