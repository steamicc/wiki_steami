---
title: Préparer et dépanner
sidebar_position: 6
description: Résoudre un problème avec la carte STeaMi, préparer et calibrer les cartes d'une classe, mettre à jour l'interface USB et la pile radio, régler Linux.
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const classe = [
{
titre: 'Préparer une série de cartes',
texte: 'Tout mettre à jour depuis le navigateur, une carte après l’autre.',
image: '/img/software/vignette-preparer.webp',
alt: "L'état d'une carte prête : DAPLink, pile radio, MicroPython",
lien: '/docs/software/preparer/preparer-cartes',
},
{
titre: 'Calibrer une série de cartes',
texte: 'Choisir les capteurs utiles, les calibrer et vérifier le résultat.',
image: '/img/software/micropython/projets/spirit-level.webp',
alt: 'Écran rond : la bulle au centre du repère',
lien: '/docs/software/preparer/calibrer-cartes',
},
];

export const verifier = [
{
titre: 'Tableau de bord Jacdac',
texte: 'Voir dans le navigateur les modules branchés et leurs valeurs en direct.',
image: '/img/software/tableau-jacdac.webp',
alt: 'Six modules Jacdac et leurs valeurs : un curseur à 50 %, un anneau de LED allumé',
lien: '/docs/software/preparer/tableau-de-bord-jacdac',
},
];

export const reglages = [
{
titre: "L'interface USB (DAPLink)",
texte: 'La mettre à jour, ou l’installer sur une carte neuve.',
image: '/img/software/vignette-daplink.webp',
alt: 'Les étapes de la mise à jour du DAPLink',
lien: '/docs/software/preparer/mettre-a-jour-daplink',
},
{
titre: 'La pile radio Bluetooth',
texte: 'L’installer une fois : sans elle, le Bluetooth ne démarre pas.',
image: '/img/software/pile-radio-wiki-03-a-jour.webp',
alt: 'Le message : la pile radio est à jour',
lien: '/docs/software/preparer/pile-radio',
},
{
titre: 'Linux : accès à la carte',
texte: 'La règle qui permet au navigateur et aux outils d’ouvrir la carte.',
image: '/img/software/vignette-udev.webp',
alt: 'Un terminal : lsusb montre la carte',
lien: '/docs/software/preparer/linux-udev',
},
];

<!-- cspell:ignore reglages -->

# Préparer et dépanner

Ces pages concernent la carte et l'ordinateur plutôt que les programmes.

**Un problème avec la carte ?** Aller directement au [Dépannage](./depannage.md) : il part du symptôme (carte introuvable, accès refusé, Bluetooth muet…) pour trouver la cause et la solution.

## Préparer une classe

<AccueilCartes cartes={classe} />

## Vérifier des modules

<AccueilCartes cartes={verifier} />

## Régler une carte ou un ordinateur

<AccueilCartes cartes={reglages} />

## Voir aussi

- [Pour la classe](../pour-la-classe/index.md) : les activités, leur durée et leur matériel
- [Référence](../reference/index.md) : le fonctionnement de l'interface USB, son protocole I2C et la compatibilité de chaque composant avec les langages
