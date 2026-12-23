---
title: Thonny
sidebar_position: 2
description: Programmer la carte STeaMi en MicroPython avec Thonny, un éditeur Python installé sur l'ordinateur, qui marche aussi hors ligne. Par où commencer, et une page par usage.
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const preparer = [
{
titre: 'Installer Thonny',
texte: 'Sous Windows, macOS ou Linux, puis choisir la langue.',
image: '/img/software/thonny/premier-lancement.webp',
alt: 'Le premier lancement, avec le choix de la langue',
lien: '/docs/software/micropython/outils/thonny/installation',
ancres: ['installer-thonny', 'premier-lancement'],
},
{
titre: 'Connecter la carte',
texte: 'Régler Thonny sur MicroPython et choisir le port de la carte.',
image: '/img/software/thonny/vignette-connecter.webp',
alt: 'La liste des ports, avec les lignes STeaMi CMSIS-DAP',
lien: '/docs/software/micropython/outils/thonny/connecter',
ancres: ['connecter-la-carte'],
},
{
titre: 'La fenêtre',
texte: 'Le code, la console, les fichiers et le menu Exécuter.',
image: '/img/software/thonny/vignette-fenetre.webp',
alt: 'Les panneaux Fichiers et le code dans Thonny',
lien: '/docs/software/micropython/outils/thonny/fenetre',
ancres: ['la-fenêtre-de-thonny'],
},
];

export const programmer = [
{
titre: 'Premiers pas',
texte: 'Un premier programme, une mesure, une courbe, puis un programme qui démarre seul.',
image: '/img/software/thonny/vignette-premiers-pas.webp',
alt: 'Le résultat du premier programme dans la console',
lien: '/docs/software/micropython/outils/thonny/premiers-pas',
},
{
titre: 'Fichiers et bibliothèques',
texte: 'Lancer un exemple du wiki, copier des fichiers, installer une bibliothèque.',
image: '/img/software/thonny/menu-telecharger.webp',
alt: "Le menu d'un fichier de la carte",
lien: '/docs/software/micropython/outils/thonny/fichiers',
},
{
titre: 'Dépannage',
texte: 'Carte introuvable ou occupée, programme qui ne rend pas la main, module introuvable.',
image: '/img/diagrams/thonny-carte.svg',
alt: 'Le schéma des questions à se poser',
lien: '/docs/software/micropython/outils/thonny/depannage',
},
];

<!-- cspell:ignore thonny -->

# Thonny

[Thonny](https://thonny.org/) est un éditeur Python pour débuter, installé sur l'ordinateur. Réglé sur MicroPython, il montre dans une seule fenêtre le code, la console de la carte et ses fichiers.

## Commencer

1. [Installer Thonny](./installation.md).
2. Brancher la carte, puis [régler Thonny sur MicroPython](./connecter.md).
3. Écrire un programme et le lancer avec **F5** : voir [Premiers pas](./premiers-pas.md).

La carte doit déjà avoir MicroPython : sinon, voir [Installer MicroPython](../../demarrer/installation.md).

## Préparer l'ordinateur

<AccueilCartes cartes={preparer} />

## Programmer la carte

<AccueilCartes cartes={programmer} />

## Quand choisir Thonny

Thonny convient dans une salle sans accès à internet, sur un ordinateur sans Chrome ni Edge (il n'a pas besoin de navigateur), ou pour voir et copier les fichiers de la carte. Il convient aussi pour passer ensuite à Python sur l'ordinateur : c'est le même éditeur, réglé sur un autre interpréteur. La page [Éditeurs et outils](../index.md) compare les quatre outils.

## Voir aussi

- [Documentation de Thonny](https://github.com/thonny/thonny/wiki), en anglais
- La fiche [Découverte de Thonny](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/t03-decouverte-thonny) du wiki du Lab Aix Bidouille
