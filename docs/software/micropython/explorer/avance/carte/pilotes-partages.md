---
title: Les pilotes partagés
sidebar_position: 3.5
description: "Accéder au pilote d'un composant déjà créé par la bibliothèque, pour une mesure ou un réglage que les classes n'offrent pas."
---

# Les pilotes partagés

![Deux personnages regardent la même étoile dans un télescope à deux oculaires](/img/software/explorer/carte-pilotes-partages-banniere.webp)

Les classes par fonction couvrent l'usage courant. Pour une mesure ou un réglage qu'elles n'offrent pas, comme la proximité infrarouge de l'APDS-9960 ou la plage de mesure du gyroscope, le programme passe par le pilote partagé du composant. `Steami.is_v1c()` et `Steami.is_v1ab()` testent la release. `Steami.claim()` prépare le pilote d'un composant à la première demande et indique s'il répond : `Status.OK` ou `Status.NOT_RESPONDING`. Le pilote s'obtient par son accesseur, qui fait lui-même ce `claim()` et renvoie `None` si le composant ne répond pas (`from steami import Chip, Status, Steami`) :

| Composant           | Valeur pour `Steami.claim()` | Accesseur                 |
| ------------------- | ---------------------------- | ------------------------- |
| BME280              | `Chip.BME280`                | `Steami.bme280()`         |
| WSEN-HIDS           | `Chip.WSEN_HIDS`             | `Steami.wsen_hids()`      |
| WSEN-PADS           | `Chip.WSEN_PADS`             | `Steami.wsen_pads()`      |
| APDS-9960           | `Chip.APDS9960`              | `Steami.apds9960()`       |
| ISM330DL            | `Chip.ISM330DL`              | `Steami.ism330dl()`       |
| LIS2MDL             | `Chip.LIS2MDL`               | `Steami.lis2mdl()`        |
| VL53L1X             | `Chip.VL53L1X`               | `Steami.vl53l1x()`        |
| BQ27441             | `Chip.BQ27441`               | `Steami.bq27441()`        |
| MCP23009E           | `Chip.MCP23009E`             | `Steami.mcp23009e()`      |
| pont I²C du DAPLink | `Chip.DAPLINK`               | `Steami.daplink_bridge()` |

`Steami.daplink_flash()` donne le pilote du fichier du disque USB, sur ce pont. Le microphone IMP34DT05 n'est pas sur le bus I²C : son pilote partagé s'obtient avec `Steami.imp34dt05()`, qui le démarre et renvoie `None` s'il n'envoie aucun son (voir [Microphone : avec le pilote du composant](/docs/software/micropython/explorer/son/microphone/pilote)).

Ce programme fait à la main l'essentiel de ce que fait `Temperature`, sans calibration ni repli sur le WSEN-PADS : il affiche la température chaque seconde, avec le BME280 sur une V1c et le WSEN-HIDS sur une V1a ou une V1b :

```python file=.external/micropython-steami-sample/examples/carte/drivers-partages/main.py

```

**Dossier** : <LienSample id="carte/drivers-partages" />.

## Essayer

[![La classe Temperature et le programme passent par le même pilote partagé, créé une seule fois, pour parler au BME280 de la V1c](/img/diagrams/avance-carte-pilotes-partages.svg)](pathname:///img/diagrams/avance-carte-pilotes-partages.svg)

1. Lancer le programme : sur une V1c, la console écrit `Pas de capteur de lumière sur cette carte`, puis une ligne `Température :` par seconde.
2. Réchauffer la carte en la tenant dans les mains : la température monte peu à peu.
3. Si la ligne affiche `nan`, le capteur ne répond pas ou une lecture a échoué : l'exemple `board_info.py` indique alors quel composant ne répond pas.
4. Le programme tourne sans fin : l'arrêter avec Ctrl-C, ou **Arrêter** sur le wiki.

## Comment ça marche

`Steami.has()` indique si la carte possède un composant pour une fonction : `Function.TEMPERATURE`, `HUMIDITY`, `PRESSURE`, `DISTANCE`, `ACCELEROMETER`, `GYROSCOPE`, `MAGNETOMETER`, `COMPASS`, `LIGHT`, `COLOR`, `GESTURE`, `BATTERY`, `BUTTONS`, `SCREEN`, `MICROPHONE`, `PROXIMITY`, `PADS` ou `USB_FILE`. Sur une V1c, `Steami.has(Function.LIGHT)` vaut `False` : la carte n'a pas de capteur de lumière, de couleur ni de gestes.

Un accesseur qui renvoie `None` garde ce résultat jusqu'au redémarrage : le tester avant d'utiliser le pilote (`capteur = Steami.bme280()`, puis `if capteur is not None:`). Tester `Steami.claim()` d'abord, comme dans l'exemple ci-dessus, revient au même. L'écran partagé s'obtient avec `Steami.display()`, mais un programme passe d'ordinaire par `Screen` (voir [Écran](/docs/software/micropython/explorer/ecran)).

Les classes par fonction utilisent ces mêmes pilotes. Au démarrage d'une classe dont le composant a une calibration dans la zone de configuration (voir [Calibrations](/docs/software/micropython/explorer/avance/carte#calibrations)), cette calibration est appliquée au pilote partagé : ce pilote renvoie alors des mesures calibrées. De même, une fois la classe `Accelerometer` démarrée, `Steami.ism330dl()` mesure l'accélération sur la plage de ±8 g.
