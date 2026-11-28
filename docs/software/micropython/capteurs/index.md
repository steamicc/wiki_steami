---
title: Capteurs
sidebar_position: 5
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore Würth -->

# Capteurs en MicroPython

Les pages de cette section donnent un programme MicroPython pour chaque fonction de la carte : température, humidité, pression, mouvement, boussole, distance, lumière et couleur, batterie. Chaque programme affiche ses mesures avec `print()`, dans la console du bouton **Essayer sur la carte** (voir [Essayer le code sur la carte](../essayer)), dans [Thonny](../thonny) ou dans [mpremote](../mpremote).

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Avant de commencer

Les programmes utilisent d'abord la couche [`steami`](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami) de la bibliothèque [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib). Elle reconnaît la release de la carte (V1a, V1b ou V1c) et donne une **classe par fonction**, comme `Temperature` ou `Compass`, qui choisit le composant présent sur la carte. Un même programme tourne donc tel quel sur les trois releases. C'est l'équivalent MicroPython des classes `SteamiTemperature`, `SteamiCompass`… de la bibliothèque Arduino (voir la page [Capteurs](../../arduino/capteurs) en Arduino).

Les pilotes des composants (`bme280`, `ism330dl`…) restent disponibles pour ce que les classes n'offrent pas, comme la proximité de l'APDS-9960 ou un réglage du composant : ils sont décrits plus bas, dans [Aller plus loin : les pilotes](#aller-plus-loin--les-pilotes), puis à la fin de chaque page par fonction.

Ce qu'il faut savoir :

- **Rien à installer.** La couche `steami` et les pilotes sont inclus dans le firmware MicroPython de la carte (voir [Installation du firmware](../install)). Le bouton **Essayer sur la carte** propose d'installer ce firmware si la carte ne l'a pas.
- **Importer les noms un par un.** `from steami import Temperature` charge seulement ce dont la température a besoin : un programme ne dépense de la mémoire que pour les fonctions qu'il importe. `from steami import *` n'importe rien.
- **La même forme pour toutes les classes.** Créer l'objet ne touche pas à la carte. `begin()` cherche le composant et renvoie `True` s'il répond, `False` sinon ; une lecture faite avant `begin()` l'appelle d'elle-même. Ensuite, `chip()` donne le nom du composant utilisé (par exemple `"BME280"`), `is_available()` dit si la fonction marche et `error()` donne la raison d'un échec : `"not on this board"` (la release n'a pas ce composant), `"no answer"` (le composant ne répond pas)…
- **Une valeur à la place d'une mesure absente.** Si la fonction manque, les lectures ne lèvent pas d'erreur : elles renvoient une valeur donnée sur chaque page par fonction, le plus souvent `nan` (_not a number_), qui s'affiche `nan`. `math.isnan(valeur)` permet de la reconnaître. Une fonction qui a échoué n'est pas réessayée avant le redémarrage du programme.
- **Des messages codés.** La bibliothèque affiche une fois chaque problème, sur une ligne qui commence par `[STeaMi]` et finit par un code : `E10` quand un composant ne répond pas, `E20` quand la fonction n'existe pas sur cette release. Ce sont les mêmes codes qu'en Arduino (voir [Les messages](../../arduino/carte#les-messages)).

## Quel composant répond selon la release

Les capteurs dépendent de la release de la carte (voir [Révisions de la carte](/docs/hardware/revisions#capteurs-internes)). La V1c, la seule release distribuée aujourd'hui, remplace les deux capteurs Würth (WSEN-HIDS et WSEN-PADS) et l'APDS-9960 par un seul BME280. Chaque classe utilise le composant de ce tableau :

| Fonction                              | Classes                      | V1a et V1b                 | V1c                 |
| ------------------------------------- | ---------------------------- | -------------------------- | ------------------- |
| [Température](./environnement)        | `Temperature`                | WSEN-HIDS, sinon WSEN-PADS | BME280              |
| [Humidité](./environnement)           | `Humidity`                   | WSEN-HIDS                  | BME280              |
| [Pression](./environnement)           | `Pressure`                   | WSEN-PADS                  | BME280              |
| [Mouvement](./mouvement)              | `Accelerometer`, `Gyroscope` | ISM330DL                   | ISM330DL            |
| [Boussole](./boussole)                | `Compass`, `Magnetometer`    | LIS2MDL                    | LIS2MDL             |
| [Distance](./distance)                | `Distance`                   | VL53L1X                    | VL53L1X             |
| [Lumière, couleur, gestes](./lumiere) | `Light`, `Color`, `Gesture`  | APDS-9960                  | aucun (message E20) |
| [Batterie](./batterie)                | `Battery`                    | BQ27441                    | BQ27441             |

La V1a et la V1b utilisent les mêmes composants. Une classe qui partage un composant avec une autre (`Accelerometer` et `Gyroscope`, par exemple) utilise le même pilote : il n'est créé qu'une fois.

### Reconnaître la carte

Ce programme de la bibliothèque affiche la release reconnue, d'où vient la réponse, puis l'état de chaque composant :

```python file=.external/micropython-steami-lib/lib/steami/examples/board_info.py

```

La release est cherchée une seule fois, dans cet ordre :

1. une release imposée par le programme, avec `Steami.begin("V1c")` (ou `"V1a"`, `"V1b"`) : rien n'est lu sur la carte ;
2. le code de révision enregistré dans la zone de configuration du DAPLink, s'il existe (voir [Identifier sa version](/docs/hardware/revisions#identifier-sa-version)) ;
3. sinon, les capteurs qui répondent sur le bus I²C : un BME280 désigne une V1c, un WSEN-HIDS, un WSEN-PADS ou un APDS-9960 une V1a ou une V1b, sans pouvoir les distinguer.

Sur une V1c, la première ligne affichée ressemble à `[STeaMi] Board V1c (read from the board config, revision 131)`. Dans un programme, `Steami.release_name()` donne la release en texte (`"V1c"`, ou `"unknown"` si aucun capteur n'a répondu), `Steami.is_v1c()` vaut `True` sur une V1c, et `Steami.has(Function.LIGHT)` dit à l'avance si la release possède une fonction (`Steami`, `Function` : `from steami import Function, Steami`).

## Les pages par fonction

Chaque page donne d'abord le programme de la couche `steami`, puis, dans sa dernière section, celui du pilote du composant :

- [Mouvement](./mouvement) : l'accélération, la vitesse de rotation et les secousses, avec `Accelerometer` et `Gyroscope`.
- [Boussole](./boussole) : le cap carte à plat ou tenue inclinée, le champ magnétique et la calibration de la boussole, avec `Compass` et `Magnetometer`.
- [Distance](./distance) : la distance de l'objet le plus proche, mesurée par le capteur de temps de vol, avec `Distance`.
- [Température, humidité, pression](./environnement) : les trois mesures et l'altitude, avec `Temperature`, `Humidity` et `Pressure`.
- [Lumière, couleur et gestes](./lumiere) : la lumière, la couleur et les gestes de la main, avec `Light`, `Color` et `Gesture`, sur la V1a et la V1b seulement.
- [Batterie](./batterie) : la charge, la tension et le courant de la batterie, avec `Battery`.

## Calibration

Trois calibrations peuvent être enregistrées dans la zone de configuration du DAPLink, une petite mémoire de la carte qui garde aussi son nom et sa révision (voir [SteamiConfig](../../daplink#steamiconfig)) :

| Clé  | Calibration                                   | Classes qui l'appliquent  |
| ---- | --------------------------------------------- | ------------------------- |
| `tc` | Température : gain et décalage, par composant | `Temperature`             |
| `cm` | Magnétomètre                                  | `Compass`, `Magnetometer` |
| `ca` | Décalages de l'accéléromètre, en g            | `Accelerometer`           |

Les classes appliquent ces calibrations d'elles-mêmes, une fois par composant, au premier usage, même quand la release est imposée par `Steami.begin("V1c")`. Il n'y a rien à écrire dans le programme. Celui-ci indique quelles calibrations la carte a reçues :

```python run
from steami import Accelerometer, Compass, Steami, Temperature

for fonction in (Temperature(), Accelerometer(), Compass()):
    if fonction.begin():
        if Steami.calibrated(fonction.chip()):
            print(fonction.chip(), ": calibration appliquée")
        else:
            print(fonction.chip(), ": pas de calibration enregistrée")
    else:
        print("Pas de", type(fonction).__name__, ":", fonction.error())
```

Sans calibration enregistrée, les mesures restent celles du composant. Deux réglages s'ajoutent dans le programme, sans rien enregistrer :

- `Compass.calibrate()` et `Magnetometer.calibrate()` (voir [Boussole](./boussole)) ;
- `Temperature.set_offset()` (voir [Température, humidité, pression](./environnement)).

Ils sont perdus au redémarrage du programme. Pour qu'une calibration reste sur la carte, l'écrire dans la zone de configuration avec le module `steami_config` : ses exemples [`calibrate_temperature.py`](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/steami_config/examples/calibrate_temperature.py), [`calibrate_magnetometer.py`](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/steami_config/examples/calibrate_magnetometer.py) et [`calibrate_accelerometer.py`](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/steami_config/examples/calibrate_accelerometer.py) mesurent, puis enregistrent le résultat. Ils modifient la carte de façon durable : la future page Stockage ([issue #20](https://github.com/steamicc/wiki_steami/issues/20)) décrira cet enregistrement ; en attendant, voir la section [SteamiConfig](../../daplink#steamiconfig) de la page DAPLink.

## Aller plus loin : les pilotes

Chaque composant a son pilote dans micropython-steami-lib, inclus lui aussi dans le firmware. Il donne accès à tout ce que le composant sait faire : modes de mesure, filtres, proximité, point de rosée… Tous suivent les mêmes [conventions](../conventions) : le constructeur prend le bus I²C interne, `I2C(1)`, puis des méthodes comme `temperature()`, `pressure_hpa()` ou `acceleration_g()`.

| Pilote                                                                                  | Composant                           | Releases      | Exemples                                                                                        |
| --------------------------------------------------------------------------------------- | ----------------------------------- | ------------- | ----------------------------------------------------------------------------------------------- |
| [bme280](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/bme280)       | Pression, humidité, température     | V1c           | [examples](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/bme280/examples)    |
| [wsen-hids](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/wsen-hids) | Humidité, température               | V1a, V1b      | [examples](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/wsen-hids/examples) |
| [wsen-pads](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/wsen-pads) | Pression, température               | V1a, V1b      | [examples](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/wsen-pads/examples) |
| [ism330dl](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/ism330dl)   | Accéléromètre, gyroscope            | V1a, V1b, V1c | [examples](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/ism330dl/examples)  |
| [lis2mdl](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/lis2mdl)     | Magnétomètre                        | V1a, V1b, V1c | [examples](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/lis2mdl/examples)   |
| [vl53l1x](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/vl53l1x)     | Distance (temps de vol)             | V1a, V1b, V1c | [examples](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/vl53l1x/examples)   |
| [apds9960](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/apds9960)   | Lumière, couleur, gestes, proximité | V1a, V1b      | [examples](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/apds9960/examples)  |
| [bq27441](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/bq27441)     | Jauge de batterie                   | V1a, V1b, V1c | [examples](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/bq27441/examples)   |

Le README de chaque pilote, au lien de son nom, décrit toute son API.

**Pilote créé ou pilote partagé.** Un pilote créé dans le programme, comme `BME280(I2C(1))`, ne reçoit pas les calibrations de la zone de configuration. Dans un programme qui utilise aussi les classes par fonction, il crée un second objet pour le même composant et peut défaire les réglages des classes : le constructeur de `ISM330DL` remet par exemple l'accéléromètre sur ±2 g, alors que `Accelerometer` l'a réglé sur ±8 g. Dans ce cas, prendre plutôt le **pilote partagé** des classes :

```python
from steami import Chip, Steami

bme = Steami.bme280()  # le pilote partagé, ou None si le BME280 ne répond pas
Steami.calibrate(Chip.BME280)  # lui applique la calibration enregistrée, s'il y en a une
print(bme.dew_point())
```

`Steami.wsen_hids()`, `wsen_pads()`, `apds9960()`, `vl53l1x()`, `ism330dl()`, `lis2mdl()` et `bq27441()` donnent de la même façon les autres pilotes partagés.

Les programmes des pilotes, tirés des exemples de la bibliothèque, sont donnés à la fin de chaque page par fonction.

## Microphone

Le microphone IMP34DT05 n'a pas encore de pilote dans le firmware MicroPython : cette page ne le couvre pas. En Arduino, voir la section [Microphone](../../arduino/capteurs/microphone).

## Voir aussi

- [Capteurs en Arduino](../../arduino/capteurs) : les mêmes fonctions avec la bibliothèque Arduino STeaMi
- [Révisions de la carte](/docs/hardware/revisions) : les composants de chaque release
- [Conventions API des drivers](../conventions) : la forme commune des pilotes
- [README de la couche `steami`](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/steami/README.md) : toute l'API des classes par fonction, en anglais
- [Exemples de la couche `steami`](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami/examples) : un programme par fonction
