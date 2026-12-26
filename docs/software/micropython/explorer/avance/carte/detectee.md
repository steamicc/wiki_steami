---
title: Afficher la carte détectée
sidebar_position: 1
description: 'La release et les composants trouvés.'
---

<!-- cspell:ignore activites projets -->

# Afficher la carte détectée

![Un personnage fait l'appel avec sa liste ; deux répondent en levant la main, le troisième rêve](/img/software/explorer/carte-detectee-banniere.webp)

Pour savoir quelle carte la bibliothèque a reconnue et quels composants répondent, ce programme affiche la release reconnue, d'où vient la réponse, puis l'état de chaque composant :

```python file=.external/micropython-steami-lib/lib/steami/examples/board_info.py

```

Cet exemple est présenté en détail dans [Exemples STEAMI_BOARD](/docs/software/micropython/reference/exemples/steami-board/carte/reconnaitre-la-carte).

## Essayer

[![La release vient du programme s'il l'impose, sinon du code de la zone de configuration, sinon des capteurs qui répondent ; la première ligne le dit entre parenthèses](/img/diagrams/avance-carte-detectee.svg)](pathname:///img/diagrams/avance-carte-detectee.svg)

1. Lancer le programme : la première ligne donne la release. Chercher dans le schéma d'où vient la réponse, d'après le texte entre parenthèses.
2. Lire les lignes suivantes : chaque composant qui répond affiche `OK`.
3. Regarder la ligne `BQ27441`, la jauge de batterie. Elle affiche `OK` si une batterie est branchée. Sans batterie, elle affiche `not responding`, sans que la carte soit en panne.
4. L'écran affiche `not started` : c'est normal, ce programme ne s'en sert pas.

Sur une V1c, batterie branchée, dont la zone de configuration porte le code de révision 131, la console affiche :

```text
[STeaMi] Board V1c (read from the board config, revision 131)
BME280 0x76 OK
ISM330DL 0x6B OK
LIS2MDL 0x1E OK
VL53L1X 0x29 OK
BQ27441 0x55 OK
MCP23009E 0x20 OK
GC9A01 screen not started
```

## Comment ça marche

La première ligne donne la release et la façon dont elle a été trouvée (voir [Comment la carte est reconnue](/docs/software/micropython/explorer/avance/carte#comment-la-carte-est-reconnue)). `Steami.begin()` l'écrit une fois, à la reconnaissance de la carte, et `Steami.print_info()` ne la répète pas, sauf si elle n'a pas pu s'afficher à ce moment (bibliothèque rendue silencieuse par `Steami.set_logger(None)`). Sans code de révision, elle finit par `(detected: BME280 at 0x76, no revision in the board config)` si la zone de configuration existe, et par `(detected: BME280 at 0x76)` si le firmware DAPLink n'en a pas. Les lignes suivantes, écrites par `Steami.print_info()`, listent les composants I²C de cette release avec leur adresse et leur état :

| État             | Signification                                                                                                                                                                                                                                                        |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `OK`             | le composant a répondu et son pilote est prêt                                                                                                                                                                                                                        |
| `not responding` | le composant ne répond pas : absent, mal soudé ou non alimenté                                                                                                                                                                                                       |
| `not tried`      | aucune classe par fonction, ni `Steami.claim()`, ni l'accesseur de ce composant ne l'a encore demandé (voir [Un programme pour toutes les cartes](/docs/software/micropython/explorer/avance/carte/toutes-les-cartes)) ; la reconnaissance de la carte ne compte pas |

La dernière ligne donne l'écran de la release, `GC9A01` sur une V1c, `SSD1327` sur une V1a ou une V1b, suivi de son état : `not started` tant que le programme n'a pas démarré l'écran, `OK`, ou `no memory` si la mémoire manque pour l'image de l'écran. Quand la release est inconnue (message `E01`), cette ligne n'apparaît pas.

Un composant dont la calibration a été appliquée affiche en plus `, calibrated` (voir [Calibrations](/docs/software/micropython/explorer/avance/carte#calibrations)).

L'exemple `board_info.py` demande d'abord chaque composant possible avec `Steami.claim()` : ses lignes affichent donc `OK` ou `not responding`.
