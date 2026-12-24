---
title: Boutons et D-PAD
sidebar_position: 2
description: "Lire les boutons de la carte : appui, maintien, nombre d'appuis."
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore lexpandeur -->

export const cartes = [
{
titre: 'Attendre un appui',
texte: "Arrêter le programme jusqu'à ce qu'un bouton soit pressé.",
image: '/img/software/micropython/jumelles/io-compteur-de-tapes-v1c.webp',
alt: "L'écran rond compte les appuis sur chaque bouton",
lien: '/docs/software/micropython/explorer/led-boutons/boutons/attendre',
ancres: ['attendre-un-appui'],
},
{
titre: 'Ne perdre aucun appui',
texte: 'Les appuis brefs faits pendant que le programme travaille.',
image: '/img/software/micropython/jumelles/io-compteur-de-tapes-v1c.webp',
alt: "L'écran rond compte les appuis sur chaque bouton",
lien: '/docs/software/micropython/explorer/led-boutons/boutons/appuis-brefs',
ancres: ['les-appuis-brefs-entre-deux-appels'],
},
{
titre: 'Compter les tapes',
texte: 'Combien de tapes en 20 secondes, bouton par bouton ?',
image: '/img/software/micropython/activites/compteur-de-tapes-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : reste 17 s en haut, puis les compteurs des boutons A, B, MENU, HAUT, BAS, GAUCHE et DROITE, tous à 0, et Tapez ! en bas",
lien: '/docs/software/micropython/explorer/led-boutons/boutons/compter',
ancres: ['compter-les-tapes'],
},
{
titre: 'Réagir au D-PAD avec des fonctions',
texte: 'Une fonction appelée à chaque appui sur une flèche.',
image: '/img/software/micropython/jumelles/io-compteur-de-tapes-v1c.webp',
alt: "L'écran rond compte les appuis sur chaque bouton",
lien: '/docs/software/micropython/explorer/led-boutons/boutons/dpad',
ancres: ['le-d-pad-et-les-callbacks-de-lexpandeur'],
},
{
titre: 'Naviguer dans un menu',
texte: 'Choisir une ligne au D-PAD et la valider.',
image: '/img/software/micropython/projets/menu-navigation.webp',
alt: "L'écran rond affiche un menu de trois lignes : Batterie, choisie, Pression et Humidité",
lien: '/docs/software/micropython/explorer/led-boutons/boutons/menu',
},
{
titre: 'Sans les classes de la bibliothèque',
texte: 'Lire les boutons A, B et MENU par leurs broches.',
image: '/img/software/micropython/jumelles/io-compteur-de-tapes-v1c.webp',
alt: "L'écran rond compte les appuis sur chaque bouton",
lien: '/docs/software/micropython/explorer/led-boutons/boutons/pilote',
ancres: ['sans-la-couche-steami'],
},
{
titre: 'Allumer une LED par bouton',
texte: "Un appui allume une couleur, le suivant l'éteint.",
image: '/img/software/io/leds-v1c.webp',
alt: 'La carte STeaMi V1c avec sa LED allumée en jaune',
lien: '/docs/software/micropython/explorer/led-boutons/boutons/allumer',
},
];

La carte a sept boutons utilisateur : A, B et MENU, reliés directement au microcontrôleur, et les quatre flèches du D-PAD (UP, DOWN, LEFT, RIGHT), reliées à l'expandeur d'entrées-sorties MCP23009E du bus I²C interne. Tous sont actifs à l'état bas : un appui relie la broche à la masse.

La classe `Buttons` de la couche [`steami`](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami) lit les sept boutons de la même façon, sans s'occuper de l'expandeur. C'est l'équivalent MicroPython de la classe `SteamiButtons` de la bibliothèque Arduino (voir [Boutons et D-PAD](/docs/software/arduino/explorer/led-boutons/boutons) en Arduino).

<AccueilCartes cartes={cartes} />

## Lire les sept boutons

Ce programme de la bibliothèque affiche chaque appui et chaque relâchement :

```python file=.external/micropython-steami-lib/lib/steami/examples/buttons.py

```

Au lancement, après la ligne de la bibliothèque qui donne la release de la carte (`[STeaMi] Board …`), il affiche `Buttons ready.`, puis une ligne par appui et par relâchement. Un appui bref sur A, puis deux appuis sur UP, donnent :

```text
Buttons ready.
A pressed (+1, total 1)
A released
UP pressed (+1, total 1)
UP released
UP pressed (+1, total 2)
UP released
```

Le premier nombre est le nombre d'appuis arrivés depuis le tour de boucle précédent, le second le total pour ce bouton depuis le lancement : chaque bouton a son propre total. Les noms des boutons sont des textes : `"A"`, `"B"`, `"MENU"`, `"UP"`, `"DOWN"`, `"LEFT"` et `"RIGHT"`. Un autre nom lève `ValueError`.

Si l'expandeur ne répond pas, `begin()` renvoie `False` et le programme affiche `D-pad unavailable:` suivi de la raison (`error()`) : A, B et MENU marchent quand même, et les flèches restent lues relâchées. Les appuis comptent à partir du premier appel qui lit les boutons (`is_pressed()`, `was_pressed()`, `get_presses()`…), pas à partir de `begin()` : un appui fait avant cet appel, ou un bouton déjà enfoncé à ce moment, ne compte pas.

L'exemple est détaillé dans [Exemples STEAMI](/docs/software/micropython/reference/exemples/steami-board/entrees-sorties/boutons).

## Les méthodes

| Méthode                        | Résultat                                                                                                                                                                        |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `is_pressed(nom)`              | `True` tant que le bouton est enfoncé                                                                                                                                           |
| `was_pressed(nom)`             | `True` une fois par appui, depuis la question précédente pour ce bouton                                                                                                         |
| `was_released(nom)`            | `True` une fois par relâchement, depuis la question précédente pour ce bouton                                                                                                   |
| `get_presses(nom)`             | Le nombre d'appuis depuis le `get_presses()` précédent pour ce bouton, puis 0. Il s'arrête à 255, comme `get_presses()` sur la carte micro:bit                                  |
| `wait_for_press(timeout_ms)`   | Attend un nouvel appui et renvoie le nom du bouton ; `None` au bout de `timeout_ms` millisecondes. Sans argument, attend sans limite                                            |
| `begin()`, `error()`, `chip()` | Comme pour les capteurs (voir [Avant de commencer](/docs/software/micropython/reference/capteurs#avant-de-commencer)) : `begin()` renvoie `True` si l'expandeur du D-PAD répond |

`was_pressed()` et `was_released()` sont des drapeaux : plusieurs appuis entre deux questions n'en donnent qu'un. `get_presses()` compte chaque appui, indépendamment de `was_pressed()` et de `wait_for_press()` : c'est lui qu'utilise le programme de [Lire les sept boutons](#lire-les-sept-boutons). L'anti-rebond est le même qu'en Arduino : un changement est pris tout de suite, puis les rebonds des 20 ms qui suivent sont ignorés.

Exemples à essayer sur la carte : [Exemples MCP23009E](/docs/software/micropython/reference/exemples/mcp23009e).

**En faire un projet** : [Le jeu de Simon](/docs/software/micropython/projets/jeux/simon), [Le chronomètre de réaction](/docs/software/micropython/projets/jeux/reaction-timer), [Snake](/docs/software/micropython/projets/jeux/snake).

## Voir aussi

- La même page [en Arduino](/docs/software/arduino/explorer/led-boutons/boutons) et [en blocs](/docs/software/blocs/explorer/led-boutons/boutons).
