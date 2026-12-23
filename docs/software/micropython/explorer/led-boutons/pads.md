---
title: Pads
sidebar_position: 3
description: 'Réagir quand un doigt touche un pad de la carte.'
---

<!-- cspell:ignore pullup -->

Les quatre pads pour pinces crocodile P24, P25, P28 et P29 ne sont pas des broches du microcontrôleur : ce sont les GPIO 0 à 3 de l'expandeur MCP23009E. Ils se pilotent avec la classe `Pad` de la couche `steami`, qui utilise l'expandeur partagé avec `Buttons`. Chaque pad se désigne par une constante de la couche `steami`, qui donne son numéro de GPIO ([const.py](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/steami/steami/const.py)) :

| Pad | Constante | GPIO de l'expandeur |
| --- | --------- | ------------------- |
| P28 | `PAD_P28` | GP0                 |
| P29 | `PAD_P29` | GP1                 |
| P24 | `PAD_P24` | GP2                 |
| P25 | `PAD_P25` | GP3                 |

Les sorties de l'expandeur sont à drain ouvert : elles tirent le courant vers la masse (25 mA au plus par broche) mais n'en fournissent pas. Une LED se branche donc entre le 3V3 et le pad, et s'allume quand le pad est mis à 0.

- `Pad(PAD_P24)` crée l'objet d'un pad, sans toucher à la carte ; une autre valeur que les quatre constantes lève une erreur `ValueError`. Au démarrage de la carte, chaque pad est une entrée.
- `set_input()` met le pad en entrée, avec la résistance de tirage de l'expandeur : il lit 1 en l'air, 0 relié à la masse. `set_input(pullup=False)` la retire.
- `set_output()` met le pad en sortie, relâché (1) : une LED branchée depuis le 3V3 reste éteinte jusqu'au premier `write(0)`.
- `read()` lit le niveau du pad, 0 ou 1.
- `write(0)` tire le pad vers la masse, `write(1)` le relâche. Sur un pad en entrée, `write()` le met d'abord en sortie : le niveau est écrit avant la direction, et le pad part à ce niveau, sans impulsion.

Si l'expandeur ne répond pas, `begin()` renvoie `False`, `read()` renvoie 0 et les autres méthodes ne font rien.

Ce programme de la bibliothèque allume une LED branchée sur P28 tant que P24 est relié à la masse, et fait un bip bref (100 ms) à chaque contact. Câblage : une LED en série avec une résistance de 220 Ω, entre le 3V3 (anode) et P28 (cathode), et un fil à pince crocodile entre P24 et un pad GND.

```python file=.external/micropython-steami-lib/lib/steami/examples/pads.py

```

Si l'expandeur ne répond pas, le programme s'arrête avec un message. Sans câblage, il affiche `P24 open: LED off` et attend. Le pad repasse à 1 à la fin (`finally`), ce qui éteint la LED.

## Les pads avec le pilote `mcp23009e` {#les-pads-avec-le-driver-mcp23009e}

Le pilote `mcp23009e` pilote les mêmes pads avec sa classe `MCP23009Pin`, qui s'utilise comme `machine.Pin`, sur l'expandeur partagé `Steami.mcp23009e()`. L'exemple `pads_pins` du pilote allume la LED de P28 tant que P24 est relié à la masse, avec le même câblage :

```python file=.external/micropython-steami-lib/lib/mcp23009e/examples/pads_pins.py

```

Si l'expandeur ne répond pas, le programme affiche `No MCP23009E expander` et s'arrête. Le pad P28 repasse à 1 à la fin (`finally`), ce qui éteint la LED.

En entrée, `MCP23009Pin.PULL_UP` active la résistance de tirage. Le pilote donne aussi les interruptions de l'expandeur (voir [Réagir au D-PAD avec des fonctions](/docs/software/micropython/explorer/led-boutons/boutons/dpad)).
