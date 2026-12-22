---
title: Boutons et D-PAD
sidebar_position: 2
description: "Lire les boutons de la carte : appui, maintien, nombre d'appuis."
---

import { AccueilCartes } from '@site/src/components/AccueilSection';
import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore lextenseur -->

export const cartes = [
{
titre: 'Attendre un appui',
texte: "Arrêter le programme jusqu'à ce qu'un bouton soit pressé.",
image: '/img/software/micropython/jumelles/io-compteur-de-tapes-v1c.webp',
alt: "L'écran rond compte les appuis sur chaque bouton",
lien: '/docs/software/arduino/explorer/led-boutons/boutons/attendre',
ancres: ['attendre-un-appui'],
},
{
titre: 'Ne perdre aucun appui',
texte: 'Les appuis brefs faits pendant que le programme travaille.',
image: '/img/software/micropython/jumelles/io-compteur-de-tapes-v1c.webp',
alt: "L'écran rond compte les appuis sur chaque bouton",
lien: '/docs/software/arduino/explorer/led-boutons/boutons/appuis-brefs',
ancres: ['les-appuis-brefs-entre-deux-appels'],
},
{
titre: 'Compter les tapes',
texte: 'Combien de tapes en 20 secondes, bouton par bouton ?',
image: '/img/software/arduino/jumelles/io-compteur-de-tapes-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : Tapes en titre, une ligne par bouton (A, B, MENU, HAUT, BAS, GAUCHE, DROITE) à 0, et reste 17 s en jaune en bas",
lien: '/docs/software/arduino/explorer/led-boutons/boutons/compter',
ancres: ['compter-les-tapes'],
},
{
titre: 'Réagir au D-PAD avec des fonctions',
texte: 'Une fonction appelée à chaque appui sur une flèche.',
image: '/img/software/micropython/jumelles/io-compteur-de-tapes-v1c.webp',
alt: "L'écran rond compte les appuis sur chaque bouton",
lien: '/docs/software/arduino/explorer/led-boutons/boutons/dpad',
ancres: ['le-d-pad-et-les-callbacks-de-lextenseur'],
},
{
titre: 'Naviguer dans un menu',
texte: 'Choisir une ligne au D-PAD et la valider.',
image: '/img/software/micropython/projets/menu-navigation.webp',
alt: "L'écran rond affiche un menu de trois lignes : Batterie, choisie, Pression et Humidité",
lien: '/docs/software/arduino/explorer/led-boutons/boutons/menu',
},
{
titre: 'Sans les classes de la bibliothèque',
texte: "Lire les flèches du D-PAD par le pilote de l'extenseur.",
image: '/img/software/micropython/jumelles/io-compteur-de-tapes-v1c.webp',
alt: "L'écran rond compte les appuis sur chaque bouton",
lien: '/docs/software/arduino/explorer/led-boutons/boutons/pilote',
ancres: ['avec-le-driver-mcp23009e'],
},
{
titre: 'Allumer une LED par bouton',
texte: "Un appui allume une couleur, le suivant l'éteint.",
image: '/img/software/io/leds-v1c.webp',
alt: 'La carte STeaMi V1c avec sa LED allumée en jaune',
lien: '/docs/software/arduino/explorer/led-boutons/boutons/allumer',
},
];

La carte a sept boutons utilisateur : A, B et MENU, reliés directement au microcontrôleur, et les quatre flèches du D-PAD (UP, DOWN, LEFT, RIGHT), reliées à l'extenseur d'entrées-sorties MCP23009E. La classe `SteamiButtons` lit les sept de la même façon, sans s'occuper de l'extenseur.

Installation de la bibliothèque STeaMi, origine des croquis et bouton **Essayer sur la carte** : voir [LED, boutons et pads](/docs/software/arduino/explorer/led-boutons).

<AccueilCartes cartes={cartes} />

## Lire les sept boutons

Ce croquis écrit dans le moniteur série le nom de chaque bouton appuyé, une fois par appui :

```cpp file=.external/arduino-steami-sample/examples/io/boutons/boutons.ino

```

<EssayerExemple id="io/boutons" source="sample" />

Les boutons se désignent par `SteamiButton::A`, `B`, `MENU`, `UP`, `DOWN`, `LEFT` et `RIGHT`. Le croquis lit les sept toutes les 5 ms, et `wasPressed()` ne renvoie `true` qu'une fois par appui.

## Les méthodes

| Méthode               | Rôle                                                                                                                                                                                                                                |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `isPressed(bouton)`   | `true` tant que le bouton est enfoncé                                                                                                                                                                                               |
| `wasPressed(bouton)`  | `true` une fois par appui : l'appui est consommé, l'appel suivant renvoie `false` jusqu'au prochain appui                                                                                                                           |
| `wasReleased(bouton)` | de même, `true` une fois par relâchement                                                                                                                                                                                            |
| `getPresses(bouton)`  | le nombre d'appuis depuis le `getPresses()` précédent pour ce bouton, et remet ce compte à 0 (un appui fait entre `begin()` et le premier appel n'est pas compté) ; il plafonne à 255, comme `get_presses()` sur la carte micro:bit |
| `waitForPress()`      | attend, sans limite, un nouvel appui et renvoie le bouton ; `waitForPress(3000)` renvoie `SteamiButton::NONE` après 3 secondes sans appui. Les appuis faits avant l'appel ne comptent pas.                                          |

Si l'extenseur du D-PAD ne répond pas, `begin()` renvoie `false` avec le message `E10`, mais A, B et MENU fonctionnent quand même ; les flèches restent alors relâchées.

`wasPressed()` et `wasReleased()` sont des drapeaux : plusieurs appuis entre deux appels n'en donnent qu'un. `getPresses()` compte chaque appui, indépendamment de `wasPressed()` et de `waitForPress()`. Un bouton déjà enfoncé au démarrage du programme ne compte pas comme un appui.

Un contact mécanique rebondit : pendant quelques millisecondes, il s'ouvre et se ferme plusieurs fois. La bibliothèque prend un changement tout de suite, puis ignore les rebonds des 20 ms qui suivent, si bien qu'un appui ne compte qu'une fois.

L'exemple [**STeaMi → STEAMI_BOARD → Buttons**](/docs/software/arduino/reference/exemples/steami-board/entrees-sorties/boutons) affiche chaque appui et chaque relâchement des sept boutons.

**En faire un projet** : [Le jeu de Simon](/docs/software/arduino/projets/jeux/simon), [Le chronomètre de réaction](/docs/software/arduino/projets/jeux/reaction-timer), [Snake](/docs/software/arduino/projets/jeux/snake).

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/explorer/led-boutons/boutons) et [en blocs](/docs/software/blocs/explorer/led-boutons/boutons).
