---
title: Distance
sidebar_position: 3
---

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

`read()` renvoie la distance en millimètres ; ce programme l'affiche en continu. L'exemple [`proximity_alert.py`](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/vl53l1x/examples/proximity_alert.py) fait sonner le buzzer quand un objet s'approche.
