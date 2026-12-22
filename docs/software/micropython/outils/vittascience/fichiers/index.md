---
title: Fichiers et bibliothèques avec Vittascience
sidebar_label: Fichiers et bibliothèques
sidebar_position: 2
description: Avec Vittascience, enregistrer et rouvrir un projet, copier des modules et des données sur la carte STeaMi, lancer un exemple du wiki, installer une bibliothèque, sauvegarder les fichiers de la carte.
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Un projet en plusieurs fichiers',
texte: "Ranger son programme en modules, sur l'ordinateur puis sur la carte.",
image: '/img/software/vittascience/fenetre.webp',
alt: "L'éditeur Vittascience",
lien: '/docs/software/micropython/outils/vittascience/fichiers/projet',
ancres: ['un-projet-en-plusieurs-fichiers'],
},
{
titre: 'Lancer un exemple du wiki',
texte: "Un exemple et ses modules d'aide, sans rien oublier.",
image: '/img/software/vittascience/bouton-wiki.webp',
alt: "Au-dessus d'un programme du wiki, les boutons Essayer sur la carte, Ouvrir dans STeaMi Python et Ouvrir dans Vittascience, puis l'état de la carte",
lien: '/docs/software/micropython/outils/vittascience/fichiers/exemple',
ancres: ['lancer-un-exemple-du-wiki'],
},
{
titre: 'Installer une bibliothèque',
texte: "Ajouter à la carte un module que le firmware n'a pas.",
image: '/img/software/vittascience/fenetre.webp',
alt: "L'éditeur Vittascience",
lien: '/docs/software/micropython/outils/vittascience/fichiers/bibliotheque',
ancres: ['installer-une-bibliothèque'],
},
{
titre: 'Sauvegarder les fichiers de la carte',
texte: 'Tout recopier avant une mise à jour.',
image: '/img/software/vittascience/fenetre.webp',
alt: "L'éditeur Vittascience",
lien: '/docs/software/micropython/outils/vittascience/fichiers/sauvegarder',
ancres: ['sauvegarder-les-fichiers-de-la-carte'],
},
];

<!-- cspell:ignore jacdac -->

# Fichiers et bibliothèques avec Vittascience

Ces pages suivent la vie d'un projet : son fichier sur l'ordinateur, ses modules et ses bibliothèques sur la carte. Elles supposent connues les étapes de [Premiers pas](/docs/software/micropython/outils/vittascience/premiers-pas).

<AccueilCartes cartes={cartes} />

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

C'est donc un programme Python comme un autre : il s'ouvre aussi dans [Thonny](/docs/software/micropython/outils/thonny) ou se lance avec [mpremote](/docs/software/micropython/outils/mpremote).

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

La page [Les fichiers de la carte](/docs/software/blocs/outils/fichiers) détaille chaque bouton.

## Voir aussi

- [Fichiers de la carte](/docs/software/micropython/explorer/fichiers/flash) : lire et écrire des fichiers depuis un programme
- [Pilotes bas niveau](/docs/software/micropython/reference/pilotes) : les pilotes intégrés au firmware
