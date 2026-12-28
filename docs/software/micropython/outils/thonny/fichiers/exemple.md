---
title: Lancer un exemple du wiki
sidebar_position: 2
description: "Un exemple et ses modules d'aide, sans rien oublier."
---

<!-- cspell:ignore activites projets jacdac -->

# Lancer un exemple du wiki

Les programmes des pages du wiki viennent de deux dépôts : les exemples des pilotes, dans [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib), et les programmes en français, dans [micropython-steami-sample](https://github.com/steamicc/micropython-steami-sample). Le bouton **Essayer sur la carte** s'occupe de tout ; avec Thonny, cinq cas se présentent.

## Un exemple en un seul fichier

C'est le cas le plus courant. Copier le code (bouton de copie en haut à droite du bloc), le coller dans un nouvel onglet de Thonny (Ctrl+N), puis **F5**.

## Un exemple avec des modules d'aide

Certains programmes importent un module placé à côté d'eux : `show_lines.py` (consommation, calibrations), `calibration.py`, `servo.py` et `ks4034f.py` (robot), `mesh.py` (scénarios Bluetooth), `xiaomi_ble.py`, ou les dix fichiers de la démo à menus. La page du wiki ne montre que `main.py`. Lancé seul, il s'arrête sur :

```text
ImportError: no module named 'show_lines'
```

Le lien **Dossier**, sous le code de l'exemple, ouvre son dossier dans le dépôt et liste ses fichiers. Pour le lancer :

1. sur la [page du dépôt](https://github.com/steamicc/micropython-steami-sample), cliquer sur le bouton **Code**, puis **Download ZIP**, et décompresser l'archive. Le dossier `micropython-steami-sample-main` contient tous les exemples, un dossier par exemple dans `examples/<thème>/<exemple>/` ;
2. dans la partie **Cet ordinateur** du panneau **Fichiers**, ouvrir le dossier de l'exemple, par exemple `examples/activites/calibration-temperature/` ;
3. sélectionner ses modules d'aide (Ctrl+clic), **sans** `main.py`, puis clic droit et **Téléversement vers /flash** : ils sont copiés à la racine de la carte ;
4. double-cliquer sur `main.py` pour l'ouvrir, puis **F5**.

![L'exemple battery-screen lancé depuis Thonny : show_lines.py, téléversé, apparaît dans /flash à côté de lib et boot.py ; main.py est ouvert dans l'éditeur et la console montre ce qu'il affiche sur une carte sans batterie](/img/software/thonny/exemple-modules.webp)

Les modules d'aide restent sur la carte. Avant de passer à un autre exemple, les supprimer (partie **appareil MicroPython**, clic droit, **Supprimer**) : deux exemples peuvent avoir un module de même nom mais de contenu différent.

Pour que l'exemple démarre seul, enregistrer aussi `main.py` sur la carte (voir [Un programme qui démarre seul](/docs/software/micropython/outils/thonny/premiers-pas#6-installer-le-programme-pour-quil-démarre-seul)).

## Un exemple Jacdac

Les programmes des pages [Jacdac](/docs/software/micropython/parcours/jacdac) demandent le pilote de chaque module, absent du firmware. Installer ces pilotes une fois (voir [Installer une bibliothèque](/docs/software/micropython/outils/thonny/fichiers/bibliotheque)), puis lancer l'exemple comme un fichier seul.

## Un exemple pour V1a ou V1b

Les pilotes des capteurs propres aux V1a et V1b ne sont plus dans le firmware : `apds9960` (lumière, couleur, gestes), `wsen_hids` (humidité) et `wsen_pads` (pression). Sur ces cartes, les installer une fois (voir [Les pilotes des V1a et V1b](/docs/software/micropython/outils/thonny/fichiers/bibliotheque#les-pilotes-des-v1a-et-v1b)), puis lancer l'exemple normalement. Une V1c n'en a pas besoin : elle n'a pas ces capteurs.

## Un exemple qui demande un firmware plus récent

L'en-tête des programmes de micropython-steami-sample donne la version minimale du firmware, par exemple `Firmware STeaMi MicroPython v0.70.0 ou plus récent.` La version installée sur la carte se lit dans la console :

```text
>>> from steami.version import VERSION
>>> VERSION
```

Un firmware trop ancien s'arrête sur un nom qu'il ne connaît pas, avec un message comme `ImportError: can't import name …` ou `AttributeError: … has no attribute …`. Télécharger d'abord les fichiers de la carte sur l'ordinateur (voir [Copier entre l'ordinateur et la carte](/docs/software/micropython/outils/thonny/fichiers#copier-entre-lordinateur-et-la-carte)), [mettre à jour le firmware](/docs/software/micropython/demarrer/installation), puis relancer l'exemple.
