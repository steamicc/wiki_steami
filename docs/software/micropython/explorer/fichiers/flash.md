---
title: Fichiers de la carte
sidebar_position: 1
description: 'Lire et écrire des fichiers dans la mémoire de la carte.'
---

# Fichiers de la carte

![Un personnage range une feuille dans un meuble à tiroirs ; un autre lit la sienne](/img/software/explorer/fichiers-flash-banniere.webp)

MicroPython range ses fichiers dans un système de fichiers monté sous `/flash`, dans 240 Ko de la flash interne du STM32WB55 (à partir de l'adresse `0x08088000`, d'après le [script d'édition de liens de la carte](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/ports/stm32/boards/STEAM32_WB55RG/stm32wb55xg_steami.ld)). Au démarrage, MicroPython exécute `boot.py` puis `main.py` s'ils s'y trouvent (voir [Un programme lancé sans être enregistré](../../outils/essayer-sur-la-carte.md#un-programme-lancé-sans-être-enregistré)). Les pilotes de la bibliothèque STeaMi ne prennent pas de place dans `/flash` : ils sont intégrés au firmware.

Ces fichiers ne sont pas visibles sur le lecteur **STEAMI** : ce lecteur, présenté par le DAPLink, ne montre que ses fichiers d'information (comme `DETAILS.TXT`) et le [fichier de la W25Q64](./disque-usb/index.md). Pour les voir depuis l'ordinateur, passer par Thonny ([Gérer les fichiers](../../outils/thonny/fichiers/index.md#copier-entre-lordinateur-et-la-carte)) ou par mpremote ([Lister les fichiers sur la carte](../../outils/mpremote/commandes.md#lister)).

## Lister les fichiers et la place libre

Ce programme ne modifie rien : il affiche le contenu de `/flash` et la place qui reste.

```python run
import os

print("Fichiers de /flash :", os.listdir("/flash"))

infos = os.statvfs("/flash")
taille = infos[1] * infos[2]  # taille d'un bloc × nombre de blocs
libre = infos[1] * infos[3]  # taille d'un bloc × blocs libres
print("Taille : {} Ko, libre : {} Ko".format(taille // 1024, libre // 1024))
```

Le système de fichiers garde pour lui une partie des 240 Ko : la taille affichée est un peu plus petite.

### Essayer la liste

[![Trois mémoires : les fichiers de la carte, visibles avec un outil MicroPython ; le fichier du disque USB, visible sur le lecteur STEAMI ; la zone de configuration, lue par un programme](/img/diagrams/fichiers-flash.svg)](pathname:///img/diagrams/fichiers-flash.svg)

1. Lancer le programme : la console écrit la liste des fichiers, par exemple `Fichiers de /flash : ['boot.py', 'main.py']`, puis la taille et la place libre.
2. Ouvrir le lecteur **STEAMI** sur l'ordinateur : ces fichiers n'y sont pas. Le lecteur montre une autre mémoire.
3. Noter la place libre, pour la comparer après avoir écrit un fichier.

## Écrire un fichier

`open()` écrit un fichier comme sous Python sur un ordinateur. Ce programme ajoute dix mesures de température au fichier `/flash/mesures.csv`, une par seconde, avec la classe `Temperature` de la [couche `steami`](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami), qui choisit le capteur de la carte (BME280 sur une V1c, WSEN-HIDS sur une V1a ou une V1b) :

```python run confirm="Ajoute dix lignes au fichier /flash/mesures.csv"
from time import sleep

from steami import Temperature

temperature = Temperature()

with open("/flash/mesures.csv", "a") as fichier:  # "a" : ajouter à la fin
    for seconde in range(10):
        fichier.write("{};{:.2f}\n".format(seconde, temperature.read()))
        sleep(1)

print("10 mesures ajoutées à /flash/mesures.csv")
```

### Essayer l'ajout

[![Au second lancement, le mode a ajoute les nouvelles lignes après les anciennes ; le mode w ne garde que les nouvelles](/img/diagrams/fichiers-flash-modes.svg)](pathname:///img/diagrams/fichiers-flash-modes.svg)

1. Lancer le programme et confirmer. Après une dizaine de secondes, la console écrit `10 mesures ajoutées à /flash/mesures.csv`.
2. Lancer le programme de [Relire un fichier](#relire-un-fichier) : il affiche dix lignes, par exemple `0;24.31`, le numéro de la mesure puis la température en °C.
3. Lancer de nouveau le programme qui écrit, puis celui qui relit : le fichier compte vingt lignes, et les numéros repartent de 0 au milieu.
4. Relancer la [liste des fichiers](#lister-les-fichiers-et-la-place-libre) : `mesures.csv` y figure.
5. Pour revenir au départ, supprimer ce seul fichier avec `mpremote rm :mesures.csv` ou avec Thonny. Le relevé est alors perdu : le copier d'abord s'il compte.

### Les précautions

Avant de lancer un programme qui écrit dans `/flash` :

- **Le mode compte.** `"a"` ajoute les lignes à la fin du fichier ; `"w"` efface d'abord tout le fichier. Un programme lancé deux fois avec `"w"` perd le premier relevé.
- **Fermer le fichier.** Les données ne sont sûres qu'une fois le fichier fermé, ce que fait la sortie du bloc `with`. Une coupure d'alimentation ou un appui sur **Reset** pendant l'écriture peut laisser le fichier incomplet.
- **Écrire peu souvent.** Une page de flash ne supporte qu'un nombre limité d'effacements (de l'ordre de 10 000 pour le STM32WB55). Regrouper les mesures et écrire une ligne toutes les quelques secondes, pas à chaque tour d'une boucle rapide.
- **Ne pas remplacer `main.py` par erreur.** Écrire dans un fichier nommé `main.py` ou `boot.py` change ce que la carte exécute au démarrage.

## Relire un fichier

Ce programme ne fait que lire : il affiche le fichier écrit plus haut, ou un message s'il n'existe pas encore.

```python run
try:
    with open("/flash/mesures.csv") as fichier:
        for ligne in fichier:
            print(ligne.rstrip())
except OSError:
    print("Pas encore de fichier /flash/mesures.csv")
```

Pour copier le fichier sur l'ordinateur : `mpremote cp :mesures.csv .` (voir [mpremote](../../outils/mpremote/commandes.md#copier)), ou le menu **Fichiers** de [Thonny](../../outils/thonny/fichiers/index.md#copier-entre-lordinateur-et-la-carte). `mpremote rm :mesures.csv` le supprime.

Le bouton **Essayer sur la carte** dépose les fichiers annexes d'un programme dans un disque en mémoire vive, `/ram`, qui disparaît au redémarrage (voir [Un programme lancé sans être enregistré](../../outils/essayer-sur-la-carte.md#un-programme-lancé-sans-être-enregistré)). Rien de ce qui est écrit dans `/ram` ne survit à un redémarrage.
