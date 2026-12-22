---
title: Installer une bibliothèque
sidebar_position: 3
description: "Ajouter à la carte un module que le firmware n'a pas."
---

<!-- cspell:ignore activites projets -->

# Installer une bibliothèque

Le firmware contient déjà le paquet `steami` et les pilotes des capteurs de la V1c. Deux sortes de bibliothèques s'installent à part : **Jacdac**, pour les modules KittenBot, et les [pilotes des V1a et V1b](#les-pilotes-des-v1a-et-v1b). Pour Jacdac :

1. télécharger les fichiers `jacdac*.mpy` depuis la [dernière release de micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/releases/latest) ;
2. sur la carte, créer le dossier `lib` s'il n'existe pas ;
3. y téléverser les fichiers `jacdac*.mpy`.

Le détail est sur la page [Jacdac](/docs/software/micropython/parcours/jacdac#installer). Installer le firmware efface la bibliothèque : la réinstaller ensuite.

## Les pilotes des V1a et V1b

Sur une V1a ou une V1b, trois pilotes sont à installer : `apds9960` (lumière, couleur, gestes), `wsen_hids` (humidité) et `wsen_pads` (pression). Chacun est un dossier de quatre fichiers `.mpy`, dans `/flash/lib` :

```text
lib
├── apds9960
│   ├── __init__.mpy
│   ├── const.mpy
│   ├── device.mpy
│   └── exceptions.mpy
├── wsen_hids
│   └── … (les quatre mêmes noms)
└── wsen_pads
    └── … (les quatre mêmes noms)
```

1. [Mettre à jour le firmware](/docs/software/micropython/demarrer/installation) : les fichiers `.mpy` doivent venir de la même version que lui.
2. Depuis la [dernière release de micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/releases/latest), télécharger les douze fichiers `apds9960.*.mpy`, `wsen_hids.*.mpy` et `wsen_pads.*.mpy`. Leur nom porte celui du dossier : `wsen_pads.device.mpy` doit devenir `device.mpy`, dans un dossier `wsen_pads`.
3. Sur l'ordinateur, ranger et renommer les fichiers comme dans l'arbre ci-dessus : un dossier `apds9960`, un dossier `wsen_hids` et un dossier `wsen_pads`, chacun avec ses quatre fichiers.
4. Dans la partie **appareil MicroPython**, créer le dossier `lib` s'il n'existe pas, puis l'ouvrir d'un double-clic : le chemin affiché devient `/ flash / lib`. Thonny téléverse toujours vers le dossier ouvert côté carte.
5. Dans la partie **Cet ordinateur**, clic droit sur un des trois dossiers, puis **Téléversement vers /flash/lib**. Thonny copie le dossier entier, avec ses fichiers ; une fenêtre non traduite, « Uploading 5 items to /flash/lib », dure quelques secondes. Recommencer pour les deux autres dossiers.

![Le menu du clic droit sur le dossier wsen_pads de l'ordinateur, avec la commande Téléversement vers /flash/lib ; côté carte, le dossier /flash/lib contient déjà apds9960 et wsen_hids](/img/software/thonny/televerser-pilote.webp)

**Téléversement vers** copie de l'ordinateur vers la carte ; **Téléchargement vers**, dans le menu d'un fichier de la carte, copie dans l'autre sens. Le chemin qui suit dit où va la copie.

Le plus simple reste d'envoyer une fois un programme avec le bouton **Essayer sur la carte** du wiki ou l'éditeur [STeaMi Python](/docs/software/micropython/outils/steami-python) : ils installent ces pilotes tout seuls, et seulement sur une V1a ou une V1b. En ligne de commande, `mpremote mip install` le fait aussi (voir [Les pilotes des V1a et V1b avec mpremote](/docs/software/micropython/outils/mpremote/fichiers/bibliotheque#les-pilotes-des-v1a-et-v1b)).

Sans ces pilotes, la bibliothèque `steami` ne s'arrête pas : la console écrit une fois, pour chaque fonction concernée, un message qui se termine par `the driver … is not on this board. Send the program from https://python.steami.cc to install it. (E21)`, et les mesures valent `nan`. Installer le firmware efface ces pilotes : les réinstaller ensuite.

## Les paquets de Thonny

Le menu **Outils › Gérer les paquets** de Thonny installe des paquets publiés sur PyPI : il ne sert pas pour la carte STeaMi, dont les bibliothèques sont dans le firmware ou dans les releases de micropython-steami-lib.
