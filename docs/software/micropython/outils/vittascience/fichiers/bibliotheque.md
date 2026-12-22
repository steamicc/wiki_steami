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

Une autre bibliothèque se copie comme un module, avec le panneau **Fichiers** (voir [Le panneau Fichiers](/docs/software/micropython/outils/vittascience/fichiers#le-panneau-fichiers)).
