---
title: Bases de Python
sidebar_position: 2
description: 'Apprendre les bases de Python avec 18 programmes courts pour la carte STeaMi : variables, conditions, boucles, listes, textes et fonctions, avec un défi et sa solution pour chacun.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore bases ellima -->

export const cartes1 = [
{
titre: 'Les variables',
texte: 'Compter des appuis et retenir le résultat.',
image: '/img/software/micropython/bases/variables.webp',
alt: 'Écran rond de la carte : le titre Compteur, le nombre 2 en grand, puis A +1 et B -1',
lien: '/docs/software/micropython/apprendre/bases/variables',
},
{
titre: 'Vrai ou faux',
texte: 'Retenir un état allumé ou éteint.',
image: '/img/software/micropython/bases/booleens.webp',
alt: 'La LED de la carte allumée en vert, entre la croix et les boutons A, B et MENU',
lien: '/docs/software/micropython/apprendre/bases/booleens',
},
{
titre: 'Le hasard',
texte: 'Tirer une activité au sort.',
image: '/img/software/micropython/bases/hasard.webp',
alt: "Écran rond de la carte : Que faire ?, l'activité tirée au sort et Bouton A",
lien: '/docs/software/micropython/apprendre/bases/hasard',
},
{
titre: 'Compter en binaire',
texte: "Écrire un nombre avec huit ronds à l'écran.",
image: '/img/software/micropython/bases/binaire.webp',
alt: 'Écran rond de la carte : huit ronds alignés, dont trois jaunes, qui écrivent le nombre 21 en binaire',
lien: '/docs/software/micropython/apprendre/bases/binaire',
},
];

export const cartes2 = [
{
titre: 'Si, sinon si, sinon',
texte: 'Une couleur de LED selon la température.',
image: '/img/software/micropython/bases/conditions.webp',
alt: 'La LED de la carte trois fois : bleue quand il fait froid, verte entre les deux, rouge quand il fait chaud',
lien: '/docs/software/micropython/apprendre/bases/conditions',
},
{
titre: 'Et, ou, non',
texte: 'Combiner deux boutons.',
image: '/img/software/io/leds-v1c.webp',
alt: 'La carte STeaMi V1c avec sa LED allumée en jaune',
lien: '/docs/software/micropython/apprendre/bases/et-ou-non',
},
];

export const cartes3 = [
{
titre: 'La boucle for',
texte: 'Un compte à rebours.',
image: '/img/software/micropython/bases/boucle-for.webp',
alt: 'Écran rond de la carte : Départ dans, puis le nombre 3 en grand',
lien: '/docs/software/micropython/apprendre/bases/boucle-for',
},
{
titre: 'La boucle while',
texte: 'Attendre une main devant la carte.',
image: '/img/software/micropython/bases/boucle-while.webp',
alt: 'Écran rond de la carte : un visage souriant',
lien: '/docs/software/micropython/apprendre/bases/boucle-while',
},
{
titre: 'Une boucle dans une boucle',
texte: 'Dessiner un damier.',
image: '/img/software/micropython/bases/boucles-imbriquees.webp',
alt: 'Écran rond de la carte rempli par un damier jaune et bleu de huit cases de côté',
lien: '/docs/software/micropython/apprendre/bases/boucles-imbriquees',
},
];

export const cartes4 = [
{
titre: 'Les listes',
texte: 'Parcourir les planètes.',
image: '/img/software/micropython/bases/listes.webp',
alt: 'Écran rond de la carte : Planètes, puis Terre au centre et 3 sur 8 en bas',
lien: '/docs/software/micropython/apprendre/bases/listes',
},
{
titre: 'Calculer avec une liste',
texte: 'Moyenne, minimum et maximum.',
image: '/img/software/steami-python/console.webp',
alt: 'La console de STeaMi Python',
lien: '/docs/software/micropython/apprendre/bases/listes-calculs',
},
{
titre: 'Découper un texte',
texte: 'Retourner un prénom.',
image: '/img/software/micropython/bases/texte.webp',
alt: 'Écran rond de la carte : Camille en haut, un grand C au centre et ellimaC en bas',
lien: '/docs/software/micropython/apprendre/bases/texte',
},
{
titre: 'Écrire une valeur dans un texte',
texte: 'Une phrase avec une mesure dedans.',
image: '/img/software/steami-python/console.webp',
alt: 'La console de STeaMi Python',
lien: '/docs/software/micropython/apprendre/bases/texte-formate',
},
{
titre: 'Les lettres sont des nombres',
texte: 'Chiffrer un message.',
image: '/img/software/steami-python/console.webp',
alt: 'La console de STeaMi Python',
lien: '/docs/software/micropython/apprendre/bases/code-secret',
},
];

export const cartes5 = [
{
titre: 'Les fonctions',
texte: 'Donner un nom à quelques lignes.',
image: '/img/software/io/leds-v1c.webp',
alt: 'La carte STeaMi V1c avec sa LED allumée en jaune',
lien: '/docs/software/micropython/apprendre/bases/fonctions',
},
{
titre: 'Une fonction qui donne un résultat',
texte: 'Convertir des degrés.',
image: '/img/software/micropython/bases/fonctions-resultat.webp',
alt: 'Écran rond de la carte : Fahrenheit, 70.7 F en grand et 21.5 C en bas',
lien: '/docs/software/micropython/apprendre/bases/fonctions-resultat',
},
{
titre: 'Cosinus et sinus',
texte: 'Faire tourner une aiguille.',
image: '/img/software/micropython/bases/trigonometrie.webp',
alt: 'Écran rond de la carte : douze points gris en cercle et une aiguille jaune',
lien: '/docs/software/micropython/apprendre/bases/trigonometrie',
},
{
titre: 'Rattraper une erreur',
texte: "Continuer quand un texte n'est pas un nombre.",
image: '/img/software/steami-python/console.webp',
alt: 'La console de STeaMi Python',
lien: '/docs/software/micropython/apprendre/bases/erreurs',
},
];

export const cartes6 = [
{
titre: 'Mini-projet : rouge ou bleu ?',
texte: 'Parier contre la carte, avec les notions principales.',
image: '/img/software/fiches/led-rouge.webp',
alt: 'La carte STeaMi V1c vue de face, sa LED allumée en rouge',
lien: '/docs/software/micropython/apprendre/bases/mini-projet',
},
];

# Bases de Python

Dix-huit programmes courts, une notion chacun. Ils se lisent en une minute et se servent de l'écran, des boutons, de la LED ou d'un capteur, sans aucun montage. Aucune connaissance de Python n'est nécessaire.

## Comment s'en servir

1. **Lancer** le programme, avec le bouton **Ouvrir dans STeaMi Python** au-dessus du code. Sans carte, le bouton **Essayer** de l'éditeur, avec **Simulateur** choisi, le lance sur la carte dessinée (voir [Le simulateur](/docs/software/micropython/outils/steami-python/simulateur)). Avec une carte branchée, **Essayer sur la carte** suffit.
2. **Changer** une valeur dans le code (un nombre, une couleur, un texte) et relancer, pour voir ce qu'elle fait.
3. **Relever le défi**. Une solution est repliée juste en dessous : l'ouvrir seulement après avoir cherché.

Dans STeaMi Python, ces programmes sont aussi dans l'onglet **Exemples**, entrée **Apprendre**, rubrique **Bases de la programmation**.

## Dans quel ordre ?

Les cartes ci-dessous se suivent, de la plus simple à la plus avancée. Trois programmes peuvent attendre : [compter en binaire](/docs/software/micropython/apprendre/bases/binaire), [les lettres sont des nombres](/docs/software/micropython/apprendre/bases/code-secret) et [cosinus et sinus](/docs/software/micropython/apprendre/bases/trigonometrie). Rien dans les autres n'en dépend.

## Variables

<AccueilCartes cartes={cartes1} />

## Conditions

<AccueilCartes cartes={cartes2} />

## Boucles

<AccueilCartes cartes={cartes3} />

## Listes et textes

<AccueilCartes cartes={cartes4} />

## Fonctions et erreurs

<AccueilCartes cartes={cartes5} />

## Tout réunir

Un dernier programme, un petit jeu, réutilise les notions principales des pages précédentes.

<AccueilCartes cartes={cartes6} />

## Et après ?

- [Réaliser un projet](/docs/software/micropython/projets) réunit ces notions dans des jeux, des mesures et des animations.
- [LED, boutons et pads](/docs/software/micropython/explorer/led-boutons), [Écran](/docs/software/micropython/explorer/ecran) et [Explorer la carte](/docs/software/micropython/explorer) présentent en détail ce que ces programmes utilisent.
- [STeaMi Python](/docs/software/micropython/outils/steami-python) aide pendant l'écriture : fiches de l'onglet **Référence**, complétion et erreurs soulignées.

:::note Pas encore essayés sur une carte

Ces programmes et les solutions des défis ont été essayés dans le simulateur de STeaMi Python, pas encore sur une carte.

:::
