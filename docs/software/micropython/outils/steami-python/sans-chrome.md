---
title: Sans Chrome ni Edge
sidebar_position: 12
description: Ce que l'éditeur STeaMi Python sait faire dans Firefox, Safari ou un autre navigateur, et comment lancer quand même un programme sur la carte.
---

# Sans Chrome ni Edge

L'éditeur parle à la carte par WebUSB, que seuls Chrome, Edge et les navigateurs de la même famille connaissent. Dans un autre navigateur, l'état de la carte, en haut à droite, le signale, et les boutons de la carte sont grisés. Le reste de l'éditeur marche.

![Dans Firefox ou Safari, STeaMi Python permet d'écrire, de simuler, d'enregistrer et de partager un programme. La connexion directe à la carte demande Chrome ou Edge. Le fichier enregistré se lance sur la carte avec Thonny ou avec mpremote.](/img/diagrams/accueil-sans-chrome.svg)

Il reste possible :

- d'écrire un programme, de le lancer dans le [simulateur](./simulateur/index.md), de l'enregistrer dans un fichier et de le partager ;
- de télécharger le firmware MicroPython avec **Télécharger le firmware**, pour l'installer en le copiant sur le lecteur **STEAMI** (voir [Installation du firmware](../../demarrer/installation.md)) ;
- de lancer le fichier enregistré avec [Thonny](../thonny/index.md) ou [mpremote](../mpremote/index.md).

## Voir aussi

- [Thonny](../thonny/index.md) : l'éditeur à installer, qui parle à la carte sans passer par le navigateur
- [Éditeurs et outils](../index.md) : comparer les quatre outils
