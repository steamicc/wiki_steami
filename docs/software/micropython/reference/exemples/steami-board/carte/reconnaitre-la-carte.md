---
title: 'Exemple board_info.py : reconnaître la carte'
sidebar_position: 1
sidebar_label: 'Reconnaître la carte'
description: "Exemple board_info.py de la couche steami de MicroPython : afficher la release reconnue, l'état de chaque composant I²C et celui de l'écran."
---

<!-- cspell:ignore celsius colour dbfs isnan pullup -->

# Exemple board_info.py : reconnaître la carte

Exemple `board_info.py` de la couche `steami` ([micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami/examples)).

**Objectif** : écrire dans la console la release de la carte, puis l'état de chacun de ses composants I²C, ce qui montre quel composant ne répond pas quand une classe échoue.

## Ce qu'on observe

La console écrit une seule fois la release reconnue, l'état de chaque composant I²C de cette release, puis celui de son écran. Sur une V1c, par exemple :

```text
[STeaMi] Board V1c (read from the board config, revision 131)
BME280 0x76 OK
ISM330DL 0x6B OK
LIS2MDL 0x1E OK
VL53L1X 0x29 OK
BQ27441 0x55 OK
MCP23009E 0x20 OK
GC9A01 screen not started
```

[![Sur une V1c, la console écrit la release reconnue, puis une ligne par composant I²C : BME280, ISM330DL, LIS2MDL, VL53L1X, BQ27441 et MCP23009E, tous OK, et l'état de l'écran.](/img/diagrams/exemple-reconnaitre.svg)](pathname:///img/diagrams/exemple-reconnaitre.svg)

La première ligne finit par `(detected: BME280 at 0x76)` quand la zone de configuration du DAPLink ne donne pas de code de révision. Sans batterie, la jauge affiche `BQ27441 0x55 not responding`. Sur une V1a ou une V1b, la liste donne le WSEN-HIDS (`0x5F`), le WSEN-PADS (`0x5D`) et l'APDS-9960 (`0x39`) à la place du BME280, et la dernière ligne devient `SSD1327 screen not started`. Le programme s'arrête ensuite.

## Le programme

```python file=.external/micropython-steami-lib/lib/steami/examples/board_info.py

```

## Comment ça marche

Cet exemple utilise directement l'objet `Steami`, sans classe par fonction. `Steami.begin()` reconnaît la release, dans cet ordre : une release imposée par le programme, puis le code de révision de la zone de configuration du DAPLink, puis les capteurs présents sur le bus I²C interne (le BME280 désigne une V1c ; le WSEN-HIDS, le WSEN-PADS ou l'APDS-9960 une V1a ou une V1b, sans pouvoir les distinguer : la release s'écrit alors `V1a/V1b`). La première ligne dit d'où vient la réponse.

La boucle `for` appelle ensuite `Steami.claim()` pour les neuf composants I²C possibles : `claim()` crée et démarre le driver de chacun, en retenant s'il répond. `Steami.print_info()` liste enfin les composants I²C de la release, avec leur adresse et leur état : `OK` ou `not responding`. Les composants des autres releases, essayés eux aussi, ne sont pas listés. Sans cette boucle, un composant qu'aucune classe n'a encore demandé s'afficherait `not tried`. La dernière ligne donne l'écran de la release et son état : `not started`, puisque l'exemple ne s'en sert pas. Quand la release reste inconnue (message `E01`), la liste donne les neuf composants, et la ligne de l'écran n'apparaît pas. `claim()` n'applique pas les calibrations : `, calibrated` n'apparaît jamais dans cet exemple.

Quand une classe répond `no answer`, cet exemple montre quel composant ne répond pas. La ligne `# Steami.begin("V1c")`, en commentaire, force la release une fois décommentée : la première ligne devient `[STeaMi] Board V1c (forced by Steami.begin())`. Le bouton **Essayer sur la carte** lance le programme tel quel : pour forcer la release, lancer une copie modifiée avec Thonny ou mpremote.

Ce programme ouvre aussi la page [Reconnaître la carte](../../../../explorer/avance/carte/index.md).

## En Arduino

Le même exemple s'appelle [BoardInfo](../../../../../arduino/reference/exemples/steami-board/carte/reconnaitre-la-carte.md) dans la bibliothèque Arduino : la console écrit les mêmes lignes, mais la release se force par un `#define STEAMI_BOARD_V1C` placé avant les `#include`, à la place de `Steami.begin("V1c")`.
