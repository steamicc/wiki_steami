---
title: Fichiers et bibliothèques avec Thonny
sidebar_label: Fichiers et bibliothèques
sidebar_position: 2
description: Gérer les fichiers de la carte STeaMi avec Thonny, copier entre l'ordinateur et la carte, organiser un projet en plusieurs fichiers, installer la bibliothèque Jacdac et les pilotes des V1a et V1b, essayer un pilote modifié.
---

<!-- cspell:ignore jacdac Téléversement enregister xiaomi activites -->

import TOCInline from '@theme/TOCInline';

# Fichiers et bibliothèques avec Thonny

Cette page suit la vie d'un projet : ses fichiers sur l'ordinateur et sur la carte, ses modules et ses bibliothèques. Elle suppose connues les étapes de [Premiers pas](./premiers-pas.md).

<TOCInline toc={toc} maxHeadingLevel={2} />

## Le panneau Fichiers

Le panneau **Fichiers** s'ouvre par **Affichage › Fichiers**. Il a deux parties :

- en haut, **Cet ordinateur** : un dossier de l'ordinateur, choisi en cliquant sur son chemin ;
- en bas, **appareil MicroPython / flash** : la mémoire `/flash` de la carte, 240 Ko où MicroPython garde les fichiers (voir [Fichiers sur la carte](../../explorer/fichiers/flash.md)).

![Le panneau Fichiers de Thonny : en haut Cet ordinateur, /home/eleve, avec ses dossiers ; en bas appareil MicroPython, /flash, avec lib et boot.py](/img/software/thonny/panneau-fichiers.webp)

Une carte qui sort de l'installation de MicroPython contient `boot.py`, qui prépare la carte (ne pas le modifier), et un `main.py` vide, à un commentaire près. Les pilotes des composants et le paquet `steami` n'apparaissent pas : ils sont figés dans le firmware, pas dans `/flash`.

| Fichier ou dossier | Rôle                                                                                                                                   |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| `boot.py`          | lancé en premier à chaque démarrage ; créé par MicroPython                                                                             |
| `main.py`          | lancé ensuite : le programme qui démarre seul (voir [Premiers pas](./premiers-pas.md#6-installer-le-programme-pour-quil-démarre-seul)) |
| `lib/`             | dossier des bibliothèques installées (par exemple Jacdac)                                                                              |
| autres `.py`       | modules du projet, à importer depuis `main.py`                                                                                         |

Un clic droit sur un fichier ou dans le vide ouvre son menu : **Nouveau dossier**, **Renommer**, **Supprimer**, **Actualiser**. Pour un fichier de la carte, **Supprimer** demande une confirmation en anglais, `Are you sure want to delete '…'? NB! Trash bin won't be used (no way to undelete)!` : le fichier est effacé pour de bon, sans corbeille. Répondre **Oui**. Sur la carte, **Espace de stockage** indique la place libre.

## Copier entre l'ordinateur et la carte

Copier un fichier de l'ordinateur vers la carte :

1. dans la partie **appareil MicroPython**, ouvrir le dossier de destination (double-clic) ;
2. dans la partie **Cet ordinateur**, clic droit sur le fichier, puis **Téléversement vers /flash** (le chemin nomme le dossier ouvert sur la carte).

![Le menu du clic droit sur bonjour.py dans la partie Cet ordinateur, avec la commande Téléversement vers /flash](/img/software/thonny/menu-televerser.webp)

Copier un fichier de la carte vers l'ordinateur : clic droit sur le fichier dans la partie **appareil MicroPython**, puis **Téléchargement vers …**, qui nomme le dossier ouvert sur l'ordinateur, par exemple `Téléchargement vers /home/eleve/steami`.

![Le menu du clic droit sur boot.py dans la partie appareil MicroPython, avec les commandes Téléchargement vers /home/eleve/steami et Supprimer](/img/software/thonny/menu-telecharger.webp)

Une sélection de plusieurs fichiers (Ctrl+clic, Maj+clic) ou un dossier entier se copie de la même façon. Si le fichier existe déjà à l'arrivée, Thonny demande s'il faut le remplacer.

Un double-clic sur un fichier de la carte l'ouvre dans l'éditeur, avec son nom entre crochets (`[ main.py ]`) : **Ctrl+S** l'enregistre directement sur la carte, sans passer par l'ordinateur.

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

## Lancer un exemple du wiki

Les programmes des pages du wiki viennent de deux dépôts : les exemples des pilotes, dans [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib), et les programmes en français, dans [micropython-steami-sample](https://github.com/steamicc/micropython-steami-sample). Le bouton **Essayer sur la carte** s'occupe de tout ; avec Thonny, quatre cas se présentent.

### Un exemple en un seul fichier

C'est le cas le plus courant. Copier le code (bouton de copie en haut à droite du bloc), le coller dans un nouvel onglet de Thonny (Ctrl+N), puis **F5**.

### Un exemple avec des modules d'aide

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

Pour que l'exemple démarre seul, enregistrer aussi `main.py` sur la carte (voir [Un programme qui démarre seul](./premiers-pas.md#6-installer-le-programme-pour-quil-démarre-seul)).

### Un exemple Jacdac

Les programmes des pages [Jacdac](../../parcours/jacdac/index.md) importent la bibliothèque `jacdac`, absente du firmware. L'installer une fois (voir [Installer une bibliothèque](#installer-une-bibliothèque)), puis lancer l'exemple comme un fichier seul.

### Un exemple pour V1a ou V1b

Les pilotes des capteurs propres aux V1a et V1b ne sont plus dans le firmware : `apds9960` (lumière, couleur, gestes), `wsen_hids` (humidité) et `wsen_pads` (pression). Sur ces cartes, les installer une fois (voir [Les pilotes des V1a et V1b](#les-pilotes-des-v1a-et-v1b)), puis lancer l'exemple normalement. Une V1c n'en a pas besoin : elle n'a pas ces capteurs.

### Un exemple qui demande un firmware plus récent

L'en-tête des programmes de micropython-steami-sample donne la version minimale du firmware, par exemple `Firmware STeaMi MicroPython v0.70.0 ou plus récent.` La version installée sur la carte se lit dans la console :

```text
>>> from steami.version import VERSION
>>> VERSION
```

Un firmware trop ancien s'arrête sur un nom qu'il ne connaît pas, avec un message comme `ImportError: can't import name …` ou `AttributeError: … has no attribute …`. Télécharger d'abord les fichiers de la carte sur l'ordinateur (voir [Copier entre l'ordinateur et la carte](#copier-entre-lordinateur-et-la-carte)), [mettre à jour le firmware](../../demarrer/installation.md), puis relancer l'exemple.

## Installer une bibliothèque

Le firmware contient déjà le paquet `steami` et les pilotes des capteurs de la V1c. Deux sortes de bibliothèques s'installent à part : **Jacdac**, pour les modules KittenBot, et les [pilotes des V1a et V1b](#les-pilotes-des-v1a-et-v1b). Pour Jacdac :

1. télécharger les fichiers `jacdac*.mpy` depuis la [dernière release de micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/releases/latest) ;
2. sur la carte, créer le dossier `lib` s'il n'existe pas ;
3. y téléverser les fichiers `jacdac*.mpy`.

Le détail est sur la page [Jacdac](../../parcours/jacdac/index.md#installer). Installer le firmware efface la bibliothèque : la réinstaller ensuite.

### Les pilotes des V1a et V1b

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

1. [Mettre à jour le firmware](../../demarrer/installation.md) : les fichiers `.mpy` doivent venir de la même version que lui.
2. Depuis la [dernière release de micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/releases/latest), télécharger les douze fichiers `apds9960.*.mpy`, `wsen_hids.*.mpy` et `wsen_pads.*.mpy`. Leur nom porte celui du dossier : `wsen_pads.device.mpy` doit devenir `device.mpy`, dans un dossier `wsen_pads`.
3. Sur l'ordinateur, ranger et renommer les fichiers comme dans l'arbre ci-dessus : un dossier `apds9960`, un dossier `wsen_hids` et un dossier `wsen_pads`, chacun avec ses quatre fichiers.
4. Dans la partie **appareil MicroPython**, créer le dossier `lib` s'il n'existe pas, puis l'ouvrir d'un double-clic : le chemin affiché devient `/ flash / lib`. Thonny téléverse toujours vers le dossier ouvert côté carte.
5. Dans la partie **Cet ordinateur**, clic droit sur un des trois dossiers, puis **Téléversement vers /flash/lib**. Thonny copie le dossier entier, avec ses fichiers ; une fenêtre non traduite, « Uploading 5 items to /flash/lib », dure quelques secondes. Recommencer pour les deux autres dossiers.

![Le menu du clic droit sur le dossier wsen_pads de l'ordinateur, avec la commande Téléversement vers /flash/lib ; côté carte, le dossier /flash/lib contient déjà apds9960 et wsen_hids](/img/software/thonny/televerser-pilote.webp)

**Téléversement vers** copie de l'ordinateur vers la carte ; **Téléchargement vers**, dans le menu d'un fichier de la carte, copie dans l'autre sens. Le chemin qui suit dit où va la copie.

Le plus simple reste d'envoyer une fois un programme avec le bouton **Essayer sur la carte** du wiki ou l'éditeur [STeaMi Python](../steami-python/index.md) : ils installent ces pilotes tout seuls, et seulement sur une V1a ou une V1b. En ligne de commande, `mpremote mip install` le fait aussi (voir [Les pilotes des V1a et V1b avec mpremote](../mpremote/fichiers.md#les-pilotes-des-v1a-et-v1b)).

Sans ces pilotes, la bibliothèque `steami` ne s'arrête pas : la console écrit une fois, pour chaque fonction concernée, un message qui se termine par `the driver … is not on this board. Send the program from https://python.steami.cc to install it. (E21)`, et les mesures valent `nan`. Installer le firmware efface ces pilotes : les réinstaller ensuite.

### Les paquets de Thonny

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
2. clic droit sur le dossier `ism330dl` (celui qui contient `__init__.py` et `device.py`), puis **Téléversement vers /flash** ;
3. lancer un exemple, par exemple `lib/ism330dl/examples/basic_read.py`, ouvert dans Thonny, avec **F5**.

Pour revenir au pilote du firmware, supprimer le dossier `ism330dl` de la racine de la carte.

Un module `.py` copié sur la carte est compilé dans la mémoire vive à chaque import, alors qu'un module du firmware ne l'est pas. Plusieurs gros pilotes en `.py` peuvent épuiser la mémoire (`MemoryError`) : n'en copier qu'un ou deux à la fois, ou les précompiler en `.mpy` (voir [Modules intégrés et mémoire](../../explorer/avance/memoire.md)).

## Sauvegarder les fichiers de la carte

[Installer MicroPython](../../demarrer/installation.md) efface tout `/flash`, `main.py` et fichiers de mesures compris. Avant, sélectionner les fichiers dans la partie **appareil MicroPython**, puis les télécharger dans un dossier de l'ordinateur (voir [Copier entre l'ordinateur et la carte](#copier-entre-lordinateur-et-la-carte)). Les remettre ensuite par **Téléversement vers /flash**.

## Place et mémoire

Clic droit dans la partie **appareil MicroPython**, puis **Espace de stockage** : la place libre dans `/flash`. Dans la console, la mémoire vive libre :

```text
>>> import gc
>>> gc.mem_free()
```

Voir [Fichiers sur la carte](../../explorer/fichiers/flash.md) pour les limites de `/flash` et l'enregistrement de mesures dans un fichier.

## Voir aussi

- [Fichiers de la carte](../../explorer/fichiers/flash.md) : lire et écrire des fichiers depuis un programme
- [Drivers](../../reference/pilotes.md) : les pilotes intégrés au firmware
