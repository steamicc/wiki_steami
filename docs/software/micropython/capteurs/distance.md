---
title: Distance
sidebar_position: 3
---

import micropython from '@site/micropython.json';

# Distance : capteur de temps de vol

```python run
from time import sleep_ms

from steami import Distance

distance = Distance()

if not distance.begin():
    print("Pas de capteur de distance :", distance.error())

while True:
    mm = distance.read()
    if mm < 0:
        print("pas de mesure")
    else:
        print("{} mm ({:.1f} cm)".format(mm, mm / 10))
    sleep_ms(500)
```

Le VL53L1X mesure la distance de l'objet le plus proche en face de lui. `read()` donne la distance en millimètres, et `cm()` en centimètres. `read()` renvoie `-1`, et `cm()` renvoie `nan`, quand le capteur ne répond pas ou ne donne pas de résultat. Une vraie distance de 0 mm se lit aussi `-1`. Le capteur ne signale pas toujours une cible hors de portée : `read()` peut alors renvoyer un nombre de millimètres qui n'est pas une mesure fiable.

## Avec le pilote VL53L1X

Le programme de cette section vient des exemples de la bibliothèque (voir [Aller plus loin : les pilotes](../capteurs#aller-plus-loin--les-pilotes)).

```python file=.external/micropython-steami-lib/lib/vl53l1x/examples/distance.py

```

`read()` renvoie la distance en millimètres ; ce programme l'affiche en continu. Les autres exemples du pilote réagissent à cette distance :

- [`proximity_alert.py`](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/vl53l1x/examples/proximity_alert.py) fait sonner le buzzer quand un objet s'approche ;
- <a href={`https://github.com/steamicc/micropython-steami-lib/blob/${micropython.version}/lib/vl53l1x/examples/parking_sensor.py`}><code>parking_sensor.py</code></a> bipe de plus en plus vite quand un objet s'approche, comme un radar de recul : une pause de 700 ms entre deux bips à 200 mm, de 10 ms à 10 mm, et le silence au-delà de 200 mm. C'est l'équivalent du croquis Arduino [ParkingSensor](../../arduino/exemples/vl53l1x#parkingsensor) ;
- <a href={`https://github.com/steamicc/micropython-steami-lib/blob/${micropython.version}/lib/vl53l1x/examples/object_counter.py`}><code>object_counter.py</code></a> compte les objets qui passent devant le capteur. Il mesure d'abord le fond pendant une seconde environ, champ de vision dégagé, puis compte chaque passage plus proche que ce fond d'au moins 50 mm ; un fond à 50 mm ou moins, ou sans mesure, l'arrête avec un message. C'est l'équivalent du croquis Arduino [ObjectCounter](../../arduino/exemples/vl53l1x#objectcounter) ;
- <a href={`https://github.com/steamicc/micropython-steami-lib/blob/${micropython.version}/lib/vl53l1x/examples/gesture_detection.py`}><code>gesture_detection.py</code></a> allume ou éteint la LED bleue quand une main passe vite devant le capteur : plus près que 150 mm, puis au-delà de 250 mm en 600 ms au plus. Une main qui reste devant le capteur ne change rien. C'est l'équivalent du croquis Arduino [GestureDetection](../../arduino/exemples/vl53l1x#gesturedetection).
