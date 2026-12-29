---
title: Éditeurs et outils
sidebar_position: 6
description: Choisir entre STeaMi Python, Thonny, mpremote, VS Code et Vittascience pour écrire un programme MicroPython et l'envoyer sur la carte STeaMi, ou lancer un programme directement depuis le wiki.
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const navigateur = [
{
titre: 'STeaMi Python',
texte: "L'éditeur en ligne de la carte : débuter, travailler en classe, essayer sans carte.",
image: '/img/software/steami-python/presentation.webp',
alt: 'STeaMi Python : le code, la console et la carte simulée',
lien: '/docs/software/micropython/outils/steami-python',
},
{
titre: 'Vittascience',
texte: 'Passer des blocs au texte : le même programme dans les deux formes.',
image: '/img/software/vittascience/vignette-blocs.webp',
alt: 'Des blocs et, à côté, leur code MicroPython',
lien: '/docs/software/micropython/outils/vittascience',
},
{
titre: 'Le bouton Essayer sur la carte',
texte: 'Lancer un programme du wiki sans quitter la page.',
image: '/img/software/vittascience/bouton-wiki.webp',
alt: "Le bouton Essayer sur la carte, au-dessus d'un programme",
lien: '/docs/software/micropython/outils/essayer-sur-la-carte',
},
];

export const ordinateur = [
{
titre: 'Thonny',
texte: 'Un éditeur Python simple, qui marche hors ligne et montre les fichiers de la carte.',
image: '/img/software/thonny/vignette-fenetre.webp',
alt: 'Les panneaux Fichiers et le code dans Thonny',
lien: '/docs/software/micropython/outils/thonny',
},
{
titre: 'mpremote',
texte: 'Une commande dans un terminal, à côté de son propre éditeur de code.',
image: '/img/software/mpremote/vignette-premiers-pas.webp',
alt: 'Un terminal : mpremote run bonjour.py',
lien: '/docs/software/micropython/outils/mpremote',
},
{
titre: 'VS Code',
texte: 'Un éditeur de code complet, qui connaît les modules de la carte. À utiliser avec mpremote.',
image: '/img/software/vscode-micropython/vignette.webp',
alt: 'La liste des fonctions proposées après « screen.t »',
lien: '/docs/software/micropython/outils/vscode',
},
];

# Éditeurs et outils

Quatre outils permettent d'écrire un programme MicroPython et de l'envoyer sur la carte STeaMi. **Pour débuter, choisir [STeaMi Python](./steami-python/index.md)** : rien à installer, et la carte n'est pas nécessaire pour commencer.

Un programme MicroPython écrit avec un outil marche avec les autres : on peut changer en cours de route.

## Dans le navigateur

<AccueilCartes cartes={navigateur} />

## Sur l'ordinateur

<AccueilCartes cartes={ordinateur} />

## Comparer les quatre outils

|                                         | STeaMi Python  | Vittascience   | Thonny            | mpremote          |
| --------------------------------------- | -------------- | -------------- | ----------------- | ----------------- |
| À installer                             | rien           | rien           | oui               | oui               |
| Navigateur nécessaire pour la carte     | Chrome ou Edge | Chrome ou Edge | pas de navigateur | pas de navigateur |
| Marche sans internet, une fois installé | non            | non            | oui               | oui               |
| Simulateur                              | oui            | oui            | non               | non               |
| Programme en blocs                      | non            | oui            | non               | non               |
| Erreurs expliquées en français          | oui            | non            | non               | non               |
| Courbes des mesures                     | oui            | oui            | oui               | non               |

Les quatre montrent la console de MicroPython et copient des fichiers sur la carte. Un seul à la fois peut lui parler : fermer ou déconnecter l'un avant d'ouvrir l'autre.

VS Code n'est pas dans ce tableau : il sert à écrire le programme, et mpremote l'envoie sur la carte.

Les « Premiers pas » suivent le même parcours dans chacun, d'un premier programme à un programme qui démarre seul : [STeaMi Python](./steami-python/premiers-pas.md), [Vittascience](./vittascience/premiers-pas.md), [Thonny](./thonny/premiers-pas.md), [mpremote](./mpremote/premiers-pas.md).
