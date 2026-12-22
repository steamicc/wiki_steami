---
title: Température, humidité, pression
sidebar_position: 6
---

import TOCInline from '@theme/TOCInline';

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore Würth humidite -->

# Température, humidité, pression

<TOCInline toc={toc} />

## Mesurer la température, l’humidité et la pression

```python file=.external/micropython-steami-sample/examples/environnement/meteo/main.py

```

**Dossier** : <LienSample id="environnement/meteo" />.

`Temperature` donne la température en °C, `Humidity` l'humidité relative en % et `Pressure` la pression en hPa. Sur une V1c, les trois classes utilisent le BME280 et le programme affiche trois fois `Composant : BME280` ; sur une V1a ou une V1b, il affiche `WSEN-HIDS` pour la température et l'humidité, `WSEN-PADS` pour la pression. Si le capteur ne répond pas, les lectures renvoient `nan`.

`altitude()` donne l'altitude en mètres avec la pression standard au niveau de la mer, 1013,25 hPa. Pour une meilleure estimation, lui passer la pression du jour, ramenée au niveau de la mer : `pression.altitude(1020.0)`. La formule est la même sur toutes les releases.

La calibration de la température enregistrée dans la zone de configuration du DAPLink est appliquée d'elle-même (voir [Calibration](../reference/capteurs.md#calibration)). `temperature.set_offset(-0.5)` ajoute en plus un décalage, en °C, à chaque `read()` de cet objet.

## Le point de rosée

```python file=.external/micropython-steami-lib/lib/steami/examples/humidity.py

```

Le point de rosée est la température à laquelle il faudrait refroidir l'air pour que l'eau qu'il contient commence à se déposer, comme la buée sur une vitre froide. Plus il est proche de la température de l'air, plus l'air est humide. `dew_point()` le calcule en °C, avec la formule de Magnus, la même sur les trois releases, à partir d'une mesure de l'humidité et de la température de `Temperature`, calibration `tc` comprise.

`dew_point()` renvoie `nan` quand l'humidité ou la température manque ; un capteur de température absent est signalé sous le nom `Temperature`.

L'exemple [`humidity.py`](../reference/exemples/steami-board/environnement/humidite.md) écrit au démarrage `Humidity sensor:` suivi du nom de la puce (`BME280` sur une V1c, `WSEN-HIDS` sur une V1a ou une V1b), ou `No humidity sensor:` suivi de la cause. Il affiche ensuite chaque seconde l'humidité relative et le point de rosée, par exemple `45.2 %RH, dew point 11.3 C` ; quand le point de rosée n'est pas calculable, seule l'humidité s'affiche, et rien ne s'affiche tant que l'humidité manque.

## Avec les pilotes BME280, WSEN-HIDS et WSEN-PADS

Les programmes de cette section viennent des exemples de la bibliothèque (voir [Aller plus loin : les pilotes](../reference/capteurs.md#aller-plus-loin--les-pilotes)).

<ReleaseTabs>
<Release releases="v1a v1b">

Deux capteurs Würth : le WSEN-HIDS (humidité et température, adresse `0x5F`) et le WSEN-PADS (pression et température, adresse `0x5D`). Ces programmes ne s'adressent qu'à une V1a ou une V1b : une V1c n'a aucun de ces deux capteurs, et le programme s'y arrête sur une erreur.

```python file=.external/micropython-steami-lib/lib/wsen-hids/examples/humidity_temperature.py

```

```python file=.external/micropython-steami-lib/lib/wsen-pads/examples/basic_reader.py

```

`read_one_shot()` du WSEN-HIDS lance une seule mesure et renvoie `(humidité, température)` ; `read()` du WSEN-PADS renvoie `(pression, température)`. Les exemples du WSEN-HIDS montrent aussi le chauffage intégré, qui sèche le capteur ([`heater_demo.py`](../reference/exemples/wsen-hids.md#heaterdemo)), le point de rosée ([`dew_point.py`](../reference/exemples/wsen-hids.md#dew_point)) et une alerte qui, à chaque mesure (une par seconde), affiche un avertissement et fait biper deux fois le buzzer tant que l'humidité dépasse 70 %, le seuil du risque de moisissure ([`humidity_alert.py`](../reference/exemples/wsen-hids.md#humidityalert), l'équivalent du croquis Arduino [HumidityAlert](../../arduino/reference/exemples/wsen-hids.md#humidityalert)) ; ceux du WSEN-PADS une alerte quand la pression baisse sous un seuil ([`threshold_alert.py`](../reference/exemples/wsen-pads.md#threshold_alert)) et un détecteur d'étage ([`floor_detector.py`](../reference/exemples/wsen-pads.md#floor_detector)).

Exemples à essayer sur la carte : [Exemples WSEN-HIDS](../reference/exemples/wsen-hids.md) et [Exemples WSEN-PADS](../reference/exemples/wsen-pads.md).

</Release>
<Release releases="v1c">

Un seul capteur, le BME280, à l'adresse `0x76`.

```python file=.external/micropython-steami-lib/lib/bme280/examples/basic_reader.py

```

`read_one_shot()` lance une seule mesure et renvoie `(température, pression, humidité)`. Le pilote donne aussi l'altitude (`altitude()`) et le point de rosée (`dew_point()`), en °C.

Quatre autres exemples du pilote sont les équivalents des croquis Arduino de même nom, présentés en détail sur la page [Exemples BME280](../../arduino/reference/exemples/bme280.md). Les trois premiers écrivent une ligne par seconde dans la console :

- [`dew_point_monitor.py`](../reference/exemples/bme280.md#dewpointmonitor) ajoute à la température et à l'humidité le point de rosée, `Td` : la température à laquelle il faudrait refroidir l'air pour que l'eau qu'il contient commence à se déposer. Quand l'air est à moins de 2 °C de son point de rosée (`CONDENSATION_MARGIN_C`), une deuxième ligne s'ajoute : `Condensation risk is high.` C'est l'équivalent du croquis [DewPointMonitor](../../arduino/reference/exemples/bme280.md#dewpointmonitor), qui détaille la formule de Magnus ;
- [`comfort_zone.py`](../reference/exemples/bme280.md#comfortzone) affiche aussi le point de rosée, suivi d'un verdict sur le confort de la pièce : `Comfortable` de 18 à 26 °C et de 30 à 65 % d'humidité, bornes comprises, sinon `Too cold`, `Too hot`, `Too dry` ou `Too humid`. La température est testée avant l'humidité : une pièce à 16 °C et 20 % d'humidité est seulement `Too cold`. Les bornes se changent en tête du programme (`TEMPERATURE_MIN_C`, `HUMIDITY_MAX_RH`…). C'est l'équivalent du croquis [ComfortZone](../../arduino/reference/exemples/bme280.md#comfortzone) ;
- [`altitude.py`](../reference/exemples/bme280.md#altitude) affiche la pression, l'altitude estimée et la variation d'altitude depuis le démarrage (`since start`). L'altitude au-dessus du niveau de la mer n'est juste que si `SEA_LEVEL_HPA`, 1013,25 hPa dans le programme, est remplacé par la pression du jour ramenée au niveau de la mer ; la variation depuis le démarrage n'en dépend pas, et suit une montée d'escalier. Pour une mesure moins bruitée, le programme met le capteur en mesure continue, avec 16 échantillons de pression par mesure et le filtre du capteur. C'est l'équivalent du croquis [Altitude](../../arduino/reference/exemples/bme280.md#altitude) ;
- [`weather_station.py`](../reference/exemples/bme280.md#weatherstation) **modifie la carte** : il nomme `WEATHER.CSV` le [fichier du disque USB](./fichiers/disque-usb.md), puis y ajoute, après l'en-tête `temperature;pression;humidite;altitude` (écrit seulement si le fichier est vide), une ligne toutes les 5 secondes avec la température, la pression, l'humidité et l'altitude, qu'il affiche aussi dans la console. Il n'efface jamais le fichier : un nouveau lancement ajoute ses lignes à la suite des précédentes. L'altitude est calculée avec 1013,25 hPa au niveau de la mer ; la ligne en commentaire `capteur.sea_level_pressure_hpa = 1020.0` change cette valeur. Malgré son nom, il ne fait pas comme le croquis [WeatherStation](../../arduino/reference/exemples/bme280.md#weatherstation), qui suit la tendance de la pression toutes les 10 secondes sans rien écrire sur la carte.

`dew_point_monitor.py` et `comfort_zone.py` appellent `read()` une seule fois, puis passent la température et l'humidité de cette mesure à `BME280.dew_point_from()`, qui calcule le point de rosée sans nouvelle mesure. `dew_point()` ferait un nouveau `read()` : la température affichée et celle du calcul viendraient alors de deux mesures différentes.

Exemples à essayer sur la carte : [Exemples BME280](../reference/exemples/bme280.md).

</Release>
</ReleaseTabs>

## Voir aussi

- La même page [en Arduino](../../arduino/explorer/environnement.md) et [en blocs](../../blocs/explorer/environnement.md).
