---
title: Conventions de l'API des pilotes
sidebar_position: 4
description: 'Retrouver les règles de nommage communes à tous les pilotes.'
---

# Conventions de l'API des pilotes MicroPython

Les pilotes de [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib) partagent les mêmes noms : une fois un pilote connu, les autres se devinent. Cette page donne ces noms, et le [récapitulatif](#récapitulatif) dit quels pilotes ont chaque méthode.

Pour lire simplement un capteur, les classes par fonction, comme `Temperature`, choisissent le composant à la place du programme : voir [Les capteurs](./capteurs.md).

## Construction {#initialisation}

Un pilote de capteur reçoit le bus I²C interne, puis l'adresse, qui est optionnelle :

```python
from machine import I2C
from ism330dl import ISM330DL

imu = ISM330DL(I2C("I2CINT"))
```

Le composant est prêt dès cette ligne : il n'y a pas de `begin()`, contrairement à Arduino. S'il ne répond pas, le constructeur lève une `OSError` (voir [Les erreurs](#exceptions)).

Exceptions :

| Pilote              | Construction                                                                         |
| ------------------- | ------------------------------------------------------------------------------------ |
| `mcp23009e`         | le bus, l'adresse et la broche de reset ; la broche d'interruption en plus si besoin |
| `gc9a01`, `ssd1327` | écrans de la carte : le bus SPI et les broches de commande                           |
| `im34dt05`          | microphone : aucun paramètre                                                         |

## Identification

`device_id()` lit l'identifiant matériel du composant, utile pour le diagnostic :

```python
print("Identifiant : 0x{:02X}".format(imu.device_id()))  # 0x6A
```

## Alimentation

`power_off()` met le composant en veille, pour réduire la consommation, et `power_on()` le réveille. Tous les pilotes du récapitulatif les fournissent.

## Lecture des mesures

### Nom et unité

[![pressure_hpa() se lit en deux parties : la grandeur, la pression, puis l'unité, l'hectopascal. De même, distance_mm() donne des millimètres, voltage_mv() donne des millivolts, acceleration_g() des g. temperature() n'a pas de suffixe : elle donne l'unité usuelle, le degré Celsius.](/img/diagrams/reference-nom-unite.svg)](pathname:///img/diagrams/reference-nom-unite.svg)

Le nom de la méthode est celui de la grandeur. Quand l'unité n'est pas l'unité usuelle, elle est ajoutée en suffixe :

| Méthode                       | Unité                     |
| ----------------------------- | ------------------------- |
| `temperature()`, `humidity()` | °C, % d'humidité relative |
| `pressure_hpa()`              | hectopascal               |
| `distance_mm()`               | millimètre                |
| `voltage_mv()`                | millivolt                 |
| `acceleration_g()`            | g                         |
| `gyroscope_dps()`             | degré/s                   |
| `magnetic_field_ut()`         | microtesla                |

Une grandeur à trois axes est renvoyée en une fois :

```python
ax, ay, az = imu.acceleration_g()
```

Une méthode en `_raw`, comme `pressure_raw()`, donne le nombre lu dans le composant, sans conversion.

### Lecture complète

`read()` renvoie toutes les mesures du capteur en une fois. L'ordre dépend du pilote :

| Pilote      | `read()` renvoie                |
| ----------- | ------------------------------- |
| `bme280`    | température, pression, humidité |
| `wsen_pads` | pression, température           |
| `wsen_hids` | humidité, température           |
| `vl53l1x`   | la distance, en millimètres     |

```python
from bme280 import BME280
from machine import I2C

capteur = BME280(I2C("I2CINT"))
temperature, pression, humidite = capteur.read()
```

### Capteur en veille

Une lecture réveille le capteur s'il est en veille : elle lance une mesure et en attend le résultat. Appeler `power_on()` avant n'est donc pas nécessaire.

```python
capteur.power_off()
print(capteur.temperature())  # lance une mesure, puis la renvoie
```

## Disponibilité des données

`data_ready()` renvoie `True` quand une nouvelle mesure est prête. Le BME280 ne signale pas les nouvelles mesures : pour lui, `True` veut seulement dire qu'aucune mesure n'est en cours.

## Mesure continue ou ponctuelle

[![set_continuous() : le capteur mesure à son rythme et le programme lit quand il veut. trigger_one_shot() : une mesure est lancée et le programme continue pendant ce temps, puis lit le résultat. read_one_shot() : une mesure est lancée, le programme attend et reçoit le résultat.](/img/diagrams/reference-continu-ponctuel.svg)](pathname:///img/diagrams/reference-continu-ponctuel.svg)

Les capteurs d'environnement et le magnétomètre ont deux modes :

| Méthode              | Rôle                                                   |
| -------------------- | ------------------------------------------------------ |
| `set_continuous(…)`  | mesures répétées, au rythme indiqué                    |
| `trigger_one_shot()` | lance une mesure unique sans attendre le résultat      |
| `read_one_shot()`    | lance une mesure unique, attend et renvoie le résultat |

Le paramètre de `set_continuous()` est une constante du pilote, sauf pour `lis2mdl`, qui attend 10, 20, 50 ou 100 hertz.

Le capteur de distance n'a pas de mesure ponctuelle. Il utilise `start_ranging()` et `stop_ranging()`, et son `set_continuous()` prend la durée d'une mesure, le temps entre deux mesures, en millisecondes, et le mode de distance (voir [les exemples VL53L1X](exemples/vl53l1x.md#le-driver-en-bref)).

## Calibration de la température

```python
capteur.set_temp_offset(-0.5)  # décalage simple, en °C

capteur.calibrate_temperature(  # deux points
    ref_low=20.0, measured_low=20.8,
    ref_high=40.0, measured_high=41.3,
)
```

Chaque appel remplace la correction précédente. Elle est perdue au redémarrage du programme : pour la garder sur la carte, voir [Zone de configuration](../../reference/daplink/api-micropython.md#steamiconfig).

## Les erreurs {#exceptions}

Un composant absent, ou une mesure qui n'arrive pas à temps, lève une `OSError`. Un réglage invalide, comme une fréquence qui n'existe pas, lève le plus souvent une `ValueError`.

```python
try:
    capteur = BME280(I2C("I2CINT"))
except OSError:
    print("Le BME280 ne répond pas : cette carte est peut-être une V1a ou une V1b.")
```

Certains pilotes ont des erreurs plus précises, comme `ISM330DLNotFound`. Elles dérivent d'`OSError` : `except OSError` les attrape aussi.

## Récapitulatif

| Méthode                       | apds9960 | bme280 | bq27441 | gc9a01 | im34dt05 | ism330dl | lis2mdl | mcp23009e | ssd1327 | vl53l1x | wsen_hids | wsen_pads |
| ----------------------------- | :------: | :----: | :-----: | :----: | :------: | :------: | :-----: | :-------: | :-----: | :-----: | :-------: | :-------: |
| `device_id()`                 |    ✅    |   ✅   |   ✅    |        |          |    ✅    |   ✅    |           |         |   ✅    |    ✅     |    ✅     |
| `power_on()` / `power_off()`  |    ✅    |   ✅   |   ✅    |   ✅   |    ✅    |    ✅    |   ✅    |    ✅     |   ✅    |   ✅    |    ✅     |    ✅     |
| `data_ready()`                |    ✅    |   ✅   |         |        |    ✅    |    ✅    |   ✅    |           |         |   ✅    |    ✅     |    ✅     |
| `read()`                      |          |   ✅   |         |        |          |          |         |           |         |   ✅    |    ✅     |    ✅     |
| `set_continuous()` / one-shot |          |   ✅   |         |        |          |          |   ✅    |           |         |         |    ✅     |    ✅     |
| calibration de température    |          |   ✅   |         |        |          |    ✅    |   ✅    |           |         |         |    ✅     |    ✅     |

La documentation complète de chaque pilote se trouve dans son README, dans le dossier `lib/<pilote>/` du [dépôt](https://github.com/steamicc/micropython-steami-lib/tree/main/lib). Les règles pour écrire un nouveau pilote sont dans son [CONTRIBUTING.md](https://github.com/steamicc/micropython-steami-lib/blob/main/CONTRIBUTING.md#driver-api-conventions).

## Voir aussi

- La même page [en Arduino](../../arduino/reference/conventions.md).
- [Pilotes bas niveau](./pilotes.md) : la liste des pilotes et leurs exemples.
