---
title: mpremote
sidebar_position: 3
description: Piloter une carte STeaMi sous MicroPython depuis un terminal avec mpremote, l'outil officiel de MicroPython. Installation, connexion à la carte, choix d'une carte parmi plusieurs.
---

<!-- cspell:ignore usbmodem pipx devs uucp -->

import TOCInline from '@theme/TOCInline';

# mpremote

[mpremote](https://docs.micropython.org/en/latest/reference/mpremote.html) est l'outil officiel de MicroPython pour piloter une carte depuis un **terminal**. Une commande suffit pour lancer un programme de l'ordinateur sur la carte, copier un fichier, lister ce que la carte contient ou ouvrir sa console Python.

```bash
mpremote run bonjour.py
```

Les pages de cette catégorie :

1. [Premiers pas](./premiers-pas.md) : un premier programme, puis une mesure des capteurs, en dix minutes ;
2. [Les commandes](./commandes.md) : chaque commande, avec ce qu'elle affiche et ce qu'elle laisse sur la carte ;
3. [Fichiers et bibliothèques](./fichiers/index.md) : lancer n'importe quel exemple du wiki, installer un programme qui démarre seul, organiser un projet en plusieurs fichiers, modifier un pilote ;
4. [Dépannage](./depannage.md) : carte introuvable ou occupée, programme qui ne rend pas la main.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Quand choisir mpremote

| Outil                                      | Pour qui, pour quoi                                                                                                                                     |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [STeaMi Python](../steami-python/index.md) | débuter, en classe, essayer sans carte : rien à installer, simulateur, exemples, courbes ; Chrome ou Edge pour parler à la carte                        |
| [Thonny](../thonny/index.md)               | un éditeur installé sur l'ordinateur, qui marche hors ligne et avec tout navigateur, la console et les fichiers de la carte à côté du code              |
| **mpremote**                               | travailler dans son propre éditeur de code (VS Code, Vim…) et lancer d'une commande dans un terminal ; automatiser                                      |
| [Vittascience](../vittascience/index.md)   | passer des blocs au texte et inversement : le même programme dans les deux formes, rien à installer, simulateur ; Chrome ou Edge pour parler à la carte |

mpremote convient quand le programme vit dans des fichiers de l'ordinateur, que l'on modifie dans son éditeur habituel et que l'on lance d'une commande. Il sert aussi dans les scripts : la bibliothèque [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib) l'utilise pour lancer ses exemples et ses tests sur la carte.

## Installer mpremote

mpremote est un programme Python : il faut [Python 3](https://www.python.org/downloads/) sur l'ordinateur. Dans un terminal :

```bash
pip install mpremote
```

Sur un système qui refuse `pip install` hors d'un environnement virtuel (Debian, Ubuntu récents), installer plutôt avec [pipx](https://pipx.pypa.io/) ou [uv](https://docs.astral.sh/uv/), qui mettent la commande `mpremote` à disposition sans toucher au Python du système :

```bash
pipx install mpremote
```

Vérifier l'installation :

```bash
mpremote version
```

```text
mpremote 1.29.0
```

Le numéro dépend de la version installée. Pour mettre à jour : `pip install --upgrade mpremote`, ou `pipx upgrade mpremote`.

Sous **Linux**, le port série appartient au groupe `dialout` (Debian, Ubuntu, Fedora) ou `uucp` (Arch Linux). Ajouter l'utilisateur à ce groupe, une seule fois, puis rouvrir la session (voir [Linux : accès à la carte](../../../preparer/linux-udev.md#le-port-série)) :

```bash
sudo usermod -aG dialout $USER
```

## Connecter la carte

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

Chaque ligne décrit un port : son nom, le numéro de série de l'appareil, son identifiant USB, puis son fabricant et son nom. Une carte STeaMi a l'identifiant **`0d28:0204`** et le nom **STeaMi CMSIS-DAP**, ceux de son interface DAPLink. Un micro:bit, qui a aussi une interface DAPLink, a le même identifiant : avec plusieurs cartes, seul le numéro de série les distingue à coup sûr. Sous Linux, les lignes `/dev/ttyS…` sans identifiant (`None`) sont les ports série internes de l'ordinateur : les ignorer.

Le nom du port dépend du système :

| Système | Nom du port                                             |
| ------- | ------------------------------------------------------- |
| Linux   | `/dev/ttyACM0`, puis `/dev/ttyACM1`…                    |
| Windows | `COM3`, `COM4`… (voir le Gestionnaire de périphériques) |
| macOS   | `/dev/cu.usbmodem…`                                     |

Avec **une seule carte** branchée, rien d'autre à faire : sans indication, mpremote prend le premier port série USB qu'il trouve.

### Plusieurs cartes branchées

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

## Comment mpremote parle à la carte

[![Le chemin d'une commande mpremote : dans un terminal de l'ordinateur, mpremote envoie la commande par le câble USB au port série de l'interface DAPLink de la carte (STM32F103), nommé /dev/ttyACM0, COM3 ou /dev/cu.usbmodem selon le système, qui la transmet à MicroPython sur le STM32WB55 ; la réponse revient par le même chemin. Un seul programme à la fois peut ouvrir le port série : mpremote, Thonny, l'éditeur STeaMi Python ou un moniteur série](/img/diagrams/mpremote-liaison.svg)](pathname:///img/diagrams/mpremote-liaison.svg)

La carte branchée en USB présente à l'ordinateur un **port série**, fourni par son interface DAPLink (voir [Interface USB](../../../reference/daplink/index.md)). MicroPython y attend des commandes : c'est la même console que celle de l'éditeur STeaMi Python ou de Thonny. mpremote ouvre ce port, envoie la commande, affiche la réponse, puis referme le port.

Le port n'accepte qu'un programme à la fois. Avant d'utiliser mpremote, fermer Thonny, cliquer sur **Déconnecter** dans STeaMi Python ou dans le wiki, et fermer tout moniteur série.

## Ce que mpremote fait au programme de la carte

[![Ce que mpremote fait au programme de la carte : main.py tourne, lancé à la mise sous tension ; à la première commande, mpremote l'interrompt comme Ctrl-C, puis redémarre MicroPython à chaud ; il exécute ses commandes sans relancer main.py ; à la fin, la carte attend dans la console, sans programme. Le bouton Reset ou mpremote reset relancent main.py. mpremote repl, seul, n'interrompt rien : il affiche ce que le programme écrit](/img/diagrams/mpremote-connexion.svg)](pathname:///img/diagrams/mpremote-connexion.svg)

Avant sa première commande, mpremote **interrompt le programme** qui tourne sur la carte, son `main.py` par exemple, puis **redémarre MicroPython à chaud** : les variables et les objets du programme précédent disparaissent, comme les fichiers ouverts. Ce redémarrage ne relance pas `main.py`. Quand mpremote a fini, la carte reste dans sa console, sans programme : appuyer sur **Reset**, ou lancer `mpremote reset`, pour que `main.py` reparte.

`mpremote repl` fait exception : il ouvre la console sans rien interrompre, et affiche ce que le programme en cours écrit avec `print()`.

## Voir aussi

- [Premiers pas](./premiers-pas.md), pour commencer
- [STeaMi Python](../steami-python/index.md), [Thonny](../thonny/index.md) et [Vittascience](../vittascience/index.md), les autres façons de programmer la carte en MicroPython
- [Documentation officielle de mpremote](https://docs.micropython.org/en/latest/reference/mpremote.html), en anglais : toutes les options
