---
title: Bases de Python
sidebar_position: 2
description: 'Apprendre les bases de Python avec 18 programmes courts pour la carte STeaMi : variables, conditions, boucles, listes, textes et fonctions, avec un défi et sa solution pour chacun.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore bases -->

export const cartes = [
{
titre: "Variables, vrai ou faux, hasard",
texte: "Compter des appuis, retenir un état, tirer au sort et compter en binaire.",
image: '/img/software/micropython/bases/variables.webp',
alt: "Écran rond de la carte : le titre Compteur et le nombre 2",
lien: '/docs/software/micropython/apprendre/bases/variables',
},
{
titre: "Conditions",
texte: "Choisir la couleur de la LED selon la température ou les boutons.",
image: '/img/software/micropython/bases/conditions.webp',
alt: "La LED de la carte trois fois : bleue, verte puis rouge selon la température",
lien: '/docs/software/micropython/apprendre/bases/conditions',
},
{
titre: "Boucles",
texte: "Compter à rebours, attendre une main et dessiner un damier.",
image: '/img/software/micropython/bases/boucles-imbriquees.webp',
alt: "Écran rond de la carte rempli par un damier jaune et bleu",
lien: '/docs/software/micropython/apprendre/bases/boucles',
},
{
titre: "Listes et textes",
texte: "Parcourir les planètes, calculer une moyenne, retourner un prénom, chiffrer un message.",
image: '/img/software/micropython/bases/listes.webp',
alt: "Écran rond de la carte : Planètes, puis Terre au centre",
lien: '/docs/software/micropython/apprendre/bases/listes-et-textes',
},
{
titre: "Fonctions et erreurs",
texte: "Écrire ses propres fonctions, faire tourner une aiguille, rattraper une erreur.",
image: '/img/software/micropython/bases/trigonometrie.webp',
alt: "Écran rond de la carte : douze points gris en cercle et une aiguille jaune",
lien: '/docs/software/micropython/apprendre/bases/fonctions',
},
];

# Bases de Python

Dix-huit programmes courts, une notion chacun. Ils se lisent en une minute et se servent de l'écran, des boutons, de la LED ou d'un capteur, sans aucun montage. Aucune connaissance de Python n'est nécessaire.

<AccueilCartes cartes={cartes} />

## Comment s'en servir

1. **Lancer** le programme, avec le bouton **Ouvrir dans STeaMi Python** sous le code. Sans carte, le bouton **Essayer** de l'éditeur, avec **Simulateur** choisi, le lance sur la carte dessinée (voir [Le simulateur](../../outils/steami-python/simulateur/index.md)). Avec une carte branchée, **Essayer sur la carte** suffit.
2. **Changer** une valeur dans le code (un nombre, une couleur, un texte) et relancer, pour voir ce qu'elle fait.
3. **Relever le défi**. Une solution est repliée juste en dessous : l'ouvrir seulement après avoir cherché.

Dans STeaMi Python, ces programmes sont aussi dans l'onglet **Exemples**, groupe **Bases de Python**.

## Dans quel ordre ?

Les pages se suivent, de la plus simple à la plus avancée. Trois programmes peuvent attendre : [compter en binaire](./variables.md#binaire), [les lettres sont des nombres](./listes-et-textes.md#code-secret) et [cosinus et sinus](./fonctions.md#trigonometrie). Rien dans les autres n'en dépend.

## Et après ?

- [Réaliser un projet](../../projets/index.md) réunit ces notions dans des jeux, des mesures et des animations.
- [LED, boutons et pads](../../explorer/led-boutons/index.md), [Écran](../../explorer/ecran/index.md) et [Explorer la carte](../../explorer/index.md) présentent en détail ce que ces programmes utilisent.
- [STeaMi Python](../../outils/steami-python/index.md) aide pendant l'écriture : fiches de l'onglet **Référence**, complétion et erreurs soulignées.

:::note Pas encore essayés sur une carte

Ces programmes et les solutions des défis ont été essayés dans le simulateur de STeaMi Python, pas encore sur une carte.

:::
