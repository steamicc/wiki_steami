---
title: Un thermomètre mini-maxi
sidebar_position: 3
description: 'La température, et ses extrêmes depuis le départ.'
---

<!-- cspell:ignore activites projets -->

# Un thermomètre mini-maxi

Comme les thermomètres de jardin, la carte garde la température la plus basse (aiguille bleue) et la plus haute (aiguille rouge). L'aiguille blanche suit la mesure. A recommence.

![Écran rond de la carte : un cadran gradué de -10 à 50, une aiguille blanche, une bleue et une rouge](/img/software/micropython/projets/thermometre-mini-maxi.webp)

```python file=.external/micropython-steami-sample/examples/projets/thermometre-mini-maxi/main.py

```

`min(mini, temperature)` donne le plus petit des deux nombres : le minimum ne change que si la nouvelle mesure est plus basse. La console écrit un nom devant chaque nombre, et l'onglet [Courbes](/docs/software/micropython/outils/steami-python/courbes) de STeaMi Python les trace.

**Défi** : faire biper la carte quand la température dépasse 30 °C.

<details>
<summary>Une solution</summary>

Importer `tone`, puis ajouter une condition dans la boucle :

```python norun
from steami import Buttons, Screen, Temperature, tone
```

```python norun
    if temperature > 30:
        tone(880, 200)
        print('Trop chaud !')
```

</details>

**Dossier** : <LienSample id="projets/thermometre-mini-maxi" />.

**En Arduino** : [Un thermomètre mini-maxi](/docs/software/arduino/projets/instruments/thermometre-mini-maxi).

**Pour comprendre** : [Mesurer la température, l'humidité et la pression](/docs/software/micropython/explorer/environnement/mesurer).
