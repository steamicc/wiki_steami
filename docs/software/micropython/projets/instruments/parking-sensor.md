---
title: Le radar de recul
sidebar_position: 11
description: "Des bips de plus en plus rapides à l'approche d'un obstacle."
---

<!-- cspell:ignore activites projets -->

# Le radar de recul

Approcher la main du capteur de distance : le buzzer bipe de plus en plus vite, comme le radar de recul d'une voiture.

**Ce qu'on observe** : la console écrit `VL53L1X : radar de recul`, puis chaque distance mesurée, sous la forme `Distance : 87 mm`. Quand la main est à 20 cm ou moins du capteur, le buzzer bipe, de plus en plus vite à mesure que la main se rapproche. Au-delà, il se tait.

```python file=.external/micropython-steami-sample/examples/vl53l1x/parking-sensor/main.py

```

**Dossier** : <LienSample id="vl53l1x/parking-sensor" />.

**Comment ça marche** : le programme transforme la distance en rythme. `pause_entre_bips_ms()` ramène d'abord la distance entre 10 et 200 mm, puis la convertit en pause entre deux bips, proportionnellement : 10 ms à 10 mm, 700 ms à 200 mm, et par exemple 355 ms à mi-chemin.

Le programme ne s'arrête jamais avec `sleep_ms()` pour attendre le bip suivant. Il note l'heure du dernier bip avec `ticks_ms()` et, à chaque mesure, regarde avec `ticks_diff()` si la pause est écoulée. `tone(FREQUENCE_BIP_HZ, DUREE_BIP_MS)` joue un bip de 20 ms à 1600 Hz qui s'arrête tout seul, sans bloquer le programme (voir [Buzzer](/docs/software/micropython/explorer/son/buzzer)) : la lecture du capteur continue pendant le bip et pendant la pause. Au départ, `ticks_add(ticks_ms(), -PAUSE_MAX_MS)` fait comme si le dernier bip datait de 700 ms : le premier bip part dès la première mesure proche.

Une distance de `0`, ou supérieure à 200 mm, coupe le son avec `no_tone()`. Comme la décision de biper est prise à l'arrivée de chaque mesure, les bips ne peuvent pas être plus rapprochés que les mesures du capteur, environ 200 ms. En dessous de 6 cm environ, la pause calculée devient plus courte que cet intervalle, et le buzzer bipe alors à chaque mesure, environ cinq fois par seconde. Après **Arrêter**, le bloc `finally` coupe le buzzer.

**En Arduino** : [Le radar de recul](/docs/software/arduino/projets/instruments/parking-sensor).

**Pour comprendre** : [Mesurer la distance](/docs/software/micropython/explorer/distance/mesurer).
