---
title: Pads
sidebar_position: 3
description: 'Réagir quand un doigt touche un pad de la carte.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

Installation de la bibliothèque STeaMi, origine des croquis et bouton **Essayer sur la carte** : voir [LED, boutons et pads](/docs/software/arduino/explorer/led-boutons).

Les quatre pads pour pinces crocodile P24, P25, P28 et P29 ne sont pas des broches du microcontrôleur : ce sont les GPIO 0 à 3 de l'extenseur MCP23009E. Ils se pilotent avec la classe `SteamiPad`, qui utilise l'extenseur partagé avec `SteamiButtons`. Chaque pad se désigne par une constante `STEAMI_PAD_*` de la bibliothèque :

| Pad | Constante        | GPIO de l'extenseur |
| --- | ---------------- | ------------------- |
| P28 | `STEAMI_PAD_P28` | GP0                 |
| P29 | `STEAMI_PAD_P29` | GP1                 |
| P24 | `STEAMI_PAD_P24` | GP2                 |
| P25 | `STEAMI_PAD_P25` | GP3                 |

Les sorties de l'extenseur sont à drain ouvert : elles tirent le courant vers la masse (25 mA au plus par broche) mais n'en fournissent pas. Une LED se branche donc entre le 3V3 et le pad, et s'allume quand le pad est mis à 0.

- `SteamiPad contact(STEAMI_PAD_P24);` crée l'objet d'un pad, sans toucher à la carte. Au démarrage de la carte, chaque pad est une entrée.
- `setInput()` met le pad en entrée, avec la résistance de tirage de l'extenseur : il lit 1 en l'air, 0 relié à la masse. `setInput(false)` la retire.
- `setOutput()` met le pad en sortie, relâché : une LED branchée depuis le 3V3 reste éteinte jusqu'au premier `write(false)`.
- `read()` lit le niveau du pad, 0 ou 1.
- `write(false)` tire le pad vers la masse, `write(true)` le relâche. Sur un pad en entrée, `write()` le met d'abord en sortie : le niveau est écrit avant la direction, et le pad part à ce niveau, sans impulsion.

`setInput()`, `setOutput()` et `write()` renvoient `false` si l'extenseur ne répond pas, et `read()` renvoie 0. Comme les autres classes, `SteamiPad` a `begin()`, `isAvailable()` et `error()`.

Cet exemple de la bibliothèque allume une LED branchée sur P28 tant que P24 est relié à la masse, et fait un bip bref (100 ms) à chaque contact. Câblage : une LED en série avec une résistance de 220 Ω, entre le 3V3 (anode) et P28 (cathode), et un fil à pince crocodile entre P24 et un pad GND.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Pads/Pads.ino

```

<EssayerExemple id="STEAMI_BOARD/Pads" />

Si l'extenseur ne répond pas, `setInput()` renvoie `false` : le programme affiche `No pad expander: no answer` et ne fait plus rien. Sans câblage, il affiche `P24 open: LED off` et attend. L'exemple est dans **Fichier → Exemples → STeaMi → STEAMI_BOARD → Pads** de l'Arduino IDE, et ses messages sont en anglais ; il est présenté dans [Exemples STEAMI_BOARD](/docs/software/arduino/reference/exemples/steami-board/entrees-sorties/pads).

Le croquis suivant, plus court, ne demande aucun câblage. Il lit P24 en entrée avec la résistance de tirage et écrit sa valeur dans le moniteur série chaque seconde : 1 quand le pad est libre, 0 quand il est relié à GND. Pour l'essayer, relier P24 à un pad GND avec un fil à pince crocodile.

```cpp file=.external/arduino-steami-sample/examples/io/pads/pads.ino

```

<EssayerExemple id="io/pads" source="sample" />

## Les pads avec le pilote MCP23009E {#les-pads-avec-le-driver-mcp23009e}

L'extenseur partagé `Steami.mcp23009e()` pilote aussi les pads directement, avec les constantes `STEAMI_PAD_*` comme numéros de GPIO : `setup(STEAMI_PAD_P24, MCP23009_DIR_INPUT, MCP23009_PULLUP)` met un pad en entrée avec la résistance de tirage, `getLevel()` le lit et `setLevel()` le pilote. `Steami.mcp23009e()` renvoie `nullptr` si l'extenseur ne répond pas : le tester avant de l'utiliser. Le pilote est présenté avec les boutons, dans [Sans les classes de la bibliothèque](/docs/software/arduino/explorer/led-boutons/boutons/pilote). Sa classe `MCP23009Pin` règle une broche de l'extenseur et s'utilise comme une broche ordinaire : l'exemple [PadsPins](/docs/software/arduino/reference/exemples/mcp23009e#padspins) allume la LED de P28 tant que P24 est relié à la masse, avec le même câblage.
