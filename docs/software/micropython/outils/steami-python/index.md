---
title: STeaMi Python
sidebar_position: 1
description: Programmer la carte STeaMi en MicroPython avec STeaMi Python, l'éditeur en ligne python.steami.cc, sans rien installer. Par où commencer, et une page par usage.
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const ecrire = [
{
titre: 'Premiers pas',
texte: 'Un premier programme, une mesure, une courbe, puis un programme qui démarre seul.',
image: '/img/software/steami-python/vignette-premiers-pas.webp',
alt: "Un programme de sept lignes qui affiche Bonjour",
lien: '/docs/software/micropython/outils/steami-python/premiers-pas',
},
{
titre: 'Les exemples',
texte: 'Chercher un programme prêt à lancer et partir de lui.',
image: '/img/software/steami-python/vignette-exemples.webp',
alt: "L'entrée Apprendre et ses premiers programmes",
lien: '/docs/software/micropython/outils/steami-python/exemples',
},
{
titre: 'Aide et référence',
texte: "Écrire avec les noms proposés par l'éditeur, trouver une fonction et l'insérer.",
image: '/img/software/steami-python/vignette-aide.webp',
alt: "La liste des noms proposés après « capteur. »",
lien: '/docs/software/micropython/outils/steami-python/aide',
ancres: ['écrire-le-code'],
},
];

export const essayer = [
{
titre: 'Le simulateur',
texte: 'Lancer un programme sans carte, régler les capteurs, brancher un montage.',
image: '/img/software/steami-python/vignette-simulateur.webp',
alt: "L'écran de la carte dessinée affiche 21.5 C",
lien: '/docs/software/micropython/outils/steami-python/simulateur',
},
{
titre: 'Sur la carte',
texte: 'Connecter la carte, lancer un programme, l’enregistrer pour qu’il démarre seul.',
image: '/img/software/steami-python/vignette-carte.webp',
alt: "Le bouton Connecter la carte",
lien: '/docs/software/micropython/outils/steami-python/carte',
},
{
titre: 'Console et erreurs',
texte: 'Lire ce que le programme affiche, taper une commande, comprendre une erreur.',
image: '/img/software/steami-python/vignette-console.webp',
alt: "La console, où print('Bonjour') affiche Bonjour",
lien: '/docs/software/micropython/outils/steami-python/console',
},
{
titre: 'Les courbes',
texte: 'Tracer les nombres que le programme affiche.',
image: '/img/software/steami-python/courbes.webp',
alt: "Une courbe de température et trois courbes d’accélération",
lien: '/docs/software/micropython/outils/steami-python/courbes',
},
{
titre: "L'analyseur logique",
texte: "Voir ce que la carte et un capteur se disent, jusqu'aux bits.",
image: '/img/software/steami-python/vignette-analyseur.webp',
alt: "Un échange I²C : ses octets et les lignes SCL et SDA",
lien: '/docs/software/micropython/outils/steami-python/analyseur',
},
{
titre: 'Dépannage',
texte: 'Carte introuvable ou occupée, programme qui redémarre en boucle, simulateur en panne.',
image: '/img/software/steami-python/vignette-simulateur-absent.webp',
alt: "Un message d'erreur de l'éditeur",
lien: '/docs/software/micropython/outils/steami-python/depannage',
},
];

export const garder = [
{
titre: 'Projets et fichiers',
texte: 'Créer, enregistrer, rouvrir et partager un projet.',
image: '/img/software/steami-python/vignette-projets.webp',
alt: "Les trois fichiers d'un projet et le menu Renommer, Supprimer",
lien: '/docs/software/micropython/outils/steami-python/projets',
},
{
titre: 'La fenêtre',
texte: 'Les boutons, les panneaux et les onglets, repérés sur une capture.',
image: '/img/software/steami-python/vignette-fenetre.webp',
alt: "Le coin haut gauche de l'éditeur, avec ses repères numérotés",
lien: '/docs/software/micropython/outils/steami-python/fenetre',
ancres: ['la-fenêtre-de-steami-python', 'adapter-laffichage'],
},
{
titre: 'Projeter en classe',
texte: 'Agrandir l’éditeur et montrer à tous ce que fait la carte.',
image: '/img/software/steami-python/vignette-presentation.webp',
alt: "La carte simulée et son écran copié en grand",
lien: '/docs/software/micropython/outils/steami-python/presentation',
ancres: ['projeter-en-classe', 'montrer-la-carte-sur-lécran'],
},
];

<!-- cspell:ignore laffichage lécran -->

# STeaMi Python

[python.steami.cc](https://python.steami.cc) est l'éditeur MicroPython en ligne de la carte STeaMi. Écrire un programme, l'essayer dans le simulateur ou sur la carte, le garder et le partager se font dans la même page, sans installation ni compte.

## Ouvrir STeaMi Python

1. Aller sur **[python.steami.cc](https://python.steami.cc)**, avec **Chrome** ou **Edge** sur un ordinateur ([avec un autre navigateur](./sans-chrome.md), la page ne parle pas à la carte)<span id="sans-chrome-ni-edge" />.
2. Cliquer sur **Essayer** : le programme déjà écrit affiche « Bonjour » sur la carte dessinée. Aucune vraie carte n'est nécessaire.
3. Suivre les [Premiers pas](./premiers-pas.md).

## Connecter la carte

Brancher la carte en USB, cliquer sur l'état de la carte, en haut à droite, puis sur **Connecter la carte**. La page [Essayer et envoyer sur la carte](./carte.md#connecter-la-carte) montre les étapes en images.

Sous **Linux**, il faut d'abord [donner au navigateur l'accès à la carte](../../../preparer/linux-udev.md), une seule fois.

## Écrire un programme

<AccueilCartes cartes={ecrire} />

## L'essayer et l'observer

<AccueilCartes cartes={essayer} />

## S'organiser et montrer

<AccueilCartes cartes={garder} />

## Quand choisir STeaMi Python

STeaMi Python convient pour débuter, en classe, ou sans carte sous la main. Pour travailler hors ligne, dans un autre éditeur de code ou avec des blocs, voir la comparaison des [quatre outils](../index.md).
