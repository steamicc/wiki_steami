---
title: Fichiers et bibliothèques avec mpremote
sidebar_label: Fichiers et bibliothèques
sidebar_position: 3
description: Avec mpremote, installer un programme qui démarre seul sur la carte STeaMi, mettre au point un projet en plusieurs fichiers sans rien copier, installer une bibliothèque, essayer une version modifiée d'un pilote, sauvegarder les fichiers de la carte.
---

<!-- cspell:ignore mesures moyenne xiaomi jacdac -->

import TOCInline from '@theme/TOCInline';

# Fichiers et bibliothèques avec mpremote

Cette page suit la vie d'un projet : on le met au point depuis l'ordinateur, puis on l'installe sur la carte. Elle suppose connues les commandes de [Premiers pas](./premiers-pas.md).

<TOCInline toc={toc} maxHeadingLevel={2} />

## Ce que contient la carte

```bash
mpremote tree
```

```text
tree :
:/flash
├── boot.py
└── lib
    ├── jacdac.mpy
    ├── jacdac_choose.mpy
    …
    └── jacdac_slider.mpy
```

Cette carte a reçu la bibliothèque Jacdac, dans `lib/` (la liste de ses dix fichiers est abrégée ici). Une carte qui sort de l'installation de MicroPython contient `boot.py` et un `main.py` vide, à un commentaire près.

La carte range ses fichiers dans `/flash`, environ 240 Ko de sa mémoire flash (voir [Fichiers de la carte](../../explorer/fichiers/flash.md)). Deux noms y ont un rôle particulier :

| Fichier   | Rôle                                                                                             |
| --------- | ------------------------------------------------------------------------------------------------ |
| `boot.py` | exécuté au démarrage, avant tout ; créé par MicroPython, il prépare la carte. Ne pas le modifier |
| `main.py` | exécuté ensuite, à chaque démarrage : c'est le programme de la carte                             |

Les modules de la carte, `steami`, `steami_screen` et les pilotes des capteurs, n'occupent pas de place dans `/flash` : ils sont **intégrés au firmware** MicroPython (voir [Drivers](../../reference/pilotes.md)). Un programme les importe sans rien installer.

## Un projet en plusieurs fichiers

Un projet grossit vite : mieux vaut ranger les fonctions réutilisables dans un module à part. Exemple avec deux fichiers dans le dossier de travail.

```python title="mesure.py"
from time import sleep_ms


def moyenne(capteur, n=10):
    """Moyenne de n lectures du capteur, une toutes les 50 ms."""
    total = 0
    for _ in range(n):
        total += capteur.read()
        sleep_ms(50)
    return total / n
```

```python title="main.py"
from time import sleep

from mesure import moyenne
from steami import Temperature

temperature = Temperature()
while True:
    print("Température moyenne : {:.2f} °C".format(moyenne(temperature)))
    sleep(1)
```

Selon la commande, la carte reçoit un fichier, voit tout le dossier ou le garde :

[![Le dossier de l'ordinateur contient main.py et mesure.py. mpremote run main.py n'envoie que main.py : import mesure échoue sur ImportError. mpremote mount . prête le dossier entier, vu par la carte sous /remote : le programme marche, rien n'est copié. mpremote cp copie les deux fichiers dans /flash : le programme marche et démarre seul.](/img/diagrams/mpremote-projet.svg)](pathname:///img/diagrams/mpremote-projet.svg)

### Mettre au point avec mount

`mpremote run main.py` échouerait sur `ImportError: no module named 'mesure'` : `run` n'envoie que `main.py`, et `mesure.py` reste sur l'ordinateur. `mount` prête le dossier entier à la carte :

```bash
mpremote mount . run main.py
```

```text
Local directory . is mounted at /remote
[STeaMi] Board V1c (detected: BME280 at 0x76, no revision in the board config)
Température moyenne : 22.07 °C
Température moyenne : 22.07 °C
```

La carte voit le dossier sous le nom `/remote` et y trouve `mesure.py`. Modifier un des deux fichiers, enregistrer, relancer : rien n'est copié, rien ne s'accumule sur la carte.

Ce programme tourne sans fin : ne pas l'arrêter par Ctrl-C, qui bloquerait mpremote. Le lancer plutôt depuis la console, `mpremote mount . repl` puis `import main`, où Ctrl-C l'arrête et Ctrl-] quitte (voir [Un programme sans fin avec mount](./commandes.md#un-programme-sans-fin-avec-mount)). `mpremote tree` montre ensuite que rien n'a été copié :

![Dans un terminal : mpremote mount . repl, import main, quatre lignes Température moyenne, l'arrêt par Ctrl-C, puis mpremote tree, qui ne montre que boot.py dans /flash](/img/software/mpremote/mount.webp)

### Installer sur la carte

Une fois le projet au point, copier les deux fichiers, puis redémarrer :

```bash
mpremote cp mesure.py :mesure.py + cp main.py :main.py + reset
```

Copier les modules avant `main.py` : si la carte redémarrait entre les deux copies, `main.py` ne trouverait pas `mesure`. Pour un dossier de nombreux fichiers, `mpremote cp -r projet/ :` copie tout le dossier `projet` sur la carte.

Les modules du projet peuvent aussi aller dans `/flash/lib`, pour ne garder à la racine que `main.py` : MicroPython cherche les modules dans le dossier courant (`/flash` au démarrage), puis dans `/flash/lib`.

```bash
mpremote mkdir :lib
mpremote cp mesure.py :lib/mesure.py
```

Si le dossier existe déjà, `mkdir` affiche une erreur : passer directement à la copie.

## Lancer un exemple du wiki

Les programmes des pages du wiki viennent de deux dépôts : les exemples des pilotes, dans [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib), et les programmes en français, dans [micropython-steami-sample](https://github.com/steamicc/micropython-steami-sample). Le bouton **Essayer sur la carte** s'occupe de tout ; avec mpremote, cinq cas se présentent.

### Un exemple en un seul fichier

C'est le cas le plus courant. Copier le code (bouton de copie en haut à droite du bloc), l'enregistrer sous le nom `main.py` dans un dossier vide, puis, depuis ce dossier :

```bash
mpremote run main.py
```

### Un exemple avec des modules d'aide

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

```bash
cd micropython-steami-sample/examples/activites/battery-screen
mpremote mount . repl
```

```text
>>> import main
```

Ctrl-C arrête l'exemple, Ctrl-] quitte mpremote (voir [Un programme sans fin avec mount](./commandes.md#un-programme-sans-fin-avec-mount)). Un exemple qui se termine seul se lance aussi d'une commande : `mpremote mount . run main.py`.

Pour installer un tel exemple sur la carte, copier `main.py` **et** ses modules (voir [Installer sur la carte](#installer-sur-la-carte)).

### Un exemple Jacdac

Les programmes des pages [Jacdac](../../parcours/jacdac/index.md) importent la bibliothèque `jacdac`, absente du firmware. L'installer une fois (voir [Installer une bibliothèque](#installer-une-bibliothèque)), puis lancer l'exemple comme un fichier seul.

### Un exemple pour V1a ou V1b

Les pilotes des capteurs propres aux V1a et V1b ne sont plus dans le firmware : `apds9960` (lumière, couleur, gestes), `wsen_hids` (humidité) et `wsen_pads` (pression). Sur ces cartes, les installer une fois (voir [Les pilotes des V1a et V1b](#les-pilotes-des-v1a-et-v1b)), puis lancer l'exemple normalement. Une V1c n'en a pas besoin : elle n'a pas ces capteurs.

### Un exemple qui demande un firmware plus récent

L'en-tête des programmes de micropython-steami-sample donne la version minimale du firmware, par exemple `Firmware STeaMi MicroPython v0.70.0 ou plus récent.` La version installée sur la carte se lit ainsi :

```bash
mpremote exec "from steami.version import VERSION; print(VERSION)"
```

Un firmware trop ancien s'arrête sur un nom qu'il ne connaît pas, avec un message comme `ImportError: can't import name …` ou `AttributeError: … has no attribute …`. [Mettre à jour le firmware](../../demarrer/installation.md), après avoir [sauvegardé les fichiers de la carte](#sauvegarder-les-fichiers-de-la-carte), puis relancer l'exemple.

## Installer une bibliothèque

Deux sortes de bibliothèques de la carte ne sont pas dans le firmware : [`jacdac`](../../parcours/jacdac/index.md#installer), et les pilotes des V1a et V1b. `mip` les télécharge sur l'ordinateur, puis copie leurs fichiers dans `/flash/lib` :

```bash
mpremote mip install github:steamicc/micropython-steami-lib/lib/jacdac
```

L'ordinateur doit être connecté à Internet ; la carte, non. `mip` installe de même un paquet de [micropython-lib](https://github.com/micropython/micropython-lib), par son nom : `mpremote mip install nom-du-paquet`.

Comme le reste de `/flash`, ces bibliothèques disparaissent à chaque installation du firmware : les réinstaller ensuite.

### Les pilotes des V1a et V1b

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

Chacun arrive dans son propre dossier : `/flash/lib/apds9960`, `/flash/lib/wsen_hids` et `/flash/lib/wsen_pads`, avec quatre fichiers `.mpy` précompilés. `mip` prend ceux de la dernière version de la bibliothèque : [mettre à jour le firmware](../../demarrer/installation.md) d'abord, car un fichier `.mpy` doit venir de la même version que le firmware.

Sans ces pilotes, la bibliothèque `steami` ne s'arrête pas : la console écrit une fois, pour chaque fonction concernée, un message comme celui-ci, et les mesures valent `nan` :

```text
[STeaMi] Humidity: the driver wsen_hids is not on this board. Send the program from https://python.steami.cc to install it. (E21)
```

Le bouton **Essayer sur la carte** du wiki et l'éditeur [STeaMi Python](../steami-python/index.md) installent ces pilotes tout seuls, et seulement sur une V1a ou une V1b.

## Essayer une version modifiée d'un pilote

Pour corriger ou étendre un pilote de [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib), il faut que la carte charge **la copie modifiée**, et non la version intégrée au firmware. L'ordre de recherche des modules décide :

[![import ism330dl cherche le module dans quatre endroits, dans l'ordre, et s'arrête au premier trouvé : 1, le dossier courant, /flash au démarrage ou /remote avec mount ; 2, les modules du firmware ; 3, /flash ; 4, /flash/lib. Une copie modifiée posée dans le dossier courant passe donc avant le pilote du firmware ; posée dans /flash/lib, elle est ignorée.](/img/diagrams/mpremote-recherche-modules.svg)](pathname:///img/diagrams/mpremote-recherche-modules.svg)

| Ordre | Où MicroPython cherche                                             | Une copie posée là…                                        |
| ----- | ------------------------------------------------------------------ | ---------------------------------------------------------- |
| 1     | le dossier courant : `/flash` au démarrage, `/remote` avec `mount` | **passe avant** la version du firmware                     |
| 2     | les modules intégrés au firmware                                   |                                                            |
| 3     | `/flash`                                                           |                                                            |
| 4     | `/flash/lib`                                                       | **est ignorée** : la version du firmware est trouvée avant |

Une copie dans `/flash/lib` ne sert donc à rien pour un pilote déjà intégré au firmware (voir [Modules intégrés et mémoire](../../explorer/avance/memoire.md)).

**Sans rien copier**, depuis la racine d'un clone de micropython-steami-lib, monter le dossier du pilote et lancer un de ses exemples :

```bash
mpremote mount lib/ism330dl run lib/ism330dl/examples/basic_read.py
```

`/remote` contient alors le dossier `ism330dl` du pilote : `import ism330dl` le trouve avant la version du firmware.

**Pour l'installer**, copier le dossier entier du paquet à la racine de `/flash`, pas dans `/flash/lib` :

```bash
mpremote cp -r lib/ism330dl/ism330dl :
```

Pour revenir à la version du firmware, supprimer la copie : `mpremote rm -r :ism330dl`.

Un module `.py` copié ou monté est compilé dans la mémoire vive de la carte à chaque import, alors qu'un module du firmware ne l'est pas. Plusieurs gros pilotes en `.py` peuvent épuiser la mémoire (`MemoryError`) : n'en charger qu'un ou deux à la fois, ou les précompiler en `.mpy` (voir [Modules intégrés et mémoire](../../explorer/avance/memoire.md)).

## Sauvegarder les fichiers de la carte

[Installer MicroPython](../../demarrer/installation.md) efface tout `/flash`, `main.py` et fichiers de mesures compris. Avant, rapatrier ce qui compte dans le dossier courant de l'ordinateur :

```bash
mpremote cp :main.py :mesures.csv .
```

Plusieurs fichiers de la carte se copient d'un coup vers un même dossier de l'ordinateur, ici `.`. Les remettre ensuite avec `mpremote cp main.py :main.py`.

## Place et mémoire

```bash
mpremote df
```

```text
filesystem     size     used    avail use% mounted on
<VfsFat>     227840    16896   210944    7 /flash
```

`df` donne la place totale, occupée et libre de `/flash`, en octets. Pour la mémoire vive libre pendant un programme, voir [Mémoire](../../explorer/avance/memoire.md) : `gc.mem_free()`.

## Voir aussi

- [Les commandes](./commandes.md) : toutes les commandes de fichiers
- [Fichiers de la carte](../../explorer/fichiers/flash.md) : lire et écrire des fichiers depuis un programme
- [Drivers](../../reference/pilotes.md) : les pilotes intégrés au firmware
