---
title: Connecter la carte à mpremote
sidebar_label: Connecter la carte
sidebar_position: 2
description: Trouver le port de la carte STeaMi avec mpremote connect list, et choisir une carte parmi plusieurs par son port ou son numéro de série.
---

<!-- cspell:ignore usbmodem -->

# Connecter la carte à mpremote

[![L'ordinateur et la carte sont reliés par un câble USB de données ; un câble de charge seule ne suffit pas. Avant mpremote, fermer Thonny, déconnecter STeaMi Python ou le wiki, et fermer le moniteur série.](/img/diagrams/mpremote-brancher.svg)](pathname:///img/diagrams/mpremote-brancher.svg)

Brancher la carte avec un câble USB qui transporte les données et fermer tout autre outil qui l'utilise : Thonny, un onglet de STeaMi Python ou du wiki, un moniteur série. Puis lister les ports série :

```bash
mpremote connect list
```

Sur un ordinateur Linux où la carte est branchée sur `/dev/ttyACM4` :

```text
/dev/ttyACM4 08390001066eff565165485067121221a5a5a5a597969908 0d28:0204 Arm STeaMi CMSIS-DAP
/dev/ttyS0 None 0000:0000 None None
/dev/ttyS1 None 0000:0000 None None
```

[![Une ligne de mpremote connect list, de gauche à droite : le port, /dev/ttyACM4, qui peut changer au branchement ; le numéro de série, propre à chaque carte et qui ne change jamais ; l'identifiant USB, 0d28:0204, celui d'une interface DAPLink ; le nom, STeaMi CMSIS-DAP, qui confirme que c'est une STeaMi.](/img/diagrams/mpremote-lire-la-liste.svg)](pathname:///img/diagrams/mpremote-lire-la-liste.svg)

Chaque ligne décrit un port : son nom, le numéro de série de l'appareil, son identifiant USB, puis son fabricant et son nom. Une carte STeaMi a l'identifiant **`0d28:0204`** et le nom **STeaMi CMSIS-DAP**, ceux de son interface DAPLink. Un micro:bit, qui a aussi une interface DAPLink, a le même identifiant : avec plusieurs cartes, seul le numéro de série les distingue à coup sûr. Sous Linux, les lignes `/dev/ttyS…` sans identifiant (`None`) sont les ports série internes de l'ordinateur : les ignorer.

Le nom du port dépend du système :

| Système | Nom du port                                             |
| ------- | ------------------------------------------------------- |
| Linux   | `/dev/ttyACM0`, puis `/dev/ttyACM1`…                    |
| Windows | `COM3`, `COM4`… (voir le Gestionnaire de périphériques) |
| macOS   | `/dev/cu.usbmodem…`                                     |

Avec **une seule carte** branchée, rien d'autre à faire : sans indication, mpremote prend le premier port série USB qu'il trouve.

## Plusieurs cartes branchées

[![Deux cartes, A et B, branchées sur le même ordinateur. mpremote connect suivi du port, /dev/ttyACM0 ou /dev/ttyACM1, choisit une carte, mais le port peut changer. mpremote connect id: suivi du numéro de série désigne toujours la même carte.](/img/diagrams/mpremote-deux-cartes.svg)](pathname:///img/diagrams/mpremote-deux-cartes.svg)

Avec plusieurs cartes, ou une autre carte de développement (micro:bit, Arduino…), préciser laquelle avec `connect`, placé avant la commande :

```bash
mpremote connect /dev/ttyACM1 run bonjour.py
mpremote connect COM4 run bonjour.py
```

Le nom du port peut changer d'un branchement à l'autre. Le **numéro de série**, affiché par `mpremote connect list`, reste celui de la carte : `connect id:` le désigne.

```bash
mpremote connect id:08390001066eff565165485067121221a5a5a5a597969908 run bonjour.py
```

Des raccourcis désignent les premiers ports : `a0` pour `/dev/ttyACM0`, `a1` pour `/dev/ttyACM1`, `c3` pour `COM3`. Par exemple, `mpremote a1 ls` liste les fichiers de la carte branchée sur `/dev/ttyACM1`.

## Voir aussi

- [Premiers pas](./premiers-pas.md) : un premier programme sur la carte
- [Dépannage](./depannage.md) : carte introuvable ou occupée
