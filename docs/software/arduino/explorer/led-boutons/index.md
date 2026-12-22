---
title: LED, boutons et pads
sidebar_position: 1
description: Les boutons, la LED RGB et les pads de la carte STeaMi en Arduino, avec le nom de leurs broches.
---

import DiagrammeCliquable from '@site/src/components/DiagrammeCliquable';
import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Boutons et D-PAD',
texte: 'Les sept boutons A, B, MENU et les quatre flèches du D-PAD : lecture, appuis brefs, comptage des tapes.',
image: '/img/software/arduino/jumelles/io-compteur-de-tapes-v1c.webp',
alt: "L'écran rond compte les appuis sur chaque bouton, avec le temps restant",
lien: '/docs/software/arduino/explorer/led-boutons/boutons',
ancres: ['boutons-et-d-pad', 'attendre-un-appui', 'les-appuis-brefs-entre-deux-appels', 'compter-les-tapes', 'le-d-pad-et-les-callbacks-de-lextenseur', 'avec-le-driver-mcp23009e'],
},
{
titre: 'LEDs',
texte: 'La LED RGB et la LED bleue Bluetooth, avec les programmes pour les allumer et les faire clignoter.',
image: '/img/software/io/leds-v1c.webp',
alt: "La carte STeaMi V1c avec sa LED RGB allumée en jaune et l'écran qui affiche les LED rouge et verte",
lien: '/docs/software/arduino/explorer/led-boutons/leds',
ancres: ['leds', 'avec-les-broches', 'led-basic-toggle', 'led-blink', 'pwm-servo-sweep'],
},
{
titre: 'Pads',
texte: 'Les quatre pads pour pinces crocodile P24, P25, P28 et P29, en entrée et en sortie.',
image: '/img/software/io/pads-v1c.webp',
alt: "Le haut de la carte STeaMi V1c : les pastilles dorées pour pinces crocodile en arc autour de l'écran",
lien: '/docs/software/arduino/explorer/led-boutons/pads',
ancres: ['pads', 'les-pads-avec-le-driver-mcp23009e'],
},
];

<!-- cspell:ignore lextenseur -->

# LED, boutons et pads

Les croquis de ces pages, sauf les exemples **Led** et **Pads** de la bibliothèque, viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), où chacun est compilé pour la STeaMi. Ils y sont republiés sous licence GPL-3.0. Le bouton **Essayer sur la carte** au-dessus du croquis envoie sur la carte le programme compilé. Chaque programme affiche ses mesures dans le moniteur série, à 115200 bauds.

Avant de commencer, installer la bibliothèque STeaMi : voir [Avant de commencer](/docs/software/arduino/reference/capteurs#avant-de-commencer) sur la page Les capteurs : classes et composants.

Cette page présente les entrées et les sorties de la carte : les sept boutons, la LED RGB et les pads pour pinces crocodile de l'extenseur. Le [buzzer](/docs/software/arduino/explorer/son/buzzer) et les [broches du connecteur edge](/docs/software/arduino/explorer/broches/connecteur) ont leur page. Les boutons, les LEDs, le buzzer, les pads et le connecteur edge sont câblés de la même façon sur les trois releases (voir [Révisions de la carte](/docs/hardware/revisions)) : les programmes de ces pages tournent tels quels sur la V1a, la V1b et la V1c. Les noms de broches (`P0`, `LED_RED`, `SPEAKER`…) viennent de la variante STeaMi du cœur STM32duino.

<DiagrammeCliquable consigne="Cliquer sur une étiquette pour ouvrir sa page." src="/img/diagrams/carte-v1c-entrees-sorties.svg" width={1000} height={1060} alt="Carte STeaMi V1c. Face avant : boutons A, B et MENU, pavé directionnel D-PAD, LED RGB, pastilles crocodile et connecteur de bord micro:bit. Face arrière, en petit : buzzer." />

## Noms des broches

La LED RGB, les boutons A, B et MENU, le buzzer et le port série sont reliés directement au microcontrôleur STM32WB55. La définition de la carte fournit des noms prêts à l'emploi : il est inutile de connaître les numéros de broches du microcontrôleur.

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

Les quatre boutons directionnels (D-PAD) ne sont pas reliés directement au microcontrôleur : ils passent par un circuit d'extension d'entrées-sorties. Ils se lisent avec la classe `SteamiButtons` ou le pilote `SteamiMCP23009E` de la bibliothèque STeaMi (voir [Boutons et D-PAD](/docs/software/arduino/explorer/led-boutons/boutons)).

## Les pages

<AccueilCartes cartes={cartes} />

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/explorer/led-boutons) et [en blocs](/docs/software/blocs/explorer/led-boutons).
- [Premiers programmes](/docs/software/arduino/apprendre/premiers-programmes) : la LED, les boutons, le son et l'écran, pour débuter
- [Broches et bus](/docs/software/arduino/explorer/broches) : bus I²C et SPI du connecteur edge, liaisons série
- [Boutons](/docs/hardware/main-components/buttons-audio), [LEDs](/docs/hardware/main-components/leds) et [Broches du connecteur edge](/docs/hardware/main-components/connectors/edge-connector) : le câblage de la carte
