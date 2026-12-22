---
title: Petits projets
sidebar_position: 10.5
description: '26 petits projets MicroPython pour la carte STeaMi, sans montage : jeux, instruments de mesure, animations, modèles scientifiques et projets à plusieurs cartes, avec un défi et sa solution pour chacun.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore projets -->

export const cartes = [
{
titre: "Jeux et défis",
texte: "Dé, pierre-feuille-ciseaux, quiz, tir à la corde, course à l'œuf, devinettes.",
image: '/img/software/micropython/projets/quiz-tables.webp',
alt: "Écran rond de la carte : une multiplication et deux réponses, A et B",
lien: '/docs/software/micropython/petits-projets/jeux',
},
{
titre: "Mesurer autour de soi",
texte: "Compter ses pas et ses étages, comparer des isolants, mesurer une vitesse.",
image: '/img/software/micropython/projets/thermometre-mini-maxi.webp',
alt: "Écran rond de la carte : un cadran gradué et trois aiguilles, bleue, blanche et rouge",
lien: '/docs/software/micropython/petits-projets/mesurer',
},
{
titre: "Créer et animer",
texte: "Un badge, une bougie à souffler, un métronome, une tortue qui dessine, un tour de magie.",
image: '/img/software/micropython/projets/bougie.webp',
alt: "Écran rond de la carte : une bougie allumée",
lien: '/docs/software/micropython/petits-projets/creer',
},
{
titre: "Simuler et modéliser",
texte: "Les états de la matière, le nombre pi au hasard et le jeu de la vie.",
image: '/img/software/micropython/projets/pi-au-hasard.webp',
alt: "Écran rond de la carte : des points jaunes dans un disque et bleus autour",
lien: '/docs/software/micropython/petits-projets/modeles',
},
{
titre: "À plusieurs cartes",
texte: "Patate chaude, lucioles qui s'accordent, alarme de porte et épidémie, par radio.",
image: '/img/software/micropython/projets/lucioles.webp',
alt: "Écran rond de la carte : une luciole au ventre allumé",
lien: '/docs/software/micropython/petits-projets/plusieurs-cartes',
},
];

# Petits projets

Vingt-six programmes d'une page à lancer, comprendre et transformer. Aucun montage : tout est sur la carte. Seuls le tour de magie et l'alarme de porte demandent un petit aimant, et quatre projets se jouent à plusieurs cartes.

<AccueilCartes cartes={cartes} />

## Choisir un projet

| Envie                             | Projets                                                                                                                                               |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Commencer par un programme court  | [sept secondes](./jeux.md#sept-secondes), [la boule magique](./jeux.md#boule-magique), [la respiration](./creer.md#respiration)                       |
| Jouer à deux avec une seule carte | [le tir à la corde](./jeux.md#tir-a-la-corde), [le mot sur le front](./jeux.md#mot-sur-le-front)                                                      |
| Faire une expérience de sciences  | [les isolants phoniques](./mesurer.md#isolant-phonique), [la vitesse](./mesurer.md#vitesse), [les états de la matière](./modeles.md#etats-matiere)    |
| Réviser les maths                 | [le quiz des tables](./jeux.md#quiz-tables), [le dé](./jeux.md#de), [pi au hasard](./modeles.md#pi-au-hasard), [la tortue](./creer.md#tortue)         |
| Faire participer toute la classe  | [l'épidémie](./plusieurs-cartes.md#epidemie), [les lucioles](./plusieurs-cartes.md#lucioles), [la patate chaude](./plusieurs-cartes.md#patate-chaude) |

Les notions utilisées (listes, fonctions, boucles) sont expliquées une par une dans [Bases de Python](../bases-python/index.md).

## Du programme au projet

1. **Lancer** le programme avec **Ouvrir dans STeaMi Python**, d'abord sur la carte simulée. Dans l'éditeur, ces projets sont aussi dans l'onglet **Exemples**, groupe **Petits projets**.
2. **Changer les constantes**, les noms en majuscules au début du code : une durée, un seuil, une liste de mots.
3. **Relever le défi**, puis comparer avec la solution repliée.
4. **Garder le programme sur la carte** : **Envoyer sur la carte** l'enregistre, et il démarre seul sur batterie (voir [Essayer et envoyer sur la carte](../outils/steami-python/carte.md)).

:::note Pas encore essayés sur une carte

Ces programmes et les solutions des défis ont été essayés dans le simulateur de STeaMi Python, pas encore sur une carte. Les seuils qui dépendent d'un capteur (pas, souffle, aimant, signal radio) sont à ajuster.

:::
