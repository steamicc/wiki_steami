---
title: Fichiers et bibliothèques avec Thonny
sidebar_label: Fichiers et bibliothèques
sidebar_position: 2
description: Gérer les fichiers de la carte STeaMi avec Thonny, copier entre l'ordinateur et la carte, organiser un projet en plusieurs fichiers, installer la bibliothèque Jacdac et essayer un pilote modifié.
---

<!-- cspell:ignore jacdac Téléversement enregister -->

import TOCInline from '@theme/TOCInline';

# Fichiers et bibliothèques avec Thonny

<TOCInline toc={toc} maxHeadingLevel={2} />

## Le panneau Fichiers

Le panneau **Fichiers** s'ouvre par **Affichage › Fichiers**. Il a deux parties :

- en haut, **Cet ordinateur** : un dossier de l'ordinateur, choisi en cliquant sur son chemin ;
- en bas, **appareil MicroPython** : la mémoire `/flash` de la carte, 240 Ko où MicroPython garde les fichiers (voir [Fichiers sur la carte](../../stockage/fichiers.md)).

<!-- CAPTURE-BANC: T2, panneau Fichiers avec les deux parties -->

Une carte qui sort de l'installation de MicroPython contient seulement `boot.py`, créé par MicroPython : il prépare la carte, ne pas le modifier. Les pilotes des composants et le paquet `steami` n'apparaissent pas : ils sont figés dans le firmware, pas dans `/flash`.

| Fichier ou dossier | Rôle                                                                                                                   |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| `boot.py`          | lancé en premier à chaque démarrage ; créé par MicroPython                                                             |
| `main.py`          | lancé ensuite : le programme qui démarre seul (voir [Premiers pas](./premiers-pas.md#6-un-programme-qui-démarre-seul)) |
| `lib/`             | dossier des bibliothèques installées (par exemple Jacdac)                                                              |
| autres `.py`       | modules du projet, à importer depuis `main.py`                                                                         |

Un clic droit sur un fichier ou dans le vide ouvre son menu : **Nouveau dossier**, **Renommer**, **Supprimer**, **Actualiser**. Sur la carte, **Espace de stockage** indique la place libre.

## Copier entre l'ordinateur et la carte

Copier un fichier de l'ordinateur vers la carte :

1. dans la partie **appareil MicroPython**, ouvrir le dossier de destination (double-clic) ;
2. dans la partie **Cet ordinateur**, clic droit sur le fichier, puis **Téléversement vers /** (le chemin nomme le dossier ouvert sur la carte).

<!-- CAPTURE-BANC: T7, clic droit sur un fichier de l'ordinateur, Téléversement vers -->

Copier un fichier de la carte vers l'ordinateur : clic droit sur le fichier dans la partie **appareil MicroPython**, puis **Téléchargement vers …**, qui nomme le dossier ouvert sur l'ordinateur.

<!-- CAPTURE-BANC: T8, clic droit sur un fichier de la carte, Téléchargement vers -->

Une sélection de plusieurs fichiers (Ctrl+clic, Maj+clic) ou un dossier entier se copie de la même façon. Si le fichier existe déjà à l'arrivée, Thonny demande s'il faut le remplacer.

Un double-clic sur un fichier de la carte l'ouvre dans l'éditeur, avec son nom entre crochets (`[ main.py ]`) : **Ctrl+S** l'enregistre directement sur la carte, sans passer par l'ordinateur.

Avant de [mettre à jour le firmware](../../installation.md), qui efface `/flash`, sélectionner tous les fichiers de la carte et les télécharger dans un dossier de l'ordinateur.

## Un projet en plusieurs fichiers

Un programme qui grandit se découpe en modules. Par exemple, un module de calcul :

```python title="mesure.py"
def moyenne(valeurs):
    return sum(valeurs) / len(valeurs)
```

et le programme qui l'utilise :

```python title="main.py"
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

**F5** n'envoie que le contenu de l'onglet ouvert : `import mesure` cherche `mesure.py` **sur la carte**. Enregistrer donc `mesure.py` sur l'**appareil MicroPython** avant de lancer `main.py`. Sinon :

```text
ImportError: no module named 'mesure'
```

Après une modification de `mesure.py`, l'enregistrer de nouveau sur la carte (Ctrl+S si son onglet est `[ mesure.py ]`) : **F5** sur `main.py` redémarre MicroPython, qui relit alors le module à jour.

Pour ranger les modules dans un dossier, créer `lib` sur la carte (clic droit, **Nouveau dossier**) et y placer `mesure.py` : MicroPython cherche aussi les modules dans `/flash/lib`.

## Installer une bibliothèque

Le firmware contient déjà les pilotes et le paquet `steami`. La seule bibliothèque à installer à part est **Jacdac**, pour les modules KittenBot :

1. télécharger les fichiers `jacdac*.mpy` depuis la [dernière release de micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/releases/latest) ;
2. sur la carte, créer le dossier `lib` s'il n'existe pas ;
3. y téléverser les fichiers `jacdac*.mpy`.

Le détail est sur la page [Jacdac](../../communication/jacdac/index.md#installer). Installer le firmware efface la bibliothèque : la réinstaller ensuite.

Le menu **Outils › Gérer les paquets** de Thonny installe des paquets publiés sur PyPI : il ne sert pas pour la carte STeaMi, dont les bibliothèques sont dans le firmware ou dans les releases de micropython-steami-lib.

## Essayer une version modifiée d'un pilote

MicroPython cherche un module dans cet ordre :

| Ordre | Emplacement            | Contenu                                         |
| ----- | ---------------------- | ----------------------------------------------- |
| 1     | dossier courant        | la racine `/flash` de la carte                  |
| 2     | `.frozen`              | les pilotes et `steami`, figés dans le firmware |
| 3     | `/flash`, `/flash/lib` | les bibliothèques installées                    |

Un pilote copié dans `lib/` est donc **ignoré** : la version du firmware passe avant. Pour essayer une version modifiée, copier son dossier à la **racine** de la carte. Pour le pilote ISM330DL, depuis un clone de [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib) :

1. dans la partie **Cet ordinateur**, ouvrir `lib/ism330dl/` ;
2. clic droit sur le dossier `ism330dl` (celui qui contient `__init__.py` et `device.py`), puis **Téléversement vers /** ;
3. lancer un exemple, par exemple `lib/ism330dl/examples/basic_read.py`, ouvert dans Thonny, avec **F5**.

Pour revenir au pilote du firmware, supprimer le dossier `ism330dl` de la racine de la carte.

Un module `.py` copié sur la carte est compilé dans la mémoire vive à chaque import, alors qu'un module du firmware ne l'est pas. Plusieurs gros pilotes en `.py` peuvent épuiser la mémoire (`MemoryError`) : n'en copier qu'un ou deux à la fois, ou les précompiler en `.mpy` (voir [Modules intégrés et mémoire](../../avance/memoire.md)).

## Place et mémoire

Clic droit dans la partie **appareil MicroPython**, puis **Espace de stockage** : la place libre dans `/flash`. Dans la console, la mémoire vive libre :

```python
>>> import gc
>>> gc.mem_free()
```

Voir [Fichiers sur la carte](../../stockage/fichiers.md) pour les limites de `/flash` et l'enregistrement de mesures dans un fichier.
