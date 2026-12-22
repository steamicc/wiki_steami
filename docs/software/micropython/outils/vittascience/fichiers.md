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

- **Enregistrer le projet**, la disquette en haut à gauche, demande un nom, puis télécharge un fichier `.py`. Le début de ce fichier garde les blocs, dans un commentaire ; la suite est le programme.
- **Ouvrir un projet**, le dossier juste à côté, rouvre ce fichier avec ses blocs et son texte. Il ouvre aussi un fichier Python ordinaire, en mode code. Le programme affiché est remplacé, après une question.

**Télécharger .py**, dans le menu à droite de **Téléverser**, fait la même chose que la disquette. Rien n'est envoyé sur internet. Le fichier est un programme Python comme un autre : il s'ouvre aussi dans [Thonny](../thonny/index.md) ou se lance avec [mpremote](../mpremote/index.md).

## Le panneau Fichiers

Le bouton **Fichiers**, sous la console, montre les fichiers de la carte connectée, dans `/flash` : importer depuis l'ordinateur, créer, renommer, télécharger, supprimer. Un double clic ouvre un fichier pour le modifier. Voir [Les fichiers de la carte](../../../blocs/outils/fichiers.md).

## Un projet en plusieurs fichiers

L'éditeur ne contient qu'un fichier, envoyé sous le nom `main.py`. Pour utiliser un module, par exemple `mesure.py` :

1. écrire `mesure.py` sur l'ordinateur ;
2. l'importer sur la carte avec le panneau **Fichiers** ;
3. l'utiliser dans le programme avec `from mesure import …`, puis cliquer sur **Téléverser**.

Le simulateur ne voit pas les fichiers de la carte : il ne trouve pas ce module. Pour un projet qui grandit, [STeaMi Python](../steami-python/projets.md) range tous les fichiers dans des onglets, et son simulateur les connaît.

## Lancer un exemple du wiki

Le bouton **Ouvrir dans Vittascience**, au-dessus des programmes du wiki, ouvre le programme avec ses modules d'aide : le simulateur les connaît, et **Téléverser** les copie sur la carte (voir [Ouvrir dans Vittascience](./index.md#tester-sur-vittascience)).

## Installer une bibliothèque

Presque toutes les bibliothèques de la carte sont déjà dans MicroPython. **Téléverser** installe lui-même les autres dans `/flash/lib` :

- **`jacdac`**, quand le programme l'importe ;
- **les pilotes des V1a et V1b** (`apds9960`, `wsen_hids`, `wsen_pads`), sur ces cartes seulement.

Une autre bibliothèque se copie comme un module, avec le panneau **Fichiers**.

## Sauvegarder les fichiers de la carte

Installer MicroPython efface tout `/flash`, `main.py` et fichiers de mesures compris. Avant, sélectionner les fichiers dans le panneau **Fichiers**, puis cliquer sur **Télécharger**.

## Voir aussi

- [Fichiers de la carte](../../stockage/fichiers.md) : lire et écrire des fichiers depuis un programme
- [Drivers](../../drivers.md) : les pilotes intégrés au firmware
