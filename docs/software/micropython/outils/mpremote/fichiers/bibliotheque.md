---
title: Installer une bibliothèque
sidebar_position: 3
description: "Ajouter à la carte un module que le firmware n'a pas."
---

<!-- cspell:ignore activites projets -->

# Installer une bibliothèque

Deux sortes de bibliothèques de la carte ne sont pas dans le firmware : [`jacdac`](/docs/software/micropython/parcours/jacdac#installer), et les pilotes des V1a et V1b. `mip` les télécharge sur l'ordinateur, puis copie leurs fichiers dans `/flash/lib` :

```bash
mpremote mip install github:steamicc/micropython-steami-lib/lib/jacdac
```

![Dans le firmware : la bibliothèque steami, l’écran et les pilotes communs à toutes les cartes, rien à installer. Dans /flash/lib : jacdac, pour les modules Jacdac, et les pilotes apds9960, wsen_hids et wsen_pads, pour les cartes V1a et V1b seulement. Installer MicroPython vide /flash.](/img/diagrams/pratique-bibliotheques.svg)

L'ordinateur doit être connecté à Internet ; la carte, non. `mip` installe de même un paquet de [micropython-lib](https://github.com/micropython/micropython-lib), par son nom : `mpremote mip install nom-du-paquet`.

Comme le reste de `/flash`, ces bibliothèques disparaissent à chaque installation du firmware : les réinstaller ensuite.

## Les pilotes des V1a et V1b

Sur une V1a ou une V1b, les trois pilotes de ses capteurs propres s'installent de la même façon :

```bash
mpremote mip install github:steamicc/micropython-steami-lib/lib/apds9960
mpremote mip install github:steamicc/micropython-steami-lib/lib/wsen-hids
mpremote mip install github:steamicc/micropython-steami-lib/lib/wsen-pads
```

Le chemin GitHub garde le tiret (`wsen-hids`), le dossier installé prend un tiret bas :

```text
Install github:steamicc/micropython-steami-lib/lib/wsen-hids
Installing github:steamicc/micropython-steami-lib/lib/wsen-hids/package.json to /flash/lib
Installing: /flash/lib/wsen_hids/__init__.mpy
Installing: /flash/lib/wsen_hids/const.mpy
Installing: /flash/lib/wsen_hids/device.mpy
Installing: /flash/lib/wsen_hids/exceptions.mpy
Done
```

Chacun arrive dans son propre dossier : `/flash/lib/apds9960`, `/flash/lib/wsen_hids` et `/flash/lib/wsen_pads`, avec quatre fichiers `.mpy` précompilés. `mip` prend ceux de la dernière version de la bibliothèque : [mettre à jour le firmware](/docs/software/micropython/demarrer/installation) d'abord, car un fichier `.mpy` doit venir de la même version que le firmware.

Sans ces pilotes, la bibliothèque `steami` ne s'arrête pas : la console écrit une fois, pour chaque fonction concernée, un message comme celui-ci, et les mesures valent `nan` :

```text
[STeaMi] Humidity: the driver wsen_hids is not on this board. Send the program from https://python.steami.cc to install it. (E21)
```

Le bouton **Essayer sur la carte** du wiki et l'éditeur [STeaMi Python](/docs/software/micropython/outils/steami-python) installent ces pilotes tout seuls, et seulement sur une V1a ou une V1b.
