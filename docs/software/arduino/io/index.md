---
title: Entrées et sorties
sidebar_position: 7
---

import DiagrammeCliquable from '@site/src/components/DiagrammeCliquable';

# Entrées et sorties

Les croquis de ces pages, sauf les exemples **Led** et **Pads** de la bibliothèque, viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), où chacun est compilé pour la STeaMi. Ils y sont republiés sous licence GPL-3.0. Le bouton **Essayer sur la carte** au-dessus du croquis envoie sur la carte le programme compilé. Chaque programme affiche ses mesures dans le moniteur série, à 115200 bauds.

Avant de commencer, installer la bibliothèque STeaMi : voir [Avant de commencer](/docs/software/arduino/capteurs#avant-de-commencer) sur la page Capteurs.

Cette page présente les entrées et les sorties de la carte : les sept boutons, la LED RGB, le buzzer, les pads pour pinces crocodile de l'extenseur et les broches du connecteur edge, en entrée, en sortie, en entrée analogique et en PWM. Les boutons, les LEDs, le buzzer, les pads et le connecteur edge sont câblés de la même façon sur les trois releases (voir [Révisions de la carte](/docs/hardware/revisions)) : les programmes de ces pages tournent tels quels sur la V1a, la V1b et la V1c. Les noms de broches (`P0`, `LED_RED`, `SPEAKER`…) viennent de la variante STeaMi du cœur STM32duino. Le même contenu existe en [MicroPython](/docs/software/micropython/io).

<DiagrammeCliquable consigne="Cliquer sur une étiquette pour ouvrir sa page." src="/img/diagrams/carte-v1c-entrees-sorties.svg" width={1000} height={1060} alt="Carte STeaMi V1c. Face avant : boutons A, B et MENU, pavé directionnel D-PAD, LED RGB, pastilles crocodile et connecteur de bord micro:bit. Face arrière, en petit : buzzer." />

## Les pages

- <a id="boutons-et-d-pad"></a><a id="attendre-un-appui"></a><a id="les-appuis-brefs-entre-deux-appels"></a><a id="compter-les-tapes"></a><a id="le-d-pad-et-les-callbacks-de-lextenseur"></a><a id="avec-le-driver-mcp23009e"></a>[**Boutons et D-PAD**](/docs/software/arduino/io/boutons) : les sept boutons A, B, MENU et les quatre flèches du D-PAD : lecture, appuis brefs, comptage des tapes.
- <a id="leds"></a><a id="avec-les-broches"></a><a id="led-basic-toggle"></a><a id="led-blink"></a><a id="pwm-servo-sweep"></a>[**LEDs**](/docs/software/arduino/io/leds) : la LED RGB et la LED bleue Bluetooth, avec les programmes pour les allumer et les faire clignoter.
- <a id="buzzer"></a>[**Buzzer**](/docs/software/arduino/io/buzzer) : jouer un son ou une mélodie avec le buzzer de la carte.
- <a id="pads"></a><a id="les-pads-avec-le-driver-mcp23009e"></a>[**Pads**](/docs/software/arduino/io/pads) : les quatre pads pour pinces crocodile P24, P25, P28 et P29, en entrée et en sortie.
- <a id="broches-du-connecteur-edge"></a><a id="sortie-numérique"></a><a id="entrée-numérique"></a><a id="entrée-analogique"></a><a id="sortie-pwm"></a>[**Broches du connecteur edge**](/docs/software/arduino/io/broches) : sortie numérique, entrée numérique, entrée analogique et sortie PWM sur le connecteur edge.

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/io) et [en blocs](/docs/software/blocs/io).
- [Premiers programmes](/docs/software/arduino/premiers-programmes) : la LED RGB, les boutons et le buzzer
- [Entrées et sorties en MicroPython](/docs/software/micropython/io) : la page jumelle
- [Communication](/docs/software/arduino/communication) : bus I²C et SPI du connecteur edge, liaisons série
- [Boutons](/docs/hardware/pin-mapping/buttons), [LEDs](/docs/hardware/pin-mapping/leds) et [Broches du connecteur edge](/docs/hardware/pin-mapping/edge-connector) : le câblage de la carte
