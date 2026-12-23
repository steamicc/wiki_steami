---
title: Fichiers et bibliothèques avec Thonny
sidebar_label: Fichiers et bibliothèques
sidebar_position: 5
description: Gérer les fichiers de la carte STeaMi avec Thonny, copier entre l'ordinateur et la carte, organiser un projet en plusieurs fichiers, installer la bibliothèque Jacdac et les pilotes des V1a et V1b, essayer un pilote modifié.
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Un projet en plusieurs fichiers',
texte: "Ranger son programme en modules, sur l'ordinateur puis sur la carte.",
image: '/img/software/thonny/fenetre.webp',
alt: 'La fenêtre de Thonny',
lien: '/docs/software/micropython/outils/thonny/fichiers/projet',
ancres: ['un-projet-en-plusieurs-fichiers'],
},
{
titre: 'Lancer un exemple du wiki',
texte: "Un exemple et ses modules d'aide, sans rien oublier.",
image: '/img/software/thonny/fenetre.webp',
alt: 'La fenêtre de Thonny',
lien: '/docs/software/micropython/outils/thonny/fichiers/exemple',
ancres: ['lancer-un-exemple-du-wiki'],
},
{
titre: 'Installer une bibliothèque',
texte: "Ajouter à la carte un module que le firmware n'a pas.",
image: '/img/software/thonny/fenetre.webp',
alt: 'La fenêtre de Thonny',
lien: '/docs/software/micropython/outils/thonny/fichiers/bibliotheque',
ancres: ['installer-une-bibliothèque'],
},
{
titre: "Essayer une version modifiée d'un pilote",
texte: "Remplacer un pilote du firmware le temps d'un essai.",
image: '/img/software/thonny/fenetre.webp',
alt: 'La fenêtre de Thonny',
lien: '/docs/software/micropython/outils/thonny/fichiers/pilote',
ancres: ['essayer-une-version-modifiée-dun-pilote'],
},
{
titre: 'Sauvegarder les fichiers de la carte',
texte: 'Tout recopier avant une mise à jour.',
image: '/img/software/thonny/fenetre.webp',
alt: 'La fenêtre de Thonny',
lien: '/docs/software/micropython/outils/thonny/fichiers/sauvegarder',
ancres: ['sauvegarder-les-fichiers-de-la-carte'],
},
];

<!-- cspell:ignore jacdac Téléversement enregister xiaomi activites -->

# Fichiers et bibliothèques avec Thonny

Ces pages suivent la vie d'un projet : ses fichiers sur l'ordinateur et sur la carte, ses modules et ses bibliothèques. Elles supposent connues les étapes de [Premiers pas](/docs/software/micropython/outils/thonny/premiers-pas).

<AccueilCartes cartes={cartes} />

## Le panneau Fichiers

Le panneau **Fichiers** s'ouvre par **Affichage › Fichiers**. Il a deux parties :

- en haut, **Cet ordinateur** : un dossier de l'ordinateur, choisi en cliquant sur son chemin ;
- en bas, **appareil MicroPython / flash** : la mémoire `/flash` de la carte, 240 Ko où MicroPython garde les fichiers (voir [Fichiers de la carte](/docs/software/micropython/explorer/fichiers/flash)).

![Le panneau Fichiers de Thonny : en haut Cet ordinateur, /home/eleve, avec ses dossiers ; en bas appareil MicroPython, /flash, avec lib et boot.py](/img/software/thonny/panneau-fichiers.webp)

Une carte qui sort de l'installation de MicroPython contient `boot.py`, qui prépare la carte (ne pas le modifier), et un `main.py` vide, à un commentaire près. Les pilotes des composants et le paquet `steami` n'apparaissent pas : ils sont figés dans le firmware, pas dans `/flash`.

| Fichier ou dossier | Rôle                                                                                                                                                                       |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `boot.py`          | lancé en premier à chaque démarrage ; créé par MicroPython                                                                                                                 |
| `main.py`          | lancé ensuite : le programme qui démarre seul (voir [Premiers pas](/docs/software/micropython/outils/thonny/premiers-pas#6-installer-le-programme-pour-quil-démarre-seul)) |
| `lib/`             | dossier des bibliothèques installées (par exemple Jacdac)                                                                                                                  |
| autres `.py`       | modules du projet, à importer depuis `main.py`                                                                                                                             |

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

## Place et mémoire

Clic droit dans la partie **appareil MicroPython**, puis **Espace de stockage** : la place libre dans `/flash`. Dans la console, la mémoire vive libre :

```text
>>> import gc
>>> gc.mem_free()
```

Voir [Fichiers de la carte](/docs/software/micropython/explorer/fichiers/flash) pour les limites de `/flash` et l'enregistrement de mesures dans un fichier.

## Voir aussi

- [Fichiers de la carte](/docs/software/micropython/explorer/fichiers/flash) : lire et écrire des fichiers depuis un programme
- [Pilotes bas niveau](/docs/software/micropython/reference/pilotes) : les pilotes intégrés au firmware
