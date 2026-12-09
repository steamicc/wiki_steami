---
title: Entrées et sorties
sidebar_position: 7
---

import DiagrammeCliquable from '@site/src/components/DiagrammeCliquable';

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

Les broches des boutons et des LEDs sont détaillées dans [Boutons](/docs/hardware/pin-mapping/buttons) et [LEDs](/docs/hardware/pin-mapping/leds), celles du connecteur dans [Broches du connecteur edge](/docs/hardware/pin-mapping/edge-connector).

## Les pages

- <a id="boutons"></a><a id="lire-les-sept-boutons"></a><a id="les-méthodes"></a><a id="attendre-un-appui"></a><a id="les-appuis-brefs-entre-deux-appels"></a><a id="compter-les-tapes"></a><a id="le-d-pad-et-les-callbacks-de-lexpandeur"></a><a id="autres-exemples-du-d-pad"></a><a id="sans-la-couche-steami"></a>[**Boutons et D-PAD**](/docs/software/micropython/io/boutons) : les sept boutons A, B, MENU et les quatre flèches du D-PAD : lecture, appuis brefs, comptage des tapes.
- <a id="leds"></a><a id="avec-les-broches"></a><a id="led-basic-toggle"></a><a id="led-blink"></a><a id="pwm-servo-sweep"></a>[**LEDs**](/docs/software/micropython/io/leds) : la LED RGB et la LED bleue Bluetooth, avec les programmes pour les allumer et les faire clignoter.
- <a id="buzzer"></a>[**Buzzer**](/docs/software/micropython/io/buzzer) : jouer un son ou une mélodie avec le buzzer de la carte.
- <a id="pads-de-lexpandeur"></a><a id="les-pads-avec-le-driver-mcp23009e"></a>[**Pads**](/docs/software/micropython/io/pads) : les quatre pads pour pinces crocodile P24, P25, P28 et P29, en entrée et en sortie.
- <a id="broches-du-connecteur-edge"></a><a id="sortie-numérique"></a><a id="entrée-numérique"></a><a id="entrée-analogique"></a><a id="sortie-pwm"></a>[**Broches du connecteur edge**](/docs/software/micropython/io/broches) : sortie numérique, entrée numérique, entrée analogique et sortie PWM sur le connecteur edge.

## Voir aussi

- La même page [en Arduino](/docs/software/arduino/io) et [en blocs](/docs/software/blocs/io).
- [Premiers programmes](/docs/software/micropython/premiers-programmes) : la LED RGB, les boutons et le buzzer par leurs broches
- [Mémoire, timers et veille](/docs/software/micropython/avance#timers-et-interruptions) : timers, interruptions de broche et règles des callbacks
- [Écran](/docs/software/micropython/ecran) : afficher l'état des boutons ou une mesure
- [Communication](/docs/software/micropython/communication) : bus I²C et SPI du connecteur edge, liaisons série
- [Boutons](/docs/hardware/pin-mapping/buttons), [LEDs](/docs/hardware/pin-mapping/leds) et [Broches du connecteur edge](/docs/hardware/pin-mapping/edge-connector) : le câblage de la carte
- [README de la couche `steami`](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/steami/README.md) et [driver `mcp23009e`](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/mcp23009e) : la référence complète
