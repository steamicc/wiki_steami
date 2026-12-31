---
title: Lancer un exemple du wiki
sidebar_position: 2
description: "Un exemple et ses modules d'aide, sans rien oublier."
---

<!-- cspell:ignore activites projets jacdac xiaomi -->

# Lancer un exemple du wiki

Les programmes des pages du wiki viennent de deux dépôts : les exemples des pilotes, dans [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib), et les programmes en français, dans [micropython-steami-sample](https://github.com/steamicc/micropython-steami-sample). Le bouton **Essayer sur la carte** s'occupe de tout ; avec mpremote, cinq cas se présentent.

## Un exemple en un seul fichier

C'est le cas le plus courant. Copier le code (bouton de copie en haut à droite du bloc), l'enregistrer sous le nom `main.py` dans un dossier vide, puis, depuis ce dossier :

```bash
mpremote run main.py
```

## Un exemple avec des modules d'aide

Certains programmes importent un module placé à côté d'eux : `show_lines.py` (consommation, calibrations), `calibration.py`, `servo.py` et `ks4034f.py` (robot), `mesh.py` (scénarios Bluetooth), `xiaomi_ble.py`, ou les dix fichiers de la démo à menus. La page du wiki ne montre que `main.py`. Lancé seul, il s'arrête sur :

```text
ImportError: no module named 'show_lines'
```

Le lien **Dossier**, sous le code de l'exemple, ouvre son dossier dans le dépôt et liste ses fichiers. Récupérer le dépôt, une fois pour toutes :

```bash
git clone https://github.com/steamicc/micropython-steami-sample.git
```

Sans git : sur la [page du dépôt](https://github.com/steamicc/micropython-steami-sample), bouton **Code**, puis **Download ZIP**, et décompresser l'archive ; le dossier s'appelle alors `micropython-steami-sample-main`.

Chaque exemple est un dossier autonome, dans `examples/<thème>/<exemple>/`, qui contient tous ses modules. Monter ce dossier : les modules d'aide deviennent importables sans rien copier sur la carte. La plupart des exemples tournent sans fin : les lancer depuis la console, où Ctrl-C les arrête.

![Le dossier battery-screen de l’ordinateur contient main.py et show_lines.py. Avec mpremote mount, la carte lit ce dossier par le câble USB : import main trouve les deux fichiers, sans rien copier sur la carte.](/img/diagrams/pratique-mpremote-mount.svg)

```bash
cd micropython-steami-sample/examples/activites/battery-screen
mpremote soft-reset mount . repl
```

```text
>>> import main
```

Ctrl-C arrête l'exemple, Ctrl-] quitte mpremote (voir [Un programme sans fin avec mount](/docs/software/micropython/outils/mpremote/commandes#un-programme-sans-fin-avec-mount)). Un exemple qui se termine seul se lance aussi d'une commande : `mpremote soft-reset mount . run main.py`.

Pour installer un tel exemple sur la carte, copier `main.py` **et** ses modules (voir [Installer sur la carte](/docs/software/micropython/outils/mpremote/fichiers/projet#installer-sur-la-carte)).

## Un exemple Jacdac

Les programmes des pages [Jacdac](/docs/software/micropython/parcours/jacdac) demandent le pilote de chaque module, absent du firmware. Installer ces pilotes une fois (voir [Installer une bibliothèque](/docs/software/micropython/outils/mpremote/fichiers/bibliotheque)), puis lancer l'exemple comme un fichier seul.

## Un exemple pour V1a ou V1b

Les pilotes des capteurs propres aux V1a et V1b ne sont plus dans le firmware : `apds9960` (lumière, couleur, gestes), `wsen_hids` (humidité) et `wsen_pads` (pression). Sur ces cartes, les installer une fois (voir [Les pilotes des V1a et V1b](/docs/software/micropython/outils/mpremote/fichiers/bibliotheque#les-pilotes-des-v1a-et-v1b)), puis lancer l'exemple normalement. Une V1c n'en a pas besoin : elle n'a pas ces capteurs.

## Un exemple qui demande un firmware plus récent

L'en-tête des programmes de micropython-steami-sample donne la version minimale du firmware, par exemple `Firmware STeaMi MicroPython v0.70.0 ou plus récent.` La version installée sur la carte se lit ainsi :

```bash
mpremote exec "from steami.version import VERSION; print(VERSION)"
```

Un firmware trop ancien s'arrête sur un nom qu'il ne connaît pas, avec un message comme `ImportError: can't import name …` ou `AttributeError: … has no attribute …`. [Mettre à jour le firmware](/docs/software/micropython/demarrer/installation), après avoir [sauvegardé les fichiers de la carte](/docs/software/micropython/outils/mpremote/fichiers/sauvegarder), puis relancer l'exemple.
