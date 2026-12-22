---
title: Premiers programmes
sidebar_position: 1
description: "Faire clignoter la LED RGB, lire les boutons, jouer un son, écrire à l'écran et afficher la température en MicroPython sur la carte STeaMi."
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Faire clignoter la LED',
texte: 'Rouge, vert, bleu : un premier programme qui se voit.',
image: '/img/software/io/leds-v1c.webp',
alt: 'La carte STeaMi V1c avec sa LED allumée en jaune',
lien: '/docs/software/micropython/apprendre/premiers-programmes/led',
ancres: ['faire-clignoter-la-led-rgb'],
},
{
titre: 'Lire les boutons',
texte: 'Un duel de réflexes : le premier qui appuie allume sa LED.',
image: '/img/software/fiches/bouton.webp',
alt: "La carte STeaMi vue de face, avec l'emplacement de ses boutons",
lien: '/docs/software/micropython/apprendre/premiers-programmes/boutons',
ancres: ['lire-les-boutons'],
},
{
titre: 'Jouer un son',
texte: 'Une note tant que le bouton est appuyé.',
image: '/img/software/io/buzzer-v1c.svg',
alt: 'Dessin du dos de la carte STeaMi V1c, centré sur le buzzer rond',
lien: '/docs/software/micropython/apprendre/premiers-programmes/son',
ancres: ['jouer-un-son'],
},
{
titre: "Écrire à l'écran",
texte: 'Un titre, un cœur et une ligne de tirets.',
image: '/img/software/fiches/i10-texte.webp',
alt: 'Écran rond de la STeaMi V1c : Hello World en haut, <3 au centre, une ligne de tirets en bas',
lien: '/docs/software/micropython/apprendre/premiers-programmes/texte',
},
{
titre: "Afficher la température à l'écran",
texte: "Une mesure sur l'écran rond.",
image: '/img/software/blocs/premier-programme-v1c.webp',
alt: "L'écran rond affiche Bonjour et la température",
lien: '/docs/software/micropython/apprendre/premiers-programmes/ecran',
},
{
titre: 'Le tour de la carte en un programme',
texte: 'Une démo à menus : LED, boutons, buzzer, capteurs, écran et Bluetooth.',
image: '/img/software/micropython/activites/demo-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : MENU en haut, puis LED, sélectionné, BOUTONS, BUZZER, CAPTEURS et GESTES",
lien: '/docs/software/micropython/apprendre/premiers-programmes/demo',
ancres: ['demo'],
},
];

<!-- cspell:ignore asyncio activites -->

# Premiers programmes

Six programmes, à suivre dans l'ordre. Le premier fait clignoter une LED ; la démo, à la fin, fait le tour de la carte. Les programmes utilisent la bibliothèque `steami`, déjà présente dans le firmware. Les pages sur la LED et les boutons montrent aussi comment piloter les broches directement, avec `machine.Pin`.

Les cinq premiers programmes fonctionnent de la même façon sur les V1a, V1b et V1c. Le bouton **Essayer sur la carte** les lance depuis le navigateur (voir [Premier essai pas à pas](/docs/software/micropython/demarrer/premier-essai)). Pour les lancer depuis l'ordinateur, voir [mpremote](/docs/software/micropython/outils/mpremote) ou [Thonny](/docs/software/micropython/outils/thonny).

<AccueilCartes cartes={cartes} />

## Noms des broches

La LED RGB, les boutons A, B et MENU, le buzzer et le port série sont reliés directement au microcontrôleur STM32WB55. Le firmware MicroPython de la carte nomme les broches. Il est inutile de connaître les numéros de broches du microcontrôleur : `Pin("LED_RED")` suffit.

| Nom de broche | Élément de la carte          | Logique                |
| ------------- | ---------------------------- | ---------------------- |
| `LED_RED`     | LED RGB, canal rouge         | `1` = allumée          |
| `LED_GREEN`   | LED RGB, canal vert          | `1` = allumée          |
| `LED_BLUE`    | LED RGB, canal bleu          | `1` = allumée          |
| `LED_BLE`     | LED bleue Bluetooth          | `1` = allumée          |
| `A_BUTTON`    | bouton A (partagé avec P5)   | `0` = appuyé, pull-up  |
| `B_BUTTON`    | bouton B (partagé avec P11)  | `0` = appuyé, pull-up  |
| `MENU_BUTTON` | bouton MENU                  | `0` = appuyé, pull-up  |
| `SPEAKER`     | buzzer                       | `tone()` / `no_tone()` |
| `print()`     | port série USB (via DAPLink) | 115200 bauds           |

Ce sont les mêmes noms qu'en Arduino. Les quatre boutons directionnels (D-PAD) ne sont pas reliés directement au microcontrôleur : ils passent par un circuit d'extension d'entrées-sorties. Ils se lisent avec la classe `Buttons` de la couche `steami` (voir [Boutons et D-PAD](/docs/software/micropython/explorer/led-boutons/boutons)), qui lit aussi A, B et MENU.

## Étapes suivantes

- [Bases de Python](/docs/software/micropython/apprendre/bases) : variables, conditions, boucles et fonctions, un programme court et un défi pour chacune.
- [Installation du firmware](/docs/software/micropython/demarrer/installation) : le firmware MicroPython et ses drivers.
- [Explorer la carte](/docs/software/micropython/explorer) : lire les capteurs de la carte.
- [Écran](/docs/software/micropython/explorer/ecran) : dessiner et afficher des mesures sur l'écran rond.
