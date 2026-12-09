---
title: Entrées et sorties
sidebar_position: 7
---

import DiagrammeCliquable from '@site/src/components/DiagrammeCliquable';
import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Boutons et D-PAD',
texte: 'Les sept boutons A, B, MENU et les quatre flèches du D-PAD : lecture, appuis brefs, comptage des tapes.',
image: '/img/software/micropython/jumelles/io-compteur-de-tapes-v1c.png',
alt: "L'écran rond compte les appuis sur chaque bouton, avec le temps restant",
lien: '/docs/software/micropython/io/boutons',
ancres: ['boutons', 'lire-les-sept-boutons', 'les-méthodes', 'attendre-un-appui', 'les-appuis-brefs-entre-deux-appels', 'compter-les-tapes', 'le-d-pad-et-les-callbacks-de-lexpandeur', 'autres-exemples-du-d-pad', 'sans-la-couche-steami'],
},
{
titre: 'LEDs',
texte: 'La LED RGB et la LED bleue Bluetooth, avec les programmes pour les allumer et les faire clignoter.',
image: '/img/software/io/leds-v1c.png',
alt: "La carte STeaMi V1c avec sa LED RGB allumée en jaune et l'écran qui affiche les LED rouge et verte",
lien: '/docs/software/micropython/io/leds',
ancres: ['leds', 'avec-les-broches', 'led-basic-toggle', 'led-blink', 'pwm-servo-sweep'],
},
{
titre: 'Buzzer',
texte: 'Jouer un son ou une mélodie avec le buzzer de la carte.',
image: '/img/software/io/buzzer-v1c.svg',
alt: 'Dessin du dos de la carte STeaMi V1c, centré sur le buzzer rond, avec des ondes sonores de part et d’autre',
lien: '/docs/software/micropython/io/buzzer',
ancres: ['buzzer'],
},
{
titre: 'Pads',
texte: 'Les quatre pads pour pinces crocodile P24, P25, P28 et P29, en entrée et en sortie.',
image: '/img/software/io/pads-v1c.jpg',
alt: "Le haut de la carte STeaMi V1c : les pastilles dorées pour pinces crocodile en arc autour de l'écran",
lien: '/docs/software/micropython/io/pads',
ancres: ['pads-de-lexpandeur', 'les-pads-avec-le-driver-mcp23009e'],
},
{
titre: 'Broches du connecteur edge',
texte: 'Sortie numérique, entrée numérique, entrée analogique et sortie PWM sur le connecteur edge.',
image: '/img/software/io/broches-v1c.jpg',
alt: 'Le connecteur edge de la carte STeaMi V1c : les cinq grandes pastilles percées et les contacts fins dorés, avec leurs noms imprimés au-dessus',
lien: '/docs/software/micropython/io/broches',
ancres: ['broches-du-connecteur-edge', 'sortie-numérique', 'entrée-numérique', 'entrée-analogique', 'sortie-pwm'],
},
];

<!-- cspell:ignore lexpandeur -->

# Entrées et sorties en MicroPython

Cette page présente les entrées et les sorties de la carte STeaMi en MicroPython : les sept boutons, la LED RGB, le buzzer, les pads pour pinces crocodile de l'expandeur et les broches du connecteur edge, en entrée, en sortie, en entrée analogique et en PWM. Chaque programme affiche ce qu'il fait avec `print()`, dans la console du bouton **Essayer sur la carte** (voir [Premier essai pas à pas](/docs/software/micropython/premier-essai)), dans [Thonny](/docs/software/micropython/outils/thonny) ou dans [mpremote](/docs/software/micropython/outils/mpremote).

Les boutons, les LEDs, le buzzer, les pads et le connecteur edge sont câblés de la même façon sur les trois releases (voir [Révisions de la carte](/docs/hardware/revisions)) : les programmes de ces pages tournent tels quels sur la V1a, la V1b et la V1c. Les noms de broches viennent du [fichier des broches](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/ports/stm32/boards/STEAM32_WB55RG/pins.csv) du firmware (fork [micropython-steami](https://github.com/steamicc/micropython-steami/tree/stm32-steami-rev1d-final), branche `stm32-steami-rev1d-final`) ; les fonctions `steami` viennent de la bibliothèque [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib), gelée dans ce firmware.

## Ce qui est sur la carte

<DiagrammeCliquable consigne="Cliquer sur une étiquette pour ouvrir sa page." src="/img/diagrams/carte-v1c-entrees-sorties.svg" width={1000} height={1060} alt="Carte STeaMi V1c. Face avant : boutons A, B et MENU, pavé directionnel D-PAD, LED RGB, pastilles crocodile et connecteur de bord micro:bit. Face arrière, en petit : buzzer." />

| Élément                                                                | En MicroPython                              | Broches                                                                  |
| ---------------------------------------------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------ |
| [Boutons A, B et MENU](/docs/software/micropython/io/boutons)          | `steami.Buttons`, ou `machine.Pin`          | `A_BUTTON` (PA7), `B_BUTTON` (PA8), `MENU_BUTTON` (PA0)                  |
| [D-PAD (UP, DOWN, LEFT, RIGHT)](/docs/software/micropython/io/boutons) | `steami.Buttons`, ou le driver `mcp23009e`  | GP7, GP5, GP6 et GP4 de l'expandeur MCP23009E                            |
| [LED RGB et LED Bluetooth](/docs/software/micropython/io/leds)         | `steami.Led` (LED RGB), ou `machine.Pin`    | `LED_RED` (PC12), `LED_GREEN` (PC11), `LED_BLUE` (PC10), `LED_BLE` (PH3) |
| [Buzzer](/docs/software/micropython/io/buzzer)                         | `steami.tone()` et `steami.no_tone()`       | `SPEAKER` (PA11)                                                         |
| [Pads P24, P25, P28 et P29](/docs/software/micropython/io/pads)        | `steami.Pad`, ou le driver `mcp23009e`      | GP2, GP3, GP0 et GP1 de l'expandeur MCP23009E                            |
| [Connecteur edge](/docs/software/micropython/io/broches)               | `machine.Pin`, `machine.ADC`, `machine.PWM` | `P0` à `P16`                                                             |

Les broches des boutons et des LEDs sont détaillées dans [Boutons](/docs/hardware/main-components/buttons-audio) et [LEDs](/docs/hardware/main-components/leds), celles du connecteur dans [Broches du connecteur edge](/docs/hardware/main-components/connectors/edge-connector).

## Les pages

<AccueilCartes cartes={cartes} />

## Voir aussi

- La même page [en Arduino](/docs/software/arduino/io) et [en blocs](/docs/software/blocs/io).
- [Premiers programmes](/docs/software/micropython/premiers-programmes) : la LED RGB, les boutons et le buzzer par leurs broches
- [Mémoire, timers et veille](/docs/software/micropython/avance#timers-et-interruptions) : timers, interruptions de broche et règles des callbacks
- [Écran](/docs/software/micropython/ecran) : afficher l'état des boutons ou une mesure
- [Communication](/docs/software/micropython/communication) : bus I²C et SPI du connecteur edge, liaisons série
- [Boutons](/docs/hardware/main-components/buttons-audio), [LEDs](/docs/hardware/main-components/leds) et [Broches du connecteur edge](/docs/hardware/main-components/connectors/edge-connector) : le câblage de la carte
- [README de la couche `steami`](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/steami/README.md) et [driver `mcp23009e`](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/mcp23009e) : la référence complète
