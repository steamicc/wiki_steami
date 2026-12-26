---
title: Avec les pilotes BME280, WSEN-HIDS et WSEN-PADS
sidebar_position: 7
description: 'Tout ce que le composant sait faire, sans passer par la classe.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets Würth -->

# Avec les pilotes BME280, WSEN-HIDS et WSEN-PADS

Les programmes de cette page viennent des exemples de la bibliothèque (voir [Aller plus loin : les pilotes](/docs/software/micropython/reference/capteurs#aller-plus-loin--les-pilotes)).

<ReleaseTabs>
<Release releases="v1a v1b">

Deux capteurs Würth : le WSEN-HIDS (humidité et température, adresse `0x5F`) et le WSEN-PADS (pression et température, adresse `0x5D`). Ces programmes ne s'adressent qu'à une V1a ou une V1b : une V1c n'a aucun de ces deux capteurs, et le programme s'y arrête sur une erreur.

```python file=.external/micropython-steami-lib/lib/wsen-hids/examples/humidity_temperature.py

```

```python file=.external/micropython-steami-lib/lib/wsen-pads/examples/basic_reader.py

```

`read_one_shot()` du WSEN-HIDS lance une seule mesure et renvoie `(humidité, température)` ; `read()` du WSEN-PADS renvoie `(pression, température)`. Les exemples du WSEN-HIDS montrent aussi le chauffage intégré, qui sèche le capteur ([`heater_demo.py`](/docs/software/micropython/reference/exemples/wsen-hids#heaterdemo)), le point de rosée ([`dew_point.py`](/docs/software/micropython/reference/exemples/wsen-hids#dew_point)) et une alerte sonore quand l'humidité dépasse 70 % ([Une alarme d'humidité](/docs/software/micropython/explorer/environnement/alarme)) ; ceux du WSEN-PADS une alerte quand la pression baisse sous un seuil ([`threshold_alert.py`](/docs/software/micropython/reference/exemples/wsen-pads#threshold_alert)) et un détecteur d'étage ([`floor_detector.py`](/docs/software/micropython/reference/exemples/wsen-pads#floor_detector)).

Exemples à essayer sur la carte : [Exemples WSEN-HIDS](/docs/software/micropython/reference/exemples/wsen-hids) et [Exemples WSEN-PADS](/docs/software/micropython/reference/exemples/wsen-pads).

</Release>
<Release releases="v1c">

Un seul capteur, le BME280, à l'adresse `0x76`.

```python file=.external/micropython-steami-lib/lib/bme280/examples/basic_reader.py

```

`read_one_shot()` lance une seule mesure et renvoie `(température, pression, humidité)`. Le pilote donne aussi l'altitude (`altitude()`) et le point de rosée (`dew_point()`), en °C.

Trois autres exemples du pilote écrivent une ligne par seconde dans la console. Ils ont leurs équivalents en Arduino, présentés en détail sur la page [Exemples BME280](/docs/software/arduino/reference/exemples/bme280) :

- [`dew_point_monitor.py`](/docs/software/micropython/reference/exemples/bme280#dewpointmonitor) ajoute à la température et à l'humidité le point de rosée, `Td` : la température à laquelle il faudrait refroidir l'air pour que l'eau qu'il contient commence à se déposer. Quand l'air est à moins de 2 °C de son point de rosée (`CONDENSATION_MARGIN_C`), une deuxième ligne s'ajoute : `Condensation risk is high.` C'est l'équivalent du croquis [DewPointMonitor](/docs/software/arduino/reference/exemples/bme280#dewpointmonitor), qui détaille la formule de Magnus ;
- [`comfort_zone.py`](/docs/software/micropython/reference/exemples/bme280#comfortzone) affiche aussi le point de rosée, suivi d'un verdict sur le confort de la pièce : `Comfortable` de 18 à 26 °C et de 30 à 65 % d'humidité, bornes comprises, sinon `Too cold`, `Too hot`, `Too dry` ou `Too humid`. La température est testée avant l'humidité : une pièce à 16 °C et 20 % d'humidité est seulement `Too cold`. Les bornes se changent en tête du programme (`TEMPERATURE_MIN_C`, `HUMIDITY_MAX_RH`…). C'est l'équivalent du croquis [ComfortZone](/docs/software/arduino/reference/exemples/bme280#comfortzone) ;
- [`altitude.py`](/docs/software/micropython/reference/exemples/bme280#altitude) affiche la pression, l'altitude estimée et la variation d'altitude depuis le démarrage (`since start`). L'altitude au-dessus du niveau de la mer n'est juste que si `SEA_LEVEL_HPA`, 1013,25 hPa dans le programme, est remplacé par la pression du jour ramenée au niveau de la mer ; la variation depuis le démarrage n'en dépend pas, et suit une montée d'escalier. Pour une mesure moins bruitée, le programme met le capteur en mesure continue, avec 16 échantillons de pression par mesure et le filtre du capteur. C'est l'équivalent du croquis [Altitude](/docs/software/arduino/reference/exemples/bme280#altitude).

Pour enregistrer ces mesures dans un fichier, voir [Suivre le temps qu'il fait (V1c)](/docs/software/micropython/explorer/environnement/meteo-bme280).

`dew_point_monitor.py` et `comfort_zone.py` appellent `read()` une seule fois, puis passent la température et l'humidité de cette mesure à `BME280.dew_point_from()`, qui calcule le point de rosée sans nouvelle mesure. `dew_point()` ferait un nouveau `read()` : la température affichée et celle du calcul viendraient alors de deux mesures différentes.

Exemples à essayer sur la carte : [Exemples BME280](/docs/software/micropython/reference/exemples/bme280).

</Release>
</ReleaseTabs>

## Essayer

[![V1a et V1b : le WSEN-HIDS lit humidité et température, avec un chauffage intégré ; le WSEN-PADS lit pression et température, avec un filtre. V1c : le BME280 lit les trois mesures, avec échantillons et filtre réglables](/img/diagrams/environnement-pilote.svg)](pathname:///img/diagrams/environnement-pilote.svg)

1. Sur une V1c, lancer `basic_reader.py` : après `BME280 found` et `Device ID:`, la console écrit dix lignes, une par seconde, puis le programme s'arrête.
2. Relancer en gardant la main sur la carte : la température, `T`, monte d'une ligne à l'autre.
3. Sur une V1a ou une V1b, lancer le premier programme : il écrit une seule fois l'humidité, puis la température. Souffler de près sur la carte et relancer aussitôt : l'humidité est plus haute.
4. Lancer ensuite le second : dix lignes, une toutes les demi-secondes environ, avec la pression, `P`, et la température, `T`.
