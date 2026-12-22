---
title: Mesurer la distance
sidebar_position: 1
description: "La distance de l'objet le plus proche, en millimètres ou en centimètres."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Mesurer la distance

Ce croquis écrit dans le moniteur série, deux fois par seconde, la distance de l'objet le plus proche, par exemple `Distance : 250 mm`. Approcher puis éloigner une main de l'avant de la carte pour voir la valeur changer.

```cpp file=.external/arduino-steami-sample/examples/distance/mesure/mesure.ino

```

<EssayerExemple id="distance/mesure" source="sample" />

Le capteur VL53L1X mesure la distance de l'objet le plus proche en face de lui. `read()` donne la distance en millimètres, et `cm()` en centimètres. `read()` renvoie `-1`, et `cm()` renvoie `NAN`, quand le capteur ne répond pas, ne donne pas de résultat à temps ou déclare la mesure non valable, en particulier quand rien n'est à portée. Une vraie distance de 0 mm se lit aussi `-1`.
