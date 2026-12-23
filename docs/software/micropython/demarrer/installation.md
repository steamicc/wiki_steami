---
title: Installation du firmware
sidebar_label: Installation
sidebar_position: 1
description: Installer ou mettre à jour MicroPython sur la carte STeaMi depuis le navigateur ou par glisser-déposer, puis vérifier que la carte répond.
---

# Installation du firmware MicroPython

Le firmware MicroPython est le programme qui permet à la carte STeaMi de lire du Python. Il contient déjà les pilotes de l'écran et des capteurs. Le navigateur suffit pour l'installer et le vérifier.

## Prérequis

- Une carte STeaMi et un câble USB qui transporte les données.
- **Chrome** ou **Edge** sur un ordinateur, pour la méthode 1. La méthode 2 marche avec tout navigateur.
- Sous Linux, une règle `udev` à installer une fois pour la méthode 1 (voir [Linux : accès à la carte](../../preparer/linux-udev.md)).

:::warning Sauvegarder ses fichiers avant d'installer

L'installation efface toute la mémoire flash de la carte, quelle que soit la méthode. Les fichiers enregistrés sur la carte (`main.py`, `boot.py`, bibliothèques copiées dans `lib/`…) sont perdus.

Si la carte a déjà MicroPython, copier d'abord ces fichiers sur l'ordinateur, depuis [STeaMi Python](../outils/steami-python/carte.md#les-fichiers-de-la-carte), avec le panneau **Fichiers** de [Thonny](../outils/thonny/fichiers/index.md#copier-entre-lordinateur-et-la-carte) ou avec [mpremote](../outils/mpremote/commandes.md#copier).

:::

## Méthode 1 : depuis STeaMi Python (recommandée)

L'éditeur en ligne vérifie la carte et installe la bonne version lui-même.

1. Brancher la carte et ouvrir [python.steami.cc](https://python.steami.cc).
2. Dans la barre du haut, choisir **Carte** à la place de **Simulateur**, puis cliquer sur **Essayer**.
3. Dans la fenêtre du navigateur, choisir **STeaMi CMSIS-DAP**, puis **Connexion**.
4. Si la carte n'a pas MicroPython, ou une version trop ancienne, l'éditeur propose de l'installer. Cliquer sur **Installer MicroPython** :

   ![La fenêtre Installer MicroPython : la carte ne semble pas avoir MicroPython, l'installation dure moins d'une minute, elle efface tout ce que contient la carte ; boutons Annuler et Installer MicroPython](/img/software/steami-python/installation.webp)

5. Attendre la fin, moins d'une minute, sans débrancher la carte ni fermer la page. Le programme ouvert dans l'éditeur démarre ensuite sur la carte.

Si rien n'est proposé, la carte est déjà à jour. Le bouton **Essayer sur la carte** des programmes de ce wiki propose la même installation (voir [Premier essai pas à pas](./premier-essai.md)).

## Méthode 2 : glisser-déposer

Cette méthode ne demande ni Chrome ni Edge. Branchée, la carte apparaît sur l'ordinateur comme un disque USB nommé **STEAMI**.

1. Télécharger le fichier `.hex` de la [dernière version](https://github.com/steamicc/micropython-steami-lib/releases/latest).
2. Le glisser sur le disque **STEAMI**.
3. Attendre la fin de la copie : la carte redémarre d'elle-même avec MicroPython.

## Vérifier l'installation

### Avec un programme

Le bouton **Essayer sur la carte** lance ce programme depuis cette page :

```python run
import sys
print(sys.implementation)
print(sys.platform)
```

La console s'ouvre sous le programme et donne la version de MicroPython et le nom de la carte.

### Dans la console de la carte

MicroPython a une console interactive, le **REPL** : la carte exécute chaque ligne dès qu'elle est envoyée, et répond. Son invite est `>>>`.

Sur cette page, après avoir lancé le programme ci-dessus, taper `20 + 22` dans la ligne `>>>` sous sa console, puis appuyer sur Entrée : la carte répond `42` (voir [Taper une commande](../outils/essayer-sur-la-carte.md#taper-une-commande)).

Dans [python.steami.cc](https://python.steami.cc), une fois la carte connectée et le programme arrêté, taper une ligne à côté de `>>>`, sous la console, puis appuyer sur Entrée. La carte calcule et affiche le résultat :

![La console : la commande print('Bonjour') a affiché Bonjour, 20 + 22 a donné 42 ; dans la ligne de commande, une boucle for de deux lignes est prête à partir](/img/software/steami-python/console.webp)

Les touches utiles sont dans [Taper une commande](../outils/steami-python/console.md#taper-une-commande).

Le REPL s'ouvre aussi dans la **Console** de [Thonny](../outils/thonny/index.md), ou dans un terminal avec [mpremote](../outils/mpremote/premiers-pas.md#2-parler-à-la-carte-dans-sa-console) :

```bash
mpremote repl
```

Un seul outil peut parler à la carte à la fois. Avant d'en changer, cliquer sur **Déconnecter** dans le navigateur, fermer Thonny, ou quitter `mpremote` avec `Ctrl+]`.

## Voir aussi

- La même page [en Arduino](../../arduino/demarrer/installation.md) et [en blocs](../../blocs/demarrer/installation.md).
- [Premier essai pas à pas](./premier-essai.md) : lancer un premier programme du wiki sur la carte.
- [STeaMi Python](../outils/steami-python/index.md) : l'éditeur en ligne, avec son simulateur.
- [Préparer une série de cartes](../../preparer/preparer-cartes/index.md) : installer MicroPython sur les cartes d'une classe, l'une après l'autre.
- [Mettre à jour l'interface USB (DAPLink)](../../preparer/mettre-a-jour-daplink.md) : mise à jour du firmware de l'interface USB
- [Dépannage](../../preparer/depannage.md) : les problèmes courants de branchement, de connexion et de mise à jour, classés par symptôme
