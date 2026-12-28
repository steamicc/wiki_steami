---
title: Vittascience
sidebar_position: 4
description: Programmer la carte STeaMi en MicroPython avec l'éditeur en ligne vittascience.steami.cc, en mode code. Par où commencer, et une page par usage.
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const programmer = [
{
titre: 'Premiers pas',
texte: 'Un premier programme, une mesure, une courbe, puis un programme qui démarre seul.',
image: '/img/software/vittascience/vignette-premiers-pas.webp',
alt: 'La carte simulée de Vittascience',
lien: '/docs/software/micropython/outils/vittascience/premiers-pas',
},
{
titre: 'Fichiers et bibliothèques',
texte: 'Enregistrer et rouvrir un projet, copier des fichiers sur la carte.',
image: '/img/software/vittascience/vignette-fichiers.webp',
alt: 'Le menu de Téléverser',
lien: '/docs/software/micropython/outils/vittascience/fichiers',
},
{
titre: 'Dépannage',
texte: 'Carte introuvable ou occupée, programme disparu, erreur du simulateur.',
image: '/img/diagrams/vittascience-carte.svg',
alt: 'Le schéma des questions à se poser',
lien: '/docs/software/micropython/outils/vittascience/depannage',
},
];

export const apercu = [
{
titre: 'La fenêtre',
texte: "L'éditeur, la console, le simulateur et les boutons.",
image: '/img/software/vittascience/vignette-fenetre.webp',
alt: 'Le code et la console de Vittascience',
lien: '/docs/software/micropython/outils/vittascience/fenetre',
ancres: ['la-fenêtre-de-vittascience'],
},
{
titre: 'Des blocs au texte',
texte: 'Voir le MicroPython à côté des blocs, et passer de l’un à l’autre.',
image: '/img/software/vittascience/vignette-blocs.webp',
alt: 'Des blocs et, à côté, leur code MicroPython',
lien: '/docs/software/blocs/outils/vittascience/modes',
ancres: ['des-blocs-au-texte-du-texte-aux-blocs'],
},
{
titre: 'Ouvrir un programme du wiki',
texte: 'Le lien Ouvrir dans Vittascience des pages MicroPython.',
image: '/img/software/vittascience/bouton-wiki.webp',
alt: "Le lien Ouvrir dans Vittascience, au-dessus d'un programme",
lien: '/docs/software/micropython/outils/vittascience/ouvrir-du-wiki',
ancres: ['tester-sur-vittascience'],
},
];

# Vittascience

[vittascience.steami.cc](https://vittascience.steami.cc/steami/?mode=code) est une version du site Vittascience préparée pour la carte STeaMi. Dans le navigateur, sans rien installer, elle écrit un programme en blocs ou en MicroPython, l'essaie dans un simulateur et l'envoie à la carte.

Ces pages décrivent son **mode code**. La programmation en blocs a sa propre section : [Blocs (Vittascience)](../../../blocs/index.md).

## Ouvrir Vittascience

1. Aller sur **[vittascience.steami.cc](https://vittascience.steami.cc/steami/?mode=code)** avec **Chrome** ou **Edge**, sur un ordinateur. Le premier chargement peut prendre une vingtaine de secondes. Avec un autre navigateur, l'édition et le simulateur marchent, mais la page ne parle pas à la carte.
2. Cliquer sur **Mode code**, `</>` en haut à droite : le texte prend toute la place. Le petit cadenas, au-dessus de ce bouton, empêche d'en sortir par erreur.
3. Suivre les [Premiers pas](./premiers-pas.md) dans le simulateur, sans carte.

## Connecter la carte

1. Brancher la carte en USB et fermer tout autre outil qui l'utilise : Thonny, mpremote, un onglet de STeaMi Python ou du wiki.
2. Cliquer sur **Téléverser** : le site connecte la carte, puis lui envoie le programme. Si elle n'a pas encore MicroPython, il propose de l'[installer](../../../blocs/demarrer/installation.md).
3. Dans la fenêtre du navigateur, choisir **STeaMi CMSIS-DAP**, puis cliquer sur **Connexion**.

Pour libérer la carte, cliquer sur la flèche à droite de **Téléverser**, puis sur **Déconnecter**. Sous **Linux**, il faut d'abord [donner au navigateur l'accès à la carte](../../../preparer/linux-udev.md), une seule fois.

## Programmer la carte

<AccueilCartes cartes={programmer} />

## Découvrir Vittascience

<AccueilCartes cartes={apercu} />

## Quand choisir Vittascience

Vittascience convient à qui connaît les blocs et veut passer au texte : le mode hybride montre le MicroPython à côté des blocs, et un programme écrit en texte se relit en blocs. Pour un programme écrit entièrement en texte, [STeaMi Python](../steami-python/index.md) apporte plus d'aide : plusieurs fichiers dans un projet, noms proposés pendant la frappe avec leur explication, erreurs expliquées en français. La page [Éditeurs et outils](../index.md) compare les quatre outils.
