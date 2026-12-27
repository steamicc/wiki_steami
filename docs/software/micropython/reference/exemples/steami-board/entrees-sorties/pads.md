---
title: 'Exemple pads.py : pads'
sidebar_position: 3
sidebar_label: 'Pads'
description: 'Exemple pads.py de la couche steami de MicroPython : allumer une LED et faire sonner le buzzer quand un pad est relié à la masse.'
---

<!-- cspell:ignore celsius colour dbfs isnan pullup -->

# Exemple pads.py : pads

Exemple `pads.py` de la couche `steami` ([micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami/examples)).

**Objectif** : lire un pad d'entrée (P24) et commander une LED sur un pad de sortie (P28), avec un bip, pour montrer que les pads pour pinces crocodile servent d'entrées et de sorties.

**Matériel** : une LED en série avec une résistance de 220 Ω, entre le 3V3 (anode) et P28 (cathode), et un fil à pince crocodile qui relie P24 à un pad GND.

## Ce qu'on observe

La console écrit d'abord `P24 open: LED off`. Quand le fil à pince crocodile relie P24 à la masse, la LED branchée sur P28 s'allume, le buzzer fait un bip bref et la console écrit `P24 grounded: LED on` ; quand le contact cesse, la LED s'éteint et la console écrit `P24 open: LED off`. Rien ne s'écrit tant que l'état ne change pas.

[![Le haut de la carte V1c vu de face. À gauche de l'écran, de bas en haut, les pads 3V3, P24, P25 et GND ; à droite, de bas en haut, 3V3, P29, P28 et GND. Un fil à pinces crocodile relie P24 au pad GND de gauche : c'est le contact. À droite, le pad 3V3 est relié à une résistance de 220 ohms, puis à une LED, puis au pad P28 : l'anode de la LED est du côté de 3V3, la cathode du côté de P28. La LED s'allume quand P28 est mis à 0.](/img/diagrams/commandes-pads-led.svg)](pathname:///img/diagrams/commandes-pads-led.svg)

Si l'extenseur ne répond pas, le programme écrit `The MCP23009E expander (I2C 0x20) did not answer.` et s'arrête.

## Le programme

```python file=.external/micropython-steami-lib/lib/steami/examples/pads.py

```

## Comment ça marche

Les quatre pads pour pinces crocodile P24, P25, P28 et P29 ne sont pas des broches du microcontrôleur : ce sont les GPIO 0 à 3 de l'extenseur MCP23009E, présent sur les trois releases. La classe `Pad` les pilote à travers l'extenseur partagé de la carte, le même que celui du D-PAD. `Pad(PAD_P24)` et `Pad(PAD_P28)` créent un objet par pad ; les constantes `PAD_P24` et `PAD_P28` de la couche `steami` donnent le numéro de GPIO de chaque pad.

- `contact.begin()` vérifie que l'extenseur répond ; sinon, le programme s'arrête avec `raise SystemExit`.
- `contact.set_input(pullup=True)` met P24 en entrée avec la résistance de tirage : il lit 1 en l'air, 0 relié à la masse.
- `led.set_output()` met P28 en sortie, relâché (1). Les sorties de l'extenseur sont à drain ouvert : elles tirent le courant vers la masse mais n'en fournissent pas. C'est pourquoi la LED va du 3V3 au pad, et s'allume quand `led.write(0)` met le pad à 0.

La boucle lit P24 toutes les 20 ms et n'agit que quand son état change, grâce à `last`, qui vaut `None` au départ : d'où la première ligne. `tone(880, 100)` joue un la à 880 Hz pendant 100 ms sans bloquer le programme (voir [Buzzer](../../../../explorer/son/buzzer.md)). Le bloc `try` … `finally` coupe le buzzer et remet P28 à 1, ce qui éteint la LED, quand le programme est interrompu, par Ctrl-C ou par le bouton **Arrêter**.

Le détail de la classe est dans [Pads de l'expandeur](../../../../explorer/led-boutons/pads.md).

## En Arduino

Le même exemple s'appelle [Pads](../../../../../arduino/reference/exemples/steami-board/entrees-sorties/pads.md) dans la bibliothèque Arduino : `SteamiPad` à la place de `Pad`.
