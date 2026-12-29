---
title: mpremote
sidebar_position: 3
description: Piloter une carte STeaMi sous MicroPython depuis un terminal avec mpremote, l'outil officiel de MicroPython. Par où commencer, et une page par usage.
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const preparer = [
{
titre: 'Installer mpremote',
texte: 'Une commande, avec pip, pipx ou uv.',
image: '/img/software/mpremote/vignette-installation.webp',
alt: 'Un terminal : pip install mpremote, puis mpremote version',
lien: '/docs/software/micropython/outils/mpremote/installation',
ancres: ['installer-mpremote'],
},
{
titre: 'Connecter la carte',
texte: 'Trouver le port de la carte, choisir une carte parmi plusieurs.',
image: '/img/software/mpremote/vignette-connecter.webp',
alt: 'Un terminal : mpremote connect list montre la carte STeaMi',
lien: '/docs/software/micropython/outils/mpremote/connecter',
ancres: ['connecter-la-carte', 'plusieurs-cartes-branchées'],
},
{
titre: 'Fonctionnement',
texte: 'Le port série, et ce que devient le programme de la carte.',
image: '/img/diagrams/mpremote-liaison.svg',
alt: "Le chemin d'une commande, du terminal à MicroPython",
lien: '/docs/software/micropython/outils/mpremote/fonctionnement',
ancres: ['comment-mpremote-parle-à-la-carte', 'ce-que-mpremote-fait-au-programme-de-la-carte'],
},
];

export const programmer = [
{
titre: 'Premiers pas',
texte: 'Un premier programme, puis une mesure des capteurs.',
image: '/img/software/mpremote/vignette-premiers-pas.webp',
alt: 'Un terminal : mpremote run bonjour.py',
lien: '/docs/software/getting-started',
},
{
titre: 'Les commandes',
texte: "Chaque commande, ce qu'elle affiche et ce qu'elle laisse sur la carte.",
image: '/img/software/mpremote/vignette-commandes.webp',
alt: 'Un terminal : la console MicroPython',
lien: '/docs/software/micropython/outils/mpremote/commandes',
},
{
titre: 'Fichiers et bibliothèques',
texte: 'Lancer un exemple du wiki, installer un programme, organiser un projet.',
image: '/img/software/mpremote/vignette-fichiers.webp',
alt: 'Un terminal : mpremote cp main.py :main.py',
lien: '/docs/software/micropython/outils/mpremote/fichiers',
},
];

<!-- cspell:ignore pipx -->

# mpremote

[mpremote](https://docs.micropython.org/en/latest/reference/mpremote.html) est l'outil officiel de MicroPython pour piloter une carte depuis un **terminal**. Une commande suffit pour lancer sur la carte un programme de l'ordinateur :

```bash
mpremote run bonjour.py
```

## Commencer

1. [Installer mpremote](./installation.md).
2. Brancher la carte en USB et fermer tout autre outil qui l'utilise. Avec une seule carte, mpremote la [trouve tout seul](./connecter.md).
3. Lancer un programme : voir [Premiers pas](./premiers-pas.md).

Si la carte ne répond pas, voir le [Dépannage](./depannage.md).

## Préparer l'ordinateur

<AccueilCartes cartes={preparer} />

## Programmer la carte

<AccueilCartes cartes={programmer} />

## Quand choisir mpremote

mpremote convient quand le programme vit dans des fichiers de l'ordinateur, que l'on modifie dans son éditeur habituel (par exemple [VS Code](../vscode.md)) et que l'on lance d'une commande. Il sert aussi dans les scripts : la bibliothèque [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib) l'utilise pour lancer ses exemples et ses tests sur la carte. La page [Éditeurs et outils](../index.md) compare les quatre outils.

## Voir aussi

- [Documentation officielle de mpremote](https://docs.micropython.org/en/latest/reference/mpremote.html), en anglais : toutes les options
