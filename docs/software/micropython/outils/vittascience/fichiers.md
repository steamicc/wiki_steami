---
title: Fichiers et bibliothèques avec Vittascience
sidebar_label: Fichiers et bibliothèques
sidebar_position: 2
description: Avec Vittascience, enregistrer et rouvrir un projet, copier des modules et des données sur la carte STeaMi, lancer un exemple du wiki, installer une bibliothèque, sauvegarder les fichiers de la carte.
---

<!-- cspell:ignore jacdac -->

import TOCInline from '@theme/TOCInline';

# Fichiers et bibliothèques avec Vittascience

Cette page suit la vie d'un projet : son fichier sur l'ordinateur, ses modules et ses bibliothèques sur la carte. Elle suppose connues les étapes de [Premiers pas](./premiers-pas.md).

<TOCInline toc={toc} maxHeadingLevel={2} />

## Enregistrer et rouvrir un projet

Le site n'enregistre rien de lui-même : recharger ou fermer la page perd le programme.

![Le haut de Vittascience en mode code : (1) Ouvrir un projet, le dossier ; (2) Enregistrer le projet, la disquette ; (3) Télécharger .py, dans le menu ouvert à droite de Téléverser, au-dessus de Installer MicroPython et de Télécharger .bin](/img/software/vittascience/enregistrer.webp)

- **Enregistrer le projet** (2) demande un nom, puis télécharge un fichier `.py`. **Télécharger .py** (3), dans le menu à droite de **Téléverser**, fait la même chose.
- **Ouvrir un projet** (1) rouvre ce fichier avec ses blocs et son texte. Il ouvre aussi un fichier Python ordinaire, en mode code. Le programme affiché est remplacé, après une question.

Rien n'est envoyé sur internet. Le début du fichier garde le nom du projet et ses blocs, dans un commentaire ; la suite est le programme :

```text title="serre.py"
"""
Interface: steami
Nom du projet: serre
Description:
Toolbox: vittascience
Mode: code

Blocks: <xml xmlns="https://developers.google.com/blockly/xml">…</xml>
…
"""

from time import sleep
…
```

C'est donc un programme Python comme un autre : il s'ouvre aussi dans [Thonny](../thonny/index.md) ou se lance avec [mpremote](../mpremote/index.md).

## Le panneau Fichiers

Le bouton **Fichiers**, sous la console, montre les fichiers de la carte connectée, dans `/flash` :

![Le panneau Fichiers de la carte : (1) Importer, (2) Nouveau fichier, (3) Nouveau dossier, (4) Renommer, (5) Télécharger, (6) Supprimer ; (7) l'espace utilisé, 4 sur 223 kB ; (8) la liste des fichiers boot.py, main.py et variables_getter.py ; (9) la zone où s'ouvre un fichier](/img/software/blocs/outils-fichiers.webp)

| Pour…                                          | Faire                                                                             |
| ---------------------------------------------- | --------------------------------------------------------------------------------- |
| copier un fichier de l'ordinateur sur la carte | **Importer** (1), ou le glisser sur la liste (8)                                  |
| copier un fichier de la carte sur l'ordinateur | le sélectionner, puis **Télécharger** (5)                                         |
| supprimer un fichier                           | le sélectionner, puis **Supprimer** (6) ; garder `boot.py`, qui sert au démarrage |
| lire ou modifier un fichier                    | double clic sur son nom, puis **Enregistrer le fichier**                          |

![Le fichier main.py ouvert dans le panneau : le programme MicroPython, avec les boutons Enregistrer le fichier et Exécuter en bas](/img/software/blocs/outils-fichier-ouvert.webp)

La page [Les fichiers de la carte](../../../blocs/outils/fichiers.md) détaille chaque bouton.

## Un projet en plusieurs fichiers

L'éditeur ne contient qu'un fichier, envoyé sous le nom `main.py`. Les autres modules vont sur la carte par le panneau **Fichiers**. Par exemple, un module de calcul :

```python norun title="mesure.py"
def moyenne(valeurs):
    return sum(valeurs) / len(valeurs)
```

et le programme qui l'utilise :

```python norun title="main.py"
from time import sleep

from steami import Temperature

from mesure import moyenne

capteur = Temperature()
capteur.begin()

valeurs = []
for i in range(10):
    valeurs.append(capteur.read())
    sleep(0.2)

print("Moyenne :", moyenne(valeurs), "°C")
```

1. Écrire `mesure.py` sur l'ordinateur, puis l'importer sur la carte avec **Importer** (1).
2. Écrire `main.py` dans l'éditeur, puis cliquer sur **Téléverser**.
3. Après une modification de `mesure.py`, l'importer de nouveau, puis téléverser.

Le simulateur ne voit pas les fichiers de la carte : il ne trouve pas ce module. Pour un projet qui grandit, [STeaMi Python](../steami-python/projets.md) range tous les fichiers dans des onglets, et son simulateur les connaît.

## Lancer un exemple du wiki

Le bouton **Ouvrir dans Vittascience** est au-dessus des programmes du wiki :

![Au-dessus d'un programme du wiki, les boutons Essayer sur la carte, Ouvrir dans STeaMi Python et Ouvrir dans Vittascience, puis l'état de la carte](/img/software/vittascience/bouton-wiki.webp)

Il ouvre le programme dans un nouvel onglet, en blocs et en texte. Cliquer sur **Mode code** pour ne garder que le texte :

![L'exemple de la température ouvert dans Vittascience : les blocs à gauche, dont des blocs gris Code non traduit, et le MicroPython à droite](/img/software/vittascience/exemple-ouvert.webp)

Quand l'exemple a des modules d'aide, ils l'accompagnent : le simulateur les connaît, et **Téléverser** les copie sur la carte (voir [Ouvrir dans Vittascience](./index.md#tester-sur-vittascience)).

## Installer une bibliothèque

Presque toutes les bibliothèques de la carte sont déjà dans MicroPython. **Téléverser** installe lui-même les autres dans `/flash/lib` :

- **`jacdac`**, quand le programme l'importe ;
- **les pilotes des V1a et V1b** (`apds9960`, `wsen_hids`, `wsen_pads`), sur ces cartes seulement.

Une autre bibliothèque se copie comme un module, avec le panneau **Fichiers**.

## Sauvegarder les fichiers de la carte

Installer MicroPython efface tout `/flash`, `main.py` et fichiers de mesures compris. Avant, sélectionner les fichiers dans le panneau **Fichiers**, puis cliquer sur **Télécharger**.

## Voir aussi

- [Fichiers de la carte](../../explorer/fichiers/flash.md) : lire et écrire des fichiers depuis un programme
- [Drivers](../../reference/pilotes.md) : les pilotes intégrés au firmware
