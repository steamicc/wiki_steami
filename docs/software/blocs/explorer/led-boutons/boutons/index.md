---
title: Boutons et D-PAD
sidebar_position: 2
description: Lire les sept boutons de la carte STeaMi avec les blocs, y compris le nombre d'appuis et l'attente d'un appui.
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Attendre un appui',
texte: "Arrêter le programme jusqu'à ce qu'un bouton soit pressé.",
image: '/img/software/micropython/jumelles/io-compteur-de-tapes-v1c.webp',
alt: "L'écran rond compte les appuis sur chaque bouton",
lien: '/docs/software/blocs/explorer/led-boutons/boutons/attendre',
ancres: ['attendre-un-appui'],
},
{
titre: 'Compter les tapes',
texte: 'Compter chaque appui sur A et changer la LED verte à chaque fois.',
image: '/img/software/micropython/jumelles/io-compteur-de-tapes-v1c.webp',
alt: "L'écran rond compte les appuis sur chaque bouton",
lien: '/docs/software/blocs/explorer/led-boutons/boutons/compter',
ancres: ['compter-les-tapes'],
},
{
titre: 'Allumer une LED par bouton',
texte: 'Chaque appui sur A, B ou Menu allume ou éteint une couleur de la LED.',
image: '/img/software/io/leds-v1c.webp',
alt: 'La carte STeaMi V1c avec sa LED allumée',
lien: '/docs/software/blocs/explorer/led-boutons/boutons/allumer',
},
{
titre: 'Ne perdre aucun appui',
texte: 'Compter les appuis faits pendant que le programme attend.',
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c vue de dessus',
lien: '/docs/software/blocs/explorer/led-boutons/boutons/appuis-brefs',
},
{
titre: 'Naviguer dans un menu',
texte: "Choisir une mesure avec la croix et l'afficher.",
image: '/img/software/blocs/ecrans/menu.webp',
alt: 'Écran rond de la carte : MENU, puis Batterie, Pression et Humidité, la ligne Pression en surbrillance',
lien: '/docs/software/blocs/explorer/led-boutons/boutons/menu',
},
];

La carte a sept boutons : A, B et Menu, et les quatre flèches du D-PAD. Les mêmes blocs les lisent tous.

<ChoixEditeur />

<AccueilCartes cartes={cartes} />

## Lire les sept boutons

Les blocs de boutons ont un menu qui choisit le bouton : A, B, Menu, et les quatre flèches Haut, Bas, Gauche et Droite.

## Les méthodes

<Vittascience>

| Bloc                                                                        | Ce qu'il donne                                                                         |
| --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| **le bouton … est appuyé**                                                  | vrai tant que le bouton est enfoncé                                                    |
| **le bouton … a été appuyé** (même bloc, autre choix)                       | vrai si le bouton a été appuyé depuis la dernière question, même brièvement            |
| **le bouton … a été relâché** (même bloc, autre choix)                      | vrai si le bouton a été relâché depuis la dernière question                            |
| **nombre d'appuis sur le bouton …**                                         | le nombre d'appuis depuis la dernière question                                         |
| **attendre l'appui sur un bouton**                                          | arrête le programme jusqu'à un appui                                                   |
| **attendre un appui pendant … ms et renvoyer le bouton**                    | attend un appui au plus ce temps, et donne le nom du bouton                            |
| **si le bouton … appuyé alors**                                             | exécute les blocs qu'il contient quand le bouton est appuyé (ou, autre choix, relâché) |
| **le bouton nommé … est appuyé**, **nombre d'appuis sur le bouton nommé …** | les mêmes, pour un bouton dont le nom vient d'une variable ou d'un calcul              |

</Vittascience>

<MakeCode>

| Bloc                                                            | Ce qu'il donne                                                                    |
| --------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| **le bouton … est appuyé**                                      | vrai tant que le bouton est enfoncé                                               |
| **le bouton … a été appuyé** (même bloc, autre choix)           | vrai si le bouton a été appuyé depuis la dernière question, même brièvement       |
| **le bouton … a été relâché** (même bloc, autre choix)          | vrai si le bouton a été relâché depuis la dernière question                       |
| **nombre d'appuis sur le bouton …**                             | le nombre d'appuis depuis la dernière question                                    |
| **attendre l'appui sur un bouton**                              | arrête le programme jusqu'à un appui                                              |
| **prochain bouton appuyé**                                      | attend un appui sans fin, et donne le bouton                                      |
| **bouton appuyé avant … ms**                                    | attend un appui au plus ce temps, et donne le bouton, ou 0 si personne n'a appuyé |
| **bouton …**                                                    | un bouton, pour le comparer avec celui que donnent les deux blocs précédents      |
| **quand le bouton … est appuyé** (ou, autre choix, est relâché) | lance les blocs qu'il contient à chaque appui, à côté du reste du programme       |

Tous sont dans la catégorie **Boutons**.

</MakeCode>

## Les appuis brefs entre deux appels

Un programme ne lit pas toujours les boutons au bon moment : il dessine, attend une mesure ou dort. Le choix **a été appuyé** retrouve quand même, à la question suivante, un appui bref fait entre-temps. Le choix **est appuyé** le manquerait, puisqu'il ne dit que si le bouton est enfoncé au moment de la question.

## Le D-PAD et les callbacks de l'expandeur

<Vittascience>

Les quatre flèches passent par l'expandeur de la carte, que la bibliothèque surveille elle-même. Les blocs les lisent comme A, B et Menu. Les callbacks, qui appellent une fonction à chaque changement, n'ont pas de bloc : voir [Réagir au D-PAD avec des fonctions](/docs/software/micropython/explorer/led-boutons/boutons/dpad), en MicroPython.

</Vittascience>

<MakeCode>

Les quatre flèches passent par l'expandeur de la carte, que la bibliothèque surveille elle-même. Les blocs les lisent comme A, B et MENU. Pour lancer des blocs à chaque changement, sans boucle, utiliser **quand le bouton … est appuyé**.

</MakeCode>

**En faire un projet** : [Snake](/docs/software/blocs/projets/jeux/snake), [Puissance 4](/docs/software/blocs/projets/jeux/tic-tac-toe).

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/explorer/led-boutons/boutons) et [en Arduino](/docs/software/arduino/explorer/led-boutons/boutons).
