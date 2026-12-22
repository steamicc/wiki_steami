---
title: Téléverser et installer MicroPython
sidebar_position: 6
description: Envoyer un programme en blocs à la carte STeaMi, télécharger le programme ou le firmware, et installer MicroPython depuis vittascience.steami.cc.
---

# Téléverser et installer MicroPython

## Téléverser

Le bouton **Téléverser**, en haut au centre, envoie le programme à la carte et le lance. La première fois, le navigateur demande de choisir **STeaMi CMSIS-DAP** (voir [Premier essai](../demarrer/premier-essai.md#3-téléverser)). Ensuite, le site :

1. arrête le programme en cours ;
2. vérifie que la carte a MicroPython, dans une version à jour ;
3. écrit le programme dans le fichier `main.py` de la carte ;
4. le lance, et la console affiche « Programme python envoyé avec succès dans la carte ! ».

Un téléversement prend environ trois secondes. Le programme reste dans la carte : il repart à chaque démarrage, même sans ordinateur. Le détail des étapes est dans [Comment fonctionne Vittascience](./fonctionnement.md#ce-que-fait-téléverser).

## Le menu de Téléverser

La petite flèche à droite de **Téléverser** ouvre un menu :

![Le menu de Téléverser : Télécharger .py, Installer MicroPython, Télécharger .bin et Déconnecter](/img/software/blocs/outils-menu-televerser.webp)

| Entrée                    | Ce qu'elle fait                                                                                                                                                                           |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Télécharger .py**       | demande un nom, puis enregistre le projet dans un fichier `.py` sur l'ordinateur, comme la disquette (voir [Ouvrir et enregistrer un projet](./index.md#ouvrir-et-enregistrer-un-projet)) |
| **Installer MicroPython** | installe ou réinstalle MicroPython sur la carte (voir plus bas)                                                                                                                           |
| **Télécharger .bin**      | enregistre le fichier du firmware MicroPython sur l'ordinateur, pour l'installer à la main                                                                                                |
| **Déconnecter**           | libère la carte, pour qu'un autre outil (Thonny, `mpremote`) puisse s'en servir                                                                                                           |

## Installer ou mettre à jour MicroPython

Le site installe MicroPython de trois façons :

- **au premier téléversement**, si la carte ne l'a pas : une fenêtre le propose (voir [Installation](../demarrer/installation.md)) ;
- **au téléversement**, si la version de la carte est ancienne : une fenêtre propose la mise à jour, que **Plus tard** repousse (voir [Mettre à jour MicroPython](../demarrer/installation.md#mettre-à-jour-micropython)) ;
- **à la demande**, avec **Installer MicroPython** dans le menu de **Téléverser** :

![La fenêtre Firmware MicroPython STeaMi ouverte depuis le menu : installer ou réinstaller le firmware MicroPython v0.64.2 sur la carte STeaMi via USB, l'avertissement sur l'effacement des fichiers, la durée, et les boutons Installer MicroPython v0.64.2 et Annuler](/img/software/blocs/outils-installer.webp)

L'installation dure moins d'une minute, avec une barre de progression : ne pas débrancher la carte ni fermer la page. Elle efface les fichiers de la carte, `main.py` compris. Les copier avant sur l'ordinateur avec le bouton **Télécharger** du [panneau Fichiers](./fichiers.md).

Sans le site, le fichier de **Télécharger .bin** s'installe en le glissant sur le lecteur **STEAMI** : voir [Installation du firmware MicroPython](../../micropython/demarrer/installation.md).

## Voir aussi

- [Installation](../demarrer/installation.md) : le premier téléversement et la mise à jour.
- [Premier essai pas à pas](../demarrer/premier-essai.md).
