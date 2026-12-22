---
title: Le radar de recul
sidebar_position: 11
description: "Des bips de plus en plus rapides à l'approche d'un obstacle."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Le radar de recul

Approcher la main du capteur de distance : le buzzer bipe de plus en plus vite, comme le radar de recul d'une voiture.

**Ce qu'on observe** : quand la main est à 20 cm ou moins du capteur, le buzzer bipe, de plus en plus vite à mesure que la main se rapproche. Au-delà, il se tait. La console affiche chaque distance mesurée, sous la forme `Distance : 87 mm`.

```cpp file=.external/arduino-steami-sample/examples/vl53l1x/parking-sensor/parking-sensor.ino

```

**Comment ça marche** : le croquis transforme la distance en rythme. `constrain()` ramène d'abord la distance entre 10 et 200 mm, puis `map()` la convertit en pause entre deux bips, proportionnellement : 10 ms à 10 mm, 700 ms à 200 mm, et par exemple 355 ms à mi-chemin.

Le programme ne s'arrête jamais avec `delay()` pour attendre le bip suivant. Il note l'heure du dernier bip avec `millis()` et, à chaque mesure, regarde si la pause est écoulée. `tone(SPEAKER, BEEP_TONE_HZ, BEEP_DURATION_MS)` joue un bip de 20 ms qui s'arrête tout seul, sans bloquer le programme : la lecture du capteur continue pendant le bip et pendant la pause.

Comme la décision de biper est prise à l'arrivée de chaque mesure, les bips ne peuvent pas être plus rapprochés que les mesures du capteur, environ 200 ms. En dessous de 6 cm environ, la pause calculée devient plus courte que cet intervalle, et le buzzer bipe alors à chaque mesure, environ cinq fois par seconde.

**En MicroPython** : [Le radar de recul](/docs/software/micropython/projets/instruments/parking-sensor).

<EssayerExemple id="vl53l1x/parking-sensor" source="sample" />

**Pour comprendre** : [Mesurer la distance](/docs/software/arduino/explorer/distance/mesurer).
