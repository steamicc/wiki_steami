---
title: Préparer une série de cartes
sidebar_position: 2
description: Mettre à jour les cartes STeaMi d'une classe, l'une après l'autre, depuis l'éditeur python.steami.cc.
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore lécran -->

export const cartes = [
{
titre: "Une carte n'est pas prête",
texte: "Que faire quand l'écran demande une intervention.",
image: '/img/software/preparer-cartes-06-daplink.webp',
alt: 'Une carte au DAPLink ancien et les étapes de sa mise à jour',
lien: '/docs/software/preparer/preparer-cartes/carte-pas-prete',
ancres: ['cas-particuliers', 'daplink-à-mettre-à-jour', 'carte-à-mettre-de-côté', 'carte-déjà-préparée', 'carte-qui-nest-pas-une-steami', 'quitter-lécran-pendant-une-préparation'],
},
{
titre: "Ce que l'écran installe",
texte: 'Pile radio, code de révision et pilotes des V1a et V1b.',
image: '/img/software/preparer-cartes-07-pile-radio.webp',
alt: "L'installation de la pile radio sur une V1c",
lien: '/docs/software/preparer/preparer-cartes/installations',
ancres: ['pile-radio-à-installer', 'code-de-révision', 'pilotes-v1a-et-v1b'],
},
{
titre: 'Garder le récapitulatif',
texte: 'La liste des cartes et de leurs versions, dans un tableur.',
image: '/img/software/preparer-cartes-04-serie.webp',
alt: "Le récapitulatif d'une série de trois cartes",
lien: '/docs/software/preparer/preparer-cartes/recapitulatif',
ancres: ['le-récapitulatif'],
},
];

# Préparer une série de cartes

L'éditeur en ligne [STeaMi Python](../../micropython/outils/steami-python/index.md) a un écran **Préparer les cartes**. Il remet à niveau les cartes d'une classe, l'une après l'autre, avant une séance. Une carte déjà à jour n'est pas modifiée.

## Avant de commencer

- Utiliser **Chrome** ou **Edge** : l'écran parle à la carte par WebUSB, que les autres navigateurs n'ont pas. Sous Linux, la [règle udev](../linux-udev.md) doit être installée.
- La préparation **efface le programme et les fichiers** de chaque carte dont la pile radio ou MicroPython doit être installé. Copier avant les fichiers à garder.
- Le nom de la carte et ses étalonnages sont conservés.
- Le DAPLink ne peut pas se mettre à jour depuis le navigateur : quand il est trop ancien, l'écran donne [des étapes à faire à la main](./carte-pas-prete.md#daplink-à-mettre-à-jour).

## Préparer les cartes une par une

Ouvrir l'écran à l'adresse [python.steami.cc/#preparer](https://python.steami.cc/#preparer).

1. Cliquer sur **Commencer la série**. C'est la seule confirmation avant les installations : les cartes suivantes sont préparées sans autre question.

   ![Écran « Préparer les cartes » avant la série : texte qui rappelle l'ordre DAPLink, pile radio, MicroPython, code de révision, pilotes V1a et V1b, avertissement sur l'effacement du programme et des fichiers, bouton « Commencer la série »](/img/software/preparer-cartes-01-depart.webp)

2. Choisir la carte dans la fenêtre du navigateur. L'écran lit les versions de la carte, puis installe ce qui manque. Pendant une installation, un bandeau le rappelle : **ne pas débrancher la carte, ne pas appuyer sur Reset, ne pas fermer la page**. Fermer l'onglet à ce moment demande une confirmation.

   ![Carte en cours de préparation : DAPLink et pile radio à jour, MicroPython « installation en cours… », révision et pilotes V1a/V1b « à vérifier », bandeau « Installation en cours : ne pas débrancher la carte, ne pas appuyer sur Reset, ne pas fermer la page. », et récapitulatif avec la carte « en cours »](/img/software/preparer-cartes-02-installation-micropython.webp)

3. Quand la carte est prête, l'écran l'écrit en vert et l'ajoute au récapitulatif. Une carte déjà à jour est prête sans être effacée.

   ![Carte prête : DAPLink et pile radio à jour, MicroPython installé, révision « écrite (131) », pilotes V1a/V1b « sans objet », boutons « Connecter une carte » et « Déconnecter », message « Carte prête. » puis « Débrancher la carte, brancher la suivante, puis cliquer sur « Connecter une carte ». », et récapitulatif avec la carte « prête »](/img/software/preparer-cartes-03-prete.webp)

4. Débrancher la carte, brancher la suivante, puis cliquer sur **Connecter une carte**. Le navigateur demande de choisir chaque nouvelle carte.

Entre deux cartes, le bouton **Déconnecter** libère la carte sans la débrancher, par exemple pour l'utiliser avec mpremote ou dans un autre onglet. Son résultat reste dans le récapitulatif, et **Connecter une carte** continue la série. Le bouton n'apparaît que si une carte est connectée et qu'aucune préparation n'est en cours.

Le compteur du récapitulatif donne le nombre de cartes et de cartes prêtes. Une carte qui demande une intervention est marquée dans la colonne **Résultat** : voir [Une carte n'est pas prête](./carte-pas-prete.md). La série continue avec la suivante.

![Récapitulatif d'une série de trois cartes : une « prête », dont MicroPython et le code de révision ont été installés, une « prête (carte V1a ou V1b sans code de révision) », dont les pilotes ont été installés, et une « à mettre de côté : DapLink-EasyFlash (FUS 1.1.0 trop ancien) » ; compteur « 3 cartes · 2 prêtes »](/img/software/preparer-cartes-04-serie.webp)

## Pour aller plus loin

<AccueilCartes cartes={cartes} />

## Voir aussi

- [Calibrer une série de cartes](../calibrer-cartes.md) : l'étape suivante, quand la classe compare ses mesures
