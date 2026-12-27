---
title: 'Exemple BoardInfo : reconnaître la carte'
sidebar_position: 1
sidebar_label: 'Reconnaître la carte'
description: "Exemple BoardInfo de la bibliothèque STeaMi pour Arduino : afficher la release reconnue, l'état de chaque composant I²C et celui de l'écran."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemple BoardInfo : reconnaître la carte

Exemple **BoardInfo** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : écrire dans la console la release de la carte, puis l'état de chacun de ses composants I²C, ce qui montre quel composant ne répond pas quand une classe échoue.

## Ce qu'on observe

La console écrit une seule fois, au démarrage, la release reconnue, l'état de chaque composant I²C de cette release, puis celui de son écran. Sur une V1c, par exemple :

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

La première ligne finit par `(detected: BME280 at 0x76, no revision in the board config)` quand la zone de configuration du DAPLink ne donne pas de code de révision, et par `(detected: BME280 at 0x76)` quand la bibliothèque n'a lu aucune zone de configuration (voir [Comment la carte est reconnue](../../../../explorer/avance/carte/index.md#comment-la-carte-est-reconnue)). Sans batterie, la jauge affiche `BQ27441 0x55 not responding`. Sur une V1a ou une V1b, la liste donne le WSEN-HIDS (`0x5F`), le WSEN-PADS (`0x5D`) et l'APDS-9960 (`0x39`) à la place du BME280, et la dernière ligne devient `SSD1327 screen not started`. Le programme ne fait ensuite plus rien.

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/BoardInfo/BoardInfo.ino

```

<EssayerExemple id="STEAMI_BOARD/BoardInfo" />

## Comment ça marche

Cet exemple utilise directement l'objet `Steami`, sans classe par fonction. `Steami.begin()` reconnaît la release, dans cet ordre : une release forcée par le programme, puis le code de révision de la zone de configuration du DAPLink, puis les capteurs présents sur le bus I²C interne (le BME280 désigne une V1c ; le WSEN-HIDS, le WSEN-PADS ou l'APDS-9960 une V1a ou une V1b, sans pouvoir les distinguer : la release s'écrit alors `V1a/V1b`). La première ligne dit d'où vient la réponse.

La boucle parcourt ensuite toutes les fonctions de la carte, sauf l'écran. Pour chacune, `steamiRoute()` donne les composants qui peuvent la servir sur cette release, et `Steami.claim()` crée et démarre le driver de chacun, en retenant s'il répond. `Steami.printInfo()` liste enfin les composants I²C de la release, avec leur adresse et leur état : `OK` ou `not responding`. Sans cette boucle, un composant qu'aucune classe n'a encore demandé s'afficherait `not tried` (voir [Afficher la carte détectée](/docs/software/arduino/explorer/avance/carte/detectee)). La dernière ligne donne l'écran de la release et son état : `not started`, puisque l'exemple ne s'en sert pas ; après un `begin()` de `SteamiDisplay`, comme dans [Drawing](../ecran/formes.md), elle afficherait `OK`. Quand la release reste inconnue (message `E01`), la boucle essaie les neuf composants possibles, la liste les donne tous, et la ligne de l'écran n'apparaît pas. `claim()` n'applique pas les calibrations : `, calibrated` n'apparaît jamais dans cet exemple.

Quand une classe répond `no answer`, cet exemple montre quel composant ne répond pas. Le `#define STEAMI_BOARD_V1C`, en commentaire en tête du code, force la release une fois décommenté (voir [Forcer la release](/docs/software/arduino/explorer/avance/carte/forcer)) : le programme téléversé depuis cette page ne le contient pas. Il est placé avant les `#include` : un `#define` placé après `#include <STeaMi.h>` serait ignoré sans message.

## En MicroPython

Le même exemple s'appelle [board_info](../../../../../micropython/reference/exemples/steami-board/carte/reconnaitre-la-carte.md) dans la couche `steami` de MicroPython : la console écrit les mêmes lignes, `Steami.print_info()` remplace `Steami.printInfo()`, et la release se force par `Steami.begin("V1c")` à la place du `#define`.
