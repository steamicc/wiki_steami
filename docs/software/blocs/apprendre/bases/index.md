---
title: Bases de la programmation
sidebar_position: 2
description: 'Apprendre les bases de la programmation en blocs avec treize programmes courts pour la carte STeaMi : variables, conditions, boucles, listes et fonctions, avec un défi et sa solution pour chacun.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const retenir = [
{
titre: 'Les variables',
texte: 'Compter des appuis et retenir le résultat.',
image: '/img/software/micropython/bases/variables.webp',
alt: 'Écran rond de la carte : le titre Compteur, le nombre 2 en grand, puis A +1 et B -1',
lien: '/docs/software/blocs/apprendre/bases/variables',
},
{
titre: 'Vrai ou faux',
texte: 'Retenir un état allumé ou éteint.',
image: '/img/software/micropython/bases/booleens.webp',
alt: 'La LED de la carte allumée en vert, entre la croix et les boutons A, B et MENU',
lien: '/docs/software/blocs/apprendre/bases/booleens',
},
{
titre: 'Le hasard',
texte: 'Tirer une activité au sort.',
image: '/img/software/micropython/bases/hasard.webp',
alt: "Écran rond de la carte : Que faire ?, l'activité tirée au sort et Bouton A",
lien: '/docs/software/blocs/apprendre/bases/hasard',
},
];

export const choisir = [
{
titre: 'Si, sinon si, sinon',
texte: 'Une couleur de LED selon la température.',
image: '/img/software/micropython/bases/conditions.webp',
alt: 'La LED de la carte trois fois : bleue quand il fait froid, verte entre les deux, rouge quand il fait chaud',
lien: '/docs/software/blocs/apprendre/bases/conditions',
},
{
titre: 'Et, ou, non',
texte: 'Combiner deux boutons.',
image: '/img/software/io/leds-v1c.webp',
alt: 'La carte STeaMi V1c avec sa LED allumée',
lien: '/docs/software/blocs/apprendre/bases/et-ou-non',
},
];

export const repeter = [
{
titre: 'Compter avec une boucle',
texte: 'Un compte à rebours.',
image: '/img/software/micropython/bases/boucle-for.webp',
alt: 'Écran rond de la carte : Départ dans, puis le nombre 3 en grand',
lien: '/docs/software/blocs/apprendre/bases/boucle-for',
},
{
titre: 'Répéter tant que',
texte: 'Attendre une main devant la carte.',
image: '/img/software/micropython/bases/boucle-while.webp',
alt: 'Écran rond de la carte : un visage souriant',
lien: '/docs/software/blocs/apprendre/bases/boucle-while',
},
{
titre: 'Une boucle dans une boucle',
texte: 'Dessiner un damier.',
image: '/img/software/blocs/ecrans/damier.webp',
alt: 'Écran rond de la carte rempli par un damier jaune et bleu',
lien: '/docs/software/blocs/apprendre/bases/boucles-imbriquees',
},
];

export const ranger = [
{
titre: 'Les listes',
texte: 'Parcourir les planètes.',
image: '/img/software/micropython/bases/listes.webp',
alt: 'Écran rond de la carte : Planètes, puis Terre au centre et 3 sur 8 en bas',
lien: '/docs/software/blocs/apprendre/bases/listes',
},
{
titre: 'Les fonctions',
texte: 'Donner un nom à quelques blocs.',
image: '/img/software/io/leds-v1c.webp',
alt: 'La carte STeaMi V1c avec sa LED allumée',
lien: '/docs/software/blocs/apprendre/bases/fonctions',
},
{
titre: 'Calculer avec une liste',
texte: 'Moyenne, minimum et maximum.',
image: '/img/software/blocs/outils-console.webp',
alt: 'La console, sous les blocs, où le programme écrit ses résultats',
lien: '/docs/software/blocs/apprendre/bases/listes-calculs',
},
{
titre: 'Écrire une valeur dans un texte',
texte: 'Une phrase avec une mesure dedans.',
image: '/img/software/blocs/outils-console.webp',
alt: 'La console, sous les blocs, où le programme écrit ses phrases',
lien: '/docs/software/blocs/apprendre/bases/texte-formate',
},
{
titre: 'Une fonction qui donne un résultat',
texte: 'Convertir des degrés.',
image: '/img/software/blocs/ecrans/fahrenheit.webp',
alt: 'Écran rond de la carte : Fahrenheit, 68 F en grand et 20 C en bas',
lien: '/docs/software/blocs/apprendre/bases/fonctions-resultat',
},
];

export const reunir = [
{
titre: 'Mini-projet : rouge ou bleu ?',
texte: 'Un petit jeu de hasard qui réunit les notions principales.',
image: '/img/software/fiches/duel-rouge-bleu.webp',
alt: 'Deux vues du bas de la carte simulée : bouton A appuyé, LED rouge ; bouton B appuyé, LED bleue',
lien: '/docs/software/blocs/apprendre/bases/mini-projet',
},
];

<!-- cspell:ignore reunir repeter Editeur -->

# Bases de la programmation

Treize programmes courts, une notion chacun. Ils se servent de l'écran, des boutons, de la LED ou d'un capteur, sans aucun montage. Aucune connaissance n'est nécessaire.

<ChoixEditeur />

## Comment s'en servir

1. **Choisir** son éditeur, **Vittascience** ou **MakeCode**, au-dessus du dessin des blocs, puis ouvrir le programme avec le lien <Selon vittascience="Ouvrir dans Vittascience" makecode="Ouvrir dans MakeCode" />. Le simulateur (celui [de Vittascience](../../outils/vittascience/simulateur.md) ou celui [de MakeCode](../../outils/makecode/simulateur.md)) le lance sans carte ; avec une carte, cliquer sur <Selon vittascience="Téléverser" makecode="Télécharger" />.
2. **Changer** une valeur (un nombre, une couleur, un texte) et relancer, pour voir ce qu'elle fait.
3. **Relever le défi**. Une solution est repliée juste en dessous : l'ouvrir seulement après avoir cherché.

Les pages se suivent, de la plus simple à la plus avancée.

## Retenir une valeur

<AccueilCartes cartes={retenir} />

## Choisir

<AccueilCartes cartes={choisir} />

## Répéter

<AccueilCartes cartes={repeter} />

## Ranger

<AccueilCartes cartes={ranger} />

## Tout réunir

<AccueilCartes cartes={reunir} />

**La suite** : [Mesurer avec les capteurs](/docs/software/blocs/apprendre/mesurer), ou un premier [petit jeu](/docs/software/blocs/projets/jeux).

## Voir aussi

- [Bases de Python](/docs/software/micropython/apprendre/bases) : les mêmes notions en texte, et quelques autres
- [Des blocs au code](../des-blocs-au-code.md) : lire le MicroPython ou le JavaScript que donnent les blocs
