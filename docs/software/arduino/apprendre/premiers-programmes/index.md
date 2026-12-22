---
title: Premiers programmes
sidebar_position: 1
description: "Faire clignoter la LED RGB, lire les boutons, jouer un son, écrire à l'écran et afficher la température en Arduino sur la carte STeaMi."
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Faire clignoter la LED',
texte: 'Rouge, vert, bleu : un premier programme qui se voit.',
image: '/img/software/io/leds-v1c.webp',
alt: 'La carte STeaMi V1c avec sa LED allumée en jaune',
lien: '/docs/software/arduino/apprendre/premiers-programmes/led',
ancres: ['faire-clignoter-la-led-rgb'],
},
{
titre: 'Lire les boutons',
texte: 'Un duel de réflexes : le premier qui appuie allume sa LED.',
image: '/img/software/fiches/bouton.webp',
alt: "La carte STeaMi vue de face, avec l'emplacement de ses boutons",
lien: '/docs/software/arduino/apprendre/premiers-programmes/boutons',
ancres: ['lire-les-boutons'],
},
{
titre: 'Jouer un son',
texte: 'Une note tant que le bouton est appuyé.',
image: '/img/software/io/buzzer-v1c.svg',
alt: 'Dessin du dos de la carte STeaMi V1c, centré sur le buzzer rond',
lien: '/docs/software/arduino/apprendre/premiers-programmes/son',
ancres: ['jouer-un-son'],
},
{
titre: "Écrire à l'écran",
texte: 'Un titre, un cœur et une ligne de tirets.',
image: '/img/software/fiches/i10-texte.webp',
alt: 'Écran rond de la STeaMi V1c : Hello World en haut, <3 au centre, une ligne de tirets en bas',
lien: '/docs/software/arduino/apprendre/premiers-programmes/texte',
},
{
titre: "Afficher la température à l'écran",
texte: "Une mesure sur l'écran rond.",
image: '/img/software/blocs/premier-programme-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : Bonjour en haut, 26.4 °C au centre",
lien: '/docs/software/arduino/apprendre/premiers-programmes/ecran',
ancres: ['afficher-la-température-à-lécran'],
},
{
titre: 'Le tour de la carte en un programme',
texte: 'Une démo à menus : LED, boutons, buzzer, capteurs, écran et Bluetooth.',
image: '/img/software/arduino/activites/demo-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : MENU en haut, puis LED, sélectionné avec une flèche sur une barre claire, BOUTONS, BUZZER, CAPTEURS, GESTES et ÉCRAN",
lien: '/docs/software/arduino/apprendre/premiers-programmes/demo',
ancres: ['demo'],
},
];

<!-- cspell:ignore activites lécran -->

# Premiers programmes

Six croquis, à suivre dans l'ordre. Le premier fait clignoter une LED ; la démo, à la fin, fait le tour de la carte. Presque tous demandent la [bibliothèque STeaMi](/docs/software/arduino/demarrer/installation). Les pages sur la LED, les boutons et le son montrent aussi les fonctions Arduino habituelles (`pinMode`, `digitalWrite`, `digitalRead`, `tone`), qui se passent de bibliothèque.

Les cinq premiers croquis fonctionnent de la même façon sur les V1a, V1b et V1c. Le bouton **Essayer sur la carte** les envoie déjà compilés. Pour les compiler soi-même, configurer d'abord l'Arduino IDE (voir [Installer l'Arduino IDE](/docs/software/arduino/outils/arduino-ide)).

Les croquis viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), sous licence GPL-3.0.

<AccueilCartes cartes={cartes} />

## Noms des broches

La LED RGB, les boutons A, B et MENU, le buzzer et le port série sont reliés directement au microcontrôleur STM32WB55. La définition de la carte fournit des noms prêts à l'emploi. Il est inutile de connaître les numéros de broches du microcontrôleur.

| Nom Arduino   | Élément de la carte          | Logique                        |
| ------------- | ---------------------------- | ------------------------------ |
| `LED_RED`     | LED RGB, canal rouge         | `HIGH` = allumée               |
| `LED_GREEN`   | LED RGB, canal vert          | `HIGH` = allumée               |
| `LED_BLUE`    | LED RGB, canal bleu          | `HIGH` = allumée               |
| `LED_BLE`     | LED bleue Bluetooth          | `HIGH` = allumée               |
| `A_BUTTON`    | bouton A (partagé avec P5)   | `LOW` = appuyé, pull-up        |
| `B_BUTTON`    | bouton B (partagé avec P11)  | `LOW` = appuyé, pull-up        |
| `MENU_BUTTON` | bouton MENU                  | `LOW` = appuyé, pull-up        |
| `SPEAKER`     | buzzer                       | `tone()` / `noTone()`          |
| `Serial`      | port série USB (via DAPLink) | 115200 bauds dans les exemples |

`LED_BUILTIN` désigne le canal bleu de la LED RGB.

Les quatre boutons directionnels (D-PAD) ne sont pas reliés directement au microcontrôleur : ils passent par un circuit d'extension d'entrées-sorties. Ils se lisent avec la classe `SteamiButtons` ou le driver `SteamiMCP23009E` de la bibliothèque STeaMi (voir [Boutons et D-PAD](/docs/software/arduino/explorer/led-boutons/boutons)).

## Étapes suivantes

- [Bibliothèques STeaMi](/docs/software/arduino/demarrer/installation) : installer les drivers des capteurs.
- [Explorer la carte](/docs/software/arduino/explorer) : lire les capteurs de la carte.
- [Écran](/docs/software/arduino/explorer/ecran) : dessiner et afficher des mesures sur l'écran rond.
