---
title: Batterie
sidebar_position: 6
---

# Batterie

```python run
from time import sleep

from steami import Battery

batterie = Battery()

if batterie.begin():
    while True:
        print(
            "{} %  {:.2f} V  {} mA{}".format(
                batterie.percent(),
                batterie.voltage(),
                batterie.current(),
                "  (en charge)" if batterie.is_charging() else "",
            )
        )
        sleep(2)
else:
    print("Pas de jauge :", batterie.error())
```

`percent()` donne la charge en %, `voltage()` la tension en volts et `current()` le courant moyen en mA, positif pendant la charge et négatif pendant la décharge. `is_charging()` vaut `True` quand le courant est positif.

La jauge BQ27441 est alimentée par la batterie : sans batterie (carte alimentée par l'USB seul), elle ne répond pas, `begin()` renvoie `False` et le message `E10` demande de brancher une batterie. Les lectures renvoient alors `0`, `nan`, `0` et `False`. Brancher la batterie, puis relancer le programme.

## Avec le pilote BQ27441

Le programme de cette section vient des exemples de la bibliothèque (voir [Aller plus loin : les pilotes](../capteurs#aller-plus-loin--les-pilotes)).

```python file=.external/micropython-steami-lib/lib/bq27441/examples/fuel_gauge.py

```

Sans batterie, la jauge n'est pas sur le bus I²C : le constructeur lève une erreur `OSError` qui demande de brancher une batterie. Le constructeur indique à la jauge la capacité de la batterie, 650 mAh par défaut ; pour une autre batterie, la passer en paramètre : `BQ27441(i2c, capacity_mAh=1000)`. L'exemple [`tamagotchi.py`](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/bq27441/examples/tamagotchi.py) fait vivre un petit personnage selon la charge de la batterie, sur l'écran, avec le D-PAD et le buzzer.
