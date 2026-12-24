---
title: Un thermomètre mini-maxi
sidebar_position: 3
description: 'La température, et ses extrêmes depuis le départ.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Un thermomètre mini-maxi

Comme les thermomètres de jardin, la carte garde la température la plus basse (aiguille bleue) et la plus haute (aiguille rouge). L'aiguille blanche suit la mesure. A recommence.

![Écran rond de la carte : un cadran gradué de -10 à 50, une aiguille blanche, une bleue et une rouge](/img/software/micropython/projets/thermometre-mini-maxi.webp)

```cpp file=.external/arduino-steami-sample/examples/projets/thermometre-mini-maxi/thermometre-mini-maxi.ino

```

<EssayerExemple id="projets/thermometre-mini-maxi" source="sample" />

`min(mini, temperature)` donne le plus petit des deux nombres : le minimum ne change que si la nouvelle mesure est plus basse. Le moniteur série écrit un nom devant chaque nombre : le traceur série de l'IDE Arduino peut donc les tracer.

**Défi** : faire biper la carte quand la température dépasse 30 °C.

<details>
<summary>Une solution</summary>

Ajouter une condition dans `loop()`, avant `delay(500)` :

```cpp norun
  if (temperature > 30) {
    tone(SPEAKER, 880, 200);
    Serial.println("Trop chaud !");
  }
```

</details>

**En MicroPython** : [Un thermomètre mini-maxi](/docs/software/micropython/projets/instruments/thermometre-mini-maxi).

**Pour comprendre** : [Mesurer la température, l'humidité et la pression](/docs/software/arduino/explorer/environnement/mesurer).
