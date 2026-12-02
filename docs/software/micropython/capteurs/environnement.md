---
title: Température, humidité, pression
sidebar_position: 4
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import micropython from '@site/micropython.json';

<!-- cspell:ignore Würth -->

# Température, humidité, pression

```python run
from time import sleep

from steami import Humidity, Pressure, Temperature

temperature = Temperature()
humidite = Humidity()
pression = Pressure()

for fonction in (temperature, humidite, pression):
    if fonction.begin():
        print("Composant :", fonction.chip())
    else:
        print("Pas de mesure :", fonction.error())

while True:
    print(
        "{:.1f} °C  {:.0f} %  {:.1f} hPa  {:.0f} m".format(
            temperature.read(), humidite.read(), pression.read(), pression.altitude()
        )
    )
    sleep(1)
```

`Temperature` donne la température en °C, `Humidity` l'humidité relative en % et `Pressure` la pression en hPa. Sur une V1c, les trois classes utilisent le BME280 et le programme affiche trois fois `Composant : BME280` ; sur une V1a ou une V1b, il affiche `WSEN-HIDS` pour la température et l'humidité, `WSEN-PADS` pour la pression. Si le capteur ne répond pas, les lectures renvoient `nan`.

`altitude()` donne l'altitude en mètres avec la pression standard au niveau de la mer, 1013,25 hPa. Pour une meilleure estimation, lui passer la pression du jour, ramenée au niveau de la mer : `pression.altitude(1020.0)`. La formule est la même sur toutes les releases.

La calibration de la température enregistrée dans la zone de configuration du DAPLink est appliquée d'elle-même (voir [Calibration](../capteurs#calibration)). `temperature.set_offset(-0.5)` ajoute en plus un décalage, en °C, à chaque `read()` de cet objet.

## Avec les pilotes BME280, WSEN-HIDS et WSEN-PADS

Les programmes de cette section viennent des exemples de la bibliothèque (voir [Aller plus loin : les pilotes](../capteurs#aller-plus-loin--les-pilotes)).

<ReleaseTabs>
<Release releases="v1a v1b">

Deux capteurs Würth : le WSEN-HIDS (humidité et température, adresse `0x5F`) et le WSEN-PADS (pression et température, adresse `0x5D`). Ces programmes ne s'adressent qu'à une V1a ou une V1b : une V1c n'a aucun de ces deux capteurs, et le programme s'y arrête sur une erreur.

```python file=.external/micropython-steami-lib/lib/wsen-hids/examples/humidity_temperature.py

```

```python file=.external/micropython-steami-lib/lib/wsen-pads/examples/basic_reader.py

```

`read_one_shot()` du WSEN-HIDS lance une seule mesure et renvoie `(humidité, température)` ; `read()` du WSEN-PADS renvoie `(pression, température)`. Les exemples du WSEN-HIDS montrent aussi le chauffage intégré, qui sèche le capteur ([`heater_demo.py`](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/wsen-hids/examples/heater_demo.py)), le point de rosée ([`dew_point.py`](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/wsen-hids/examples/dew_point.py)) et une alerte qui, à chaque mesure (une par seconde), affiche un avertissement et fait biper deux fois le buzzer tant que l'humidité dépasse 70 %, le seuil du risque de moisissure (<a href={`https://github.com/steamicc/micropython-steami-lib/blob/${micropython.version}/lib/wsen-hids/examples/humidity_alert.py`}><code>humidity_alert.py</code></a>, l'équivalent du croquis Arduino [HumidityAlert](../../arduino/exemples/wsen-hids#humidityalert)) ; ceux du WSEN-PADS une alerte quand la pression baisse sous un seuil ([`threshold_alert.py`](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/wsen-pads/examples/threshold_alert.py)) et un détecteur d'étage ([`floor_detector.py`](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/wsen-pads/examples/floor_detector.py)).

</Release>
<Release releases="v1c">

Un seul capteur, le BME280, à l'adresse `0x76`.

```python file=.external/micropython-steami-lib/lib/bme280/examples/basic_reader.py

```

`read_one_shot()` lance une seule mesure et renvoie `(température, pression, humidité)`. Le pilote donne aussi l'altitude (`altitude()`) et le point de rosée (`dew_point()`), en °C.

</Release>
</ReleaseTabs>
