---
title: Afficher la carte détectée
sidebar_position: 1
description: 'La release et les composants trouvés.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Afficher la carte détectée

Pour savoir quelle carte la bibliothèque a reconnue et quels composants répondent, l'exemple **Fichier → Exemples → STeaMi → STEAMI_BOARD → BoardInfo** affiche la release reconnue et l'état de chaque composant I²C de cette release. Le programme minimal est le suivant :

```cpp file=.external/arduino-steami-sample/examples/carte/carte-detectee/carte-detectee.ino

```

<EssayerExemple id="carte/carte-detectee" source="sample" />

Ouvrir le moniteur série à 115200 bauds, puis appuyer sur le bouton Reset de la carte : le programme n'écrit qu'une fois, au démarrage, et ses lignes partent avant l'ouverture du moniteur. Sur une V1c, le moniteur affiche :

```text
[STeaMi] Board V1c (detected: BME280 at 0x76)
BME280 0x76 not tried
ISM330DL 0x6B not tried
LIS2MDL 0x1E not tried
VL53L1X 0x29 not tried
BQ27441 0x55 not tried
MCP23009E 0x20 not tried
GC9A01 screen not started
```

La première ligne donne la release et la façon dont elle a été trouvée (voir [Comment la carte est reconnue](/docs/software/arduino/explorer/avance/carte#comment-la-carte-est-reconnue)). Sur une carte dont la zone de configuration du DAPLink contient le code de révision, la parenthèse affiche `(read from the board config, revision 131)`. Si la zone existe sans code de révision, elle affiche `(detected: BME280 at 0x76, no revision in the board config)`, et `(detected: BME280 at 0x76)` seulement quand la bibliothèque n'a lu aucune zone de configuration. Si `Serial.begin()` a été appelé avant `Steami.begin()`, c'est `Steami.begin()` qui l'affiche et `printInfo()` ne la répète pas ; sinon, c'est `printInfo()` qui l'affiche. Les lignes suivantes listent les composants I²C de cette release avec leur adresse et leur état :

| État             | Signification                                                                                                                                                                                                                                                    |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `OK`             | le composant a répondu et son pilote est prêt                                                                                                                                                                                                                    |
| `not responding` | le composant ne répond pas : absent, mal soudé ou non alimenté                                                                                                                                                                                                   |
| `not tried`      | aucune classe par fonction, ni `Steami.claim()`, ni l'accesseur de ce composant ne l'a encore demandé (voir [Un programme pour toutes les cartes](/docs/software/arduino/explorer/avance/carte/toutes-les-cartes)) ; la reconnaissance de la carte ne compte pas |

La dernière ligne donne l'écran de la release, `GC9A01` sur une V1c, `SSD1327` sur une V1a ou une V1b, suivi de son état : `OK`, `not started` tant que le programme n'a pas démarré l'écran, `unknown board` si la release est inconnue, `no memory` si la mémoire manque pour l'image de l'écran couleur, sinon `not available`.

Un composant dont la calibration a été appliquée affiche en plus `, calibrated` (voir [Calibrations](/docs/software/arduino/explorer/avance/carte#calibrations)).

L'exemple BoardInfo essaie d'abord chaque composant possible de chaque fonction : ses lignes affichent donc `OK` ou `not responding`, même quand la release est inconnue (message `E01`).
