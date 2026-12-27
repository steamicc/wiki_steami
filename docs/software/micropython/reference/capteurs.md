---
title: 'Les capteurs : classes et composants'
sidebar_position: 1
description: 'Trouver la classe et le composant de chaque capteur de la carte.'
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore Würth -->

# Les capteurs : classes et composants

Les pages d'[Explorer la carte](../explorer/index.md) donnent un programme MicroPython pour chaque fonction de la carte : température, humidité, pression, mouvement, boussole, distance, lumière et couleur, batterie, microphone. Chaque programme affiche ses mesures avec `print()`, dans la console du bouton **Essayer sur la carte** (voir [Premier essai pas à pas](../demarrer/premier-essai.md)), dans [Thonny](../outils/thonny/index.md) ou dans [mpremote](../outils/mpremote/index.md).

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Avant de commencer

Les programmes utilisent d'abord la couche [`steami`](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami) de la bibliothèque [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib). Elle reconnaît la release de la carte (V1a, V1b ou V1c) et donne une **classe par fonction**, comme `Temperature` ou `Compass`, qui choisit le composant présent sur la carte. Un même programme tourne donc tel quel sur les trois releases. C'est l'équivalent MicroPython des classes `SteamiTemperature`, `SteamiCompass`… de la bibliothèque Arduino (voir la page [Explorer la carte](../../arduino/explorer/index.md) en Arduino).

Les pilotes des composants (`bme280`, `ism330dl`…) restent disponibles pour ce que les classes n'offrent pas, comme la proximité infrarouge de l'APDS-9960 ou un réglage du composant : ils sont décrits plus bas, dans [Aller plus loin : les pilotes](#aller-plus-loin--les-pilotes), puis, pour chaque fonction, dans la page « Avec le pilote du composant » de sa rubrique.

Ce qu'il faut savoir :

- **Rien à installer sur une V1c.** La couche `steami` et les pilotes de la V1c sont inclus dans le firmware MicroPython de la carte (voir [Installation du firmware](../demarrer/installation.md)). Le bouton **Essayer sur la carte** propose d'installer ce firmware si la carte ne l'a pas. Sur une V1a ou une V1b, il installe aussi, la première fois, les pilotes de leurs capteurs propres (`apds9960`, `wsen_hids`, `wsen_pads`), qui ne sont pas dans le firmware.
- **Importer les noms un par un.** `from steami import Temperature` charge seulement ce dont la température a besoin : un programme ne dépense de la mémoire que pour les fonctions qu'il importe. `from steami import *` n'importe rien.
- **La même forme pour toutes les classes.** Créer l'objet ne touche pas à la carte. `begin()` cherche le composant et renvoie `True` s'il répond, `False` sinon ; une lecture faite avant `begin()` l'appelle d'elle-même. Ensuite, `chip()` donne le nom du composant utilisé (par exemple `"BME280"`), `is_available()` dit si la fonction marche et `error()` donne la raison d'un échec : `"not on this board"` (la release n'a pas ce composant), `"no answer"` (le composant ne répond pas)…
- **Une valeur à la place d'une mesure absente.** Si la fonction manque, les lectures ne lèvent pas d'erreur : elles renvoient une valeur donnée dans les pages de chaque fonction, le plus souvent `nan` (_not a number_), qui s'affiche `nan`. `math.isnan(valeur)` permet de la reconnaître. Une fonction qui a échoué n'est pas réessayée avant le redémarrage du programme, sauf le microphone quand la mémoire a manqué (voir [Microphone](../explorer/son/microphone/index.md#la-mémoire-et-larrêt)).
- **Des messages codés.** La bibliothèque affiche une fois chaque problème, sur une ligne qui commence par `[STeaMi]` et finit par un code : `E10` quand un composant ne répond pas, `E20` quand la fonction n'existe pas sur cette release, `E21` quand le pilote d'un capteur des V1a et V1b n'est pas installé. Ce sont les mêmes codes qu'en Arduino ; leur liste est dans [Les messages](/docs/software/micropython/explorer/avance/carte/messages).

Pour aller plus loin, la bibliothèque fournit des exemples plus complets, rangés par composant. La page [Exemples à essayer](./exemples/index.md) les reprend un par un, avec un bouton pour les lancer sur la carte. Les exemples des classes par fonction sont dans [Exemples STEAMI](./exemples/steami-board/index.md).

## Quel composant répond selon la release

Les capteurs dépendent de la release de la carte (voir [Révisions de la carte](/docs/hardware/revisions#capteurs-internes)). La V1c remplace les deux capteurs Würth (WSEN-HIDS et WSEN-PADS) et l'APDS-9960 par un seul BME280. Chaque classe utilise le composant de ce tableau :

[![Photos des deux faces d'une V1c. Face avant : le BME280 mesure la température, l'humidité et la pression ; le VL53L1X, la distance ; l'IMP34DT05 est le microphone. Face arrière : l'ISM330DL mesure le mouvement, le LIS2MDL sert de boussole et le BQ27441 suit la batterie. La V1c n'a pas de capteur de lumière, de couleur ni de gestes.](/img/hardware/reperes/capteurs.webp)](pathname:///img/hardware/reperes/capteurs.webp)

| Fonction                                                 | Classes                      | V1a et V1b                 | V1c                 |
| -------------------------------------------------------- | ---------------------------- | -------------------------- | ------------------- |
| [Température](../explorer/environnement/index.md)        | `Temperature`                | WSEN-HIDS, sinon WSEN-PADS | BME280              |
| [Humidité](../explorer/environnement/index.md)           | `Humidity`                   | WSEN-HIDS                  | BME280              |
| [Pression](../explorer/environnement/index.md)           | `Pressure`                   | WSEN-PADS                  | BME280              |
| [Mouvement](../explorer/mouvement/index.md)              | `Accelerometer`, `Gyroscope` | ISM330DL                   | ISM330DL            |
| [Boussole](../explorer/mouvement/boussole/index.md)      | `Compass`, `Magnetometer`    | LIS2MDL                    | LIS2MDL             |
| [Distance](../explorer/distance/index.md)                | `Distance`, `Proximity`      | VL53L1X                    | VL53L1X             |
| [Lumière, couleur, gestes](../explorer/lumiere/index.md) | `Light`, `Color`, `Gesture`  | APDS-9960                  | aucun (message E20) |
| [Batterie](../explorer/batterie/index.md)                | `Battery`                    | BQ27441                    | BQ27441             |
| [Microphone](../explorer/son/microphone/index.md)        | `Microphone`                 | IMP34DT05                  | IMP34DT05           |

La V1a et la V1b utilisent les mêmes composants. Une classe qui partage un composant avec une autre (`Accelerometer` et `Gyroscope`, par exemple) utilise le même pilote : il n'est créé qu'une fois. Les boutons, les pads et la LED RGB ont leurs classes, `Buttons`, `Pad` et `Led`, décrites dans [LED, boutons et pads](../explorer/led-boutons/index.md) ; le fichier du disque USB a la sienne, `UsbFile`, décrite dans [Fichier du disque USB](../explorer/fichiers/disque-usb/index.md).

### Reconnaître la carte

Comment la couche `steami` reconnaît la release de la carte, et le programme qui l'affiche : voir la page [Reconnaître la carte](../explorer/avance/carte/index.md).

## Les pages par fonction

Dans [Explorer la carte](../explorer/index.md), chaque fonction a sa rubrique : des programmes avec la couche `steami`, puis une page « Avec le pilote du composant » :

- [Mouvement](../explorer/mouvement/index.md) : l'accélération, la vitesse de rotation, les secousses, l'orientation et la chute libre, avec `Accelerometer` et `Gyroscope`.
- [Boussole](../explorer/mouvement/boussole/index.md) : le cap carte à plat ou tenue inclinée, le champ magnétique et la calibration de la boussole, gardée ou non sur la carte, avec `Compass` et `Magnetometer`.
- [Distance](../explorer/distance/index.md) : la distance de l'objet le plus proche, mesurée par le capteur de temps de vol, avec `Distance`, et la proximité, avec `Proximity`.
- [Température, humidité, pression](../explorer/environnement/index.md) : les trois mesures, l'altitude et le point de rosée, avec `Temperature`, `Humidity` et `Pressure`.
- [Lumière, couleur et gestes](../explorer/lumiere/index.md) : la lumière, la couleur et les gestes de la main, avec `Light`, `Color` et `Gesture`, sur la V1a et la V1b seulement.
- [Batterie](../explorer/batterie/index.md) : la charge, la tension, le courant, la capacité, la santé et le temps restant de la batterie, avec `Battery`.
- [Microphone](../explorer/son/microphone/index.md) : le niveau sonore, la fréquence dominante et les échantillons du son, avec `Microphone`.

## Calibration

Quatre calibrations peuvent être enregistrées dans la zone de configuration du DAPLink, une petite mémoire de la carte qui garde aussi son nom et sa révision (voir [SteamiConfig](../../reference/daplink/api-micropython.md#steamiconfig)) :

| Clé  | Calibration                                   | Classes qui l'appliquent  |
| ---- | --------------------------------------------- | ------------------------- |
| `tc` | Température : gain et décalage, par composant | `Temperature`             |
| `cm` | Magnétomètre                                  | `Compass`, `Magnetometer` |
| `ca` | Décalages de l'accéléromètre, en g            | `Accelerometer`           |
| `mi` | Décalage du niveau sonore, en dB              | `Microphone`              |

Les classes appliquent ces calibrations d'elles-mêmes, une fois par composant, au premier usage, même quand la release est imposée par `Steami.begin("V1c")`. Il n'y a rien à écrire dans le programme. Celui-ci indique quelles calibrations la carte a reçues :

```python run
from steami import Accelerometer, Compass, Microphone, Steami, Temperature

for fonction in (Temperature(), Accelerometer(), Compass(), Microphone()):
    if fonction.begin():
        if Steami.calibrated(fonction.chip()):
            print(fonction.chip(), ": calibration appliquée")
        else:
            print(fonction.chip(), ": pas de calibration enregistrée")
    else:
        print("Pas de", type(fonction).__name__, ":", fonction.error())
```

Sans calibration enregistrée, les mesures restent celles du composant. Trois réglages s'ajoutent dans le programme, sans rien enregistrer :

- `Compass.calibrate()` et `Magnetometer.calibrate()`, sans `save=True` (voir [Boussole](../explorer/mouvement/boussole/index.md)) ;
- `Temperature.set_offset()` (voir [Température, humidité, pression](../explorer/environnement/index.md)) ;
- `Microphone.set_offset()` (voir [Microphone](/docs/software/micropython/explorer/son/microphone/reglages#le-décalage-et-la-calibration)).

Ils sont perdus au redémarrage du programme. Pour qu'une calibration reste sur la carte, l'écrire dans la zone de configuration : `calibrate(12, save=True)` le fait pour la boussole (voir [Enregistrer la calibration](/docs/software/micropython/explorer/mouvement/boussole/a-plat#enregistrer-la-calibration)), et le module `steami_config` pour toutes les calibrations : ses exemples [`calibrate_temperature.py`](./exemples/steami-config/calibrations.md#calibrate_temperature), [`calibrate_accelerometer.py`](./exemples/steami-config/calibrations.md#calibrate_accelerometer) et [`calibrate_microphone.py`](./exemples/steami-config/calibrations.md#calibrate_microphone) mesurent, puis enregistrent le résultat. Ils modifient la carte de façon durable : voir [Les précautions des exemples](./exemples/steami-config/ecriture.md#les-précautions-des-exemples). L'activité [Calibrer les capteurs](../parcours/calibrer/index.md) explique la démarche capteur par capteur, pour la classe.

## Aller plus loin : les pilotes

Chaque composant a son pilote dans micropython-steami-lib, inclus lui aussi dans le firmware, sauf ceux des capteurs propres aux V1a et V1b : `apds9960`, `wsen_hids` et `wsen_pads` s'installent à part sur ces cartes (voir [Avant de commencer](#avant-de-commencer)). Il donne accès à tout ce que le composant sait faire : modes de mesure, filtres, proximité, point de rosée… Tous suivent les mêmes [conventions](./conventions.md) : le constructeur prend le bus I²C interne, `I2C("I2CINT")`, puis des méthodes comme `temperature()`, `pressure_hpa()` ou `acceleration_g()`. Seul le pilote du microphone, `im34dt05`, n'est pas sur le bus I²C : son constructeur ne prend aucun paramètre.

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
| [im34dt05](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/im34dt05)   | Microphone (IMP34DT05)              | V1a, V1b, V1c | [examples](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/im34dt05/examples)  |

Le README de chaque pilote, au lien de son nom, décrit toute son API.

**Pilote créé ou pilote partagé.** Un pilote créé dans le programme, comme `BME280(I2C("I2CINT"))`, ne reçoit pas les calibrations de la zone de configuration. Dans un programme qui utilise aussi les classes par fonction, il crée un second objet pour le même composant et peut défaire les réglages des classes : le constructeur de `ISM330DL` remet par exemple l'accéléromètre sur ±2 g, alors que `Accelerometer` l'a réglé sur ±8 g. Dans ce cas, prendre plutôt le **pilote partagé** des classes :

```python run
from steami import Chip, Steami

bme = Steami.bme280()  # le pilote partagé, ou None si le BME280 ne répond pas
if bme is None:
    print("BME280 indisponible. Cet exemple nécessite une STeaMi V1c.")
else:
    Steami.calibrate(Chip.BME280)  # applique la calibration enregistrée, si elle existe
    print("Point de rosée : {:.1f} °C".format(bme.dew_point()))
```

Le BME280 équipe la V1c. Sur V1a ou V1b, le programme affiche un message d’indisponibilité.

`Steami.wsen_hids()`, `wsen_pads()`, `apds9960()`, `vl53l1x()`, `ism330dl()`, `lis2mdl()`, `bq27441()` et `imp34dt05()` donnent de la même façon les autres pilotes partagés. `Steami.imp34dt05()` démarre en plus le microphone et lui applique sa calibration (voir [Microphone](/docs/software/micropython/explorer/son/microphone/pilote)).

Des programmes courts avec les pilotes, tirés des exemples de la bibliothèque, sont donnés dans la page « Avec le pilote du composant » de chaque rubrique.

## Voir aussi

- La même page [en Arduino](../../arduino/reference/capteurs.md) et [en blocs](../../blocs/reference/capteurs.md).
- [Explorer la carte en Arduino](../../arduino/explorer/index.md) : les mêmes fonctions avec la bibliothèque Arduino STeaMi
- [Révisions de la carte](/docs/hardware/revisions) : les composants de chaque release
- [Conventions de l'API des pilotes](./conventions.md) : la forme commune des pilotes
- [README de la couche `steami`](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/steami/README.md) : toute l'API des classes par fonction, en anglais
- [Exemples de la couche `steami`](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami/examples) : un programme par fonction
