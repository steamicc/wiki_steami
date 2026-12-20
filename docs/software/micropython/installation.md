---
title: Installation du firmware
sidebar_label: Installation
sidebar_position: 1
---

# Installation du firmware MicroPython

Le firmware MicroPython pour la carte STeaMi est basé sur le port STM32WB55 de MicroPython.

## Prérequis

- Carte STeaMi connectée via USB
- Le firmware DAPLink fonctionnel sur le STM32F103 (installé en usine)

## Méthode 1 : Drag-and-drop (recommandée)

La carte STeaMi apparaît comme un disque USB (STEAMI) grâce au firmware DAPLink.

:::warning Sauvegarder ses fichiers avant d'installer

Chaque fichier déposé sur le disque STEAMI efface toute la mémoire flash de la carte avant d'être écrit, qu'il s'agisse d'un firmware MicroPython ou d'un croquis Arduino. Les fichiers enregistrés sur la carte (`main.py`, `boot.py`, bibliothèques copiées dans `lib/`…) sont donc perdus : MicroPython recrée un système de fichiers vide au premier démarrage.

Avant d'installer ou de mettre à jour le firmware, copier ces fichiers sur l'ordinateur, avec le panneau **Fichiers** de [Thonny](./outils/thonny/fichiers.md#copier-entre-lordinateur-et-la-carte) ou avec [mpremote](./outils/mpremote/commandes.md#copier) (`mpremote cp :main.py .`).

:::

1. Télécharger le fichier firmware `.hex` depuis les [releases](https://github.com/steamicc/micropython-steami-lib/releases)
2. Glisser-déposer le fichier `.hex` sur le disque STEAMI
3. La carte redémarre automatiquement avec MicroPython

## Vérifier l'installation

Ouvrir un terminal REPL :

```bash
mpremote repl
```

Le prompt MicroPython `>>>` doit apparaître. Taper les lignes ci-dessous.

Avec Chrome ou Edge, le bouton **Essayer sur la carte** au-dessus de ces lignes les lance aussi depuis la page, sans terminal (voir [Premier essai pas à pas](./premier-essai.md)). Quitter d'abord `mpremote` (`Ctrl+]`) : tant qu'il est ouvert, il occupe la carte.

```python run
import sys
print(sys.implementation)
print(sys.platform)
```

## Voir aussi

- La même page [en Arduino](../arduino/installation.md) et [en blocs](../blocs/installation.md).
- [Premiers pas avec mpremote](./outils/mpremote/premiers-pas.md) : guide de démarrage rapide
- [mpremote](./outils/mpremote/index.md) : outil en ligne de commande
- [Mettre à jour l'interface USB (DAPLink)](../preparer/mettre-a-jour-daplink.md) : mise à jour du firmware de l'interface USB
- [Dépannage](../preparer/depannage.md) : les problèmes courants de branchement, de connexion et de mise à jour, classés par symptôme
