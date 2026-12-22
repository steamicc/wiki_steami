---
title: LED, boutons et pads
sidebar_position: 1
description: Les boutons, la LED RGB et les pads de la carte STeaMi en MicroPython, avec le nom de leurs broches.
---

import DiagrammeCliquable from '@site/src/components/DiagrammeCliquable';
import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Boutons et D-PAD',
texte: 'Les sept boutons A, B, MENU et les quatre flèches du D-PAD : lecture, appuis brefs, comptage des tapes.',
image: '/img/software/micropython/jumelles/io-compteur-de-tapes-v1c.webp',
alt: "L'écran rond compte les appuis sur chaque bouton, avec le temps restant",
lien: '/docs/software/micropython/explorer/led-boutons/boutons',
ancres: ['boutons', 'lire-les-sept-boutons', 'les-méthodes', 'attendre-un-appui', 'les-appuis-brefs-entre-deux-appels', 'compter-les-tapes', 'le-d-pad-et-les-callbacks-de-lexpandeur', 'autres-exemples-du-d-pad', 'sans-la-couche-steami'],
},
{
titre: 'LEDs',
texte: 'La LED RGB et la LED bleue Bluetooth, avec les programmes pour les allumer et les faire clignoter.',
image: '/img/software/io/leds-v1c.webp',
alt: "La carte STeaMi V1c avec sa LED RGB allumée en jaune et l'écran qui affiche les LED rouge et verte",
lien: '/docs/software/micropython/explorer/led-boutons/leds',
ancres: ['leds', 'avec-les-broches', 'led-basic-toggle', 'led-blink', 'pwm-servo-sweep'],
},
{
titre: 'Pads',
texte: 'Les quatre pads pour pinces crocodile P24, P25, P28 et P29, en entrée et en sortie.',
image: '/img/software/io/pads-v1c.webp',
alt: "Le haut de la carte STeaMi V1c : les pastilles dorées pour pinces crocodile en arc autour de l'écran",
lien: '/docs/software/micropython/explorer/led-boutons/pads',
ancres: ['pads-de-lexpandeur', 'les-pads-avec-le-driver-mcp23009e'],
},
];

<!-- cspell:ignore lexpandeur -->

# LED, boutons et pads

Cette page présente les entrées et les sorties de la carte STeaMi en MicroPython : les sept boutons, la LED RGB et les pads pour pinces crocodile de l'expandeur. Le [buzzer](/docs/software/micropython/explorer/son/buzzer) et les [broches du connecteur edge](/docs/software/micropython/explorer/broches/connecteur) ont leur page. Chaque programme affiche ce qu'il fait avec `print()`, dans la console du bouton **Essayer sur la carte** (voir [Premier essai pas à pas](/docs/software/micropython/demarrer/premier-essai)), dans [Thonny](/docs/software/micropython/outils/thonny) ou dans [mpremote](/docs/software/micropython/outils/mpremote).

Les boutons, les LEDs, le buzzer, les pads et le connecteur edge sont câblés de la même façon sur les trois releases (voir [Révisions de la carte](/docs/hardware/revisions)) : les programmes de ces pages tournent tels quels sur la V1a, la V1b et la V1c. Les noms de broches viennent du [fichier des broches](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/ports/stm32/boards/STEAM32_WB55RG/pins.csv) du firmware (fork [micropython-steami](https://github.com/steamicc/micropython-steami/tree/stm32-steami-rev1d-final), branche `stm32-steami-rev1d-final`) ; les fonctions `steami` viennent de la bibliothèque [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib), gelée dans ce firmware.

## Ce qui est sur la carte

<DiagrammeCliquable consigne="Cliquer sur une étiquette pour ouvrir sa page." src="/img/diagrams/carte-v1c-entrees-sorties.svg" width={1000} height={1060} alt="Carte STeaMi V1c. Face avant : boutons A, B et MENU, pavé directionnel D-PAD, LED RGB, pastilles crocodile et connecteur de bord micro:bit. Face arrière, en petit : buzzer." />

| Élément                                                                                  | En MicroPython                              | Broches                                                                  |
| ---------------------------------------------------------------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------ |
| [Boutons A, B et MENU](/docs/software/micropython/explorer/led-boutons/boutons)          | `steami.Buttons`, ou `machine.Pin`          | `A_BUTTON` (PA7), `B_BUTTON` (PA8), `MENU_BUTTON` (PA0)                  |
| [D-PAD (UP, DOWN, LEFT, RIGHT)](/docs/software/micropython/explorer/led-boutons/boutons) | `steami.Buttons`, ou le driver `mcp23009e`  | GP7, GP5, GP6 et GP4 de l'expandeur MCP23009E                            |
| [LED RGB et LED Bluetooth](/docs/software/micropython/explorer/led-boutons/leds)         | `steami.Led` (LED RGB), ou `machine.Pin`    | `LED_RED` (PC12), `LED_GREEN` (PC11), `LED_BLUE` (PC10), `LED_BLE` (PH3) |
| [Buzzer](/docs/software/micropython/explorer/son/buzzer)                                 | `steami.tone()` et `steami.no_tone()`       | `SPEAKER` (PA11)                                                         |
| [Pads P24, P25, P28 et P29](/docs/software/micropython/explorer/led-boutons/pads)        | `steami.Pad`, ou le driver `mcp23009e`      | GP2, GP3, GP0 et GP1 de l'expandeur MCP23009E                            |
| [Connecteur edge](/docs/software/micropython/explorer/broches/connecteur)                | `machine.Pin`, `machine.ADC`, `machine.PWM` | `P0` à `P16`                                                             |

### Noms des broches

Le firmware donne un nom à chaque broche : `Pin("LED_RED")` suffit, sans connaître son numéro sur le microcontrôleur STM32WB55. Ce sont les mêmes noms qu'en Arduino.

- **LED** (`LED_RED`, `LED_GREEN`, `LED_BLUE`, `LED_BLE`) : `1` allume, `0` éteint.
- **Boutons** (`A_BUTTON`, `B_BUTTON`, `MENU_BUTTON`) : la lecture donne `0` quand le bouton est appuyé, avec la résistance de tirage interne (`Pin.PULL_UP`). Le bouton A partage sa broche avec P5, le bouton B avec P11.
- **Port série USB** : `print()` écrit dans la console, à 115200 bauds, à travers l'interface USB (DAPLink).

Les broches des boutons et des LEDs sont détaillées dans [Boutons](/docs/hardware/main-components/buttons-audio) et [LEDs](/docs/hardware/main-components/leds), celles du connecteur dans [Broches du connecteur edge](/docs/hardware/main-components/connectors/edge-connector).

## Les pages

<AccueilCartes cartes={cartes} />

## Voir aussi

- La même page [en Arduino](/docs/software/arduino/explorer/led-boutons) et [en blocs](/docs/software/blocs/explorer/led-boutons).
- [Premiers programmes](/docs/software/micropython/apprendre/premiers-programmes) : la LED, les boutons, le son et l'écran, pour débuter
- [Timers et interruptions](/docs/software/micropython/explorer/avance/timers) : timers, interruptions de broche et règles des callbacks
- [Écran](/docs/software/micropython/explorer/ecran) : afficher l'état des boutons ou une mesure
- [Broches et bus](/docs/software/micropython/explorer/broches) : bus I²C et SPI du connecteur edge, liaisons série
- [Boutons](/docs/hardware/main-components/buttons-audio), [LEDs](/docs/hardware/main-components/leds) et [Broches du connecteur edge](/docs/hardware/main-components/connectors/edge-connector) : le câblage de la carte
- [README de la couche `steami`](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/steami/README.md) et [driver `mcp23009e`](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/mcp23009e) : la référence complète
