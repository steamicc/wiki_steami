---
title: 'Les capteurs : classes et composants'
sidebar_position: 1
description: 'Trouver la classe et le composant de chaque capteur de la carte.'
---

# Les capteurs : classes et composants

Les pages d'[Explorer la carte](../explorer/index.md) donnent un programme minimal pour chaque fonction de la carte. Chaque programme affiche ses mesures dans le moniteur série, à 115200 bauds.

Les croquis de ces pages viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), où chacun est compilé pour la STeaMi. Ils y sont republiés sous licence GPL-3.0. Quelques pages montrent à la place un exemple de la bibliothèque STeaMi, de **Fichier → Exemples → STeaMi → STEAMI_BOARD**. Le bouton **Essayer sur la carte** au-dessus du croquis envoie sur la carte le programme compilé.

## Avant de commencer

- installer la bibliothèque **STeaMi** depuis le gestionnaire de bibliothèques (voir [Bibliothèques STeaMi](../demarrer/installation.md)). Si la compilation s'arrête sur l'en-tête d'une classe, comme `SteamiAccelerometer.h: No such file or directory`, la bibliothèque installée est trop ancienne : la mettre à jour ;
- garder en tête que les capteurs sont sur le [bus I²C interne](../explorer/broches/i2c/index.md#le-bus-ic-interne) : les classes par fonction s'en chargent ; les programmes avec le driver passent au driver le bus `Steami.wire()` de `<SteamiBoard.h>`.

Chaque rubrique de capteur commence par la **classe par fonction**, comme `SteamiTemperature` ou `SteamiCompass`. Le programme marche tel quel sur une V1a, une V1b ou une V1c : la classe choisit le composant présent sur la carte. Si la carte n'a pas ce composant (lumière, couleur et gestes sur une V1c) ou s'il ne répond pas, `begin()` renvoie `false`, un message s'affiche une fois sur le moniteur série et les lectures renvoient une valeur qui signale l'absence de mesure, donnée dans les pages de chaque fonction. Ce message part au démarrage, souvent avant l'ouverture du moniteur : ouvrir le moniteur série à 115200 bauds, puis appuyer sur le bouton Reset de la carte pour le lire (voir [Les messages](/docs/software/arduino/explorer/avance/carte/messages)).

Dans chaque rubrique, la page « Avec le pilote … » sert à ce que la classe n'offre pas, comme la proximité infrarouge de l'APDS-9960 ou un réglage du composant. Les composants dépendent de la release de la carte (voir [Révisions](/docs/hardware/revisions)) : quand ils diffèrent, ces programmes sont présentés en onglets **V1a / V1b / V1c**. Un driver créé dans le programme ne reçoit pas les calibrations de la zone de configuration du DAPLink : pour une mesure calibrée, garder la classe (voir [les drivers partagés](/docs/software/arduino/explorer/avance/carte/pilotes-partages)). La [forme commune des classes](/docs/software/arduino/explorer/avance/carte/classes#la-forme-commune), leurs [messages](/docs/software/arduino/explorer/avance/carte/messages) et les [calibrations](../explorer/avance/carte/index.md#calibrations) sont décrits dans [Reconnaître la carte](../explorer/avance/carte/index.md).

L'écran a aussi deux classes, `SteamiDisplay` et `SteamiScreen`, décrites sur leur propre page, [Écran](../explorer/ecran/index.md). Les boutons et le D-PAD, les pads et la LED RGB, avec `SteamiButtons`, `SteamiPad` et `SteamiLed`, sont sur la page [LED, boutons et pads](../explorer/led-boutons/index.md). Le fichier du disque USB a sa classe, `SteamiUsbFile`, décrite dans [Fichier du disque USB](../explorer/fichiers/disque-usb/index.md). La radio entre cartes a la classe `SteamiRadio`, décrite dans [Radio et Bluetooth](../explorer/radio/index.md) ; les autres usages du Bluetooth passent directement par la bibliothèque STM32duinoBLE.

Pour aller plus loin, la bibliothèque STeaMi fournit des exemples plus complets, rangés par composant dans **Fichier → Exemples → STeaMi**. La page [Exemples à essayer](./exemples/index.md) les reprend un par un, avec un bouton pour les envoyer sur la carte ; la page « Avec le pilote … » de chaque rubrique renvoie aux exemples de ce composant. Les exemples des classes par fonction sont dans **STeaMi → STEAMI_BOARD** (voir [Exemples STEAMI_BOARD](./exemples/steami-board/index.md)).

## Quel composant répond selon la release

[![Photos des deux faces d'une V1c. Face avant : le BME280 mesure la température, l'humidité et la pression ; le VL53L1X, la distance ; l'IMP34DT05 est le microphone. Face arrière : l'ISM330DL mesure le mouvement, le LIS2MDL sert de boussole et le BQ27441 suit la batterie. La V1c n'a pas de capteur de lumière, de couleur ni de gestes.](/img/hardware/reperes/capteurs.webp)](pathname:///img/hardware/reperes/capteurs.webp)

| Fonction                                                   | Classes                                       | V1a et V1b                 | V1c                   |
| ---------------------------------------------------------- | --------------------------------------------- | -------------------------- | --------------------- |
| [Mouvement](../explorer/mouvement/index.md)                | `SteamiAccelerometer`, `SteamiGyroscope`      | ISM330DL                   | ISM330DL              |
| [Boussole](../explorer/mouvement/boussole/index.md)        | `SteamiCompass`, `SteamiMagnetometer`         | LIS2MDL                    | LIS2MDL               |
| [Distance](../explorer/distance/index.md)                  | `SteamiDistance`, `SteamiProximity`           | VL53L1X                    | VL53L1X               |
| [Température](../explorer/environnement/index.md)          | `SteamiTemperature`                           | WSEN-HIDS, sinon WSEN-PADS | BME280                |
| [Humidité](../explorer/environnement/index.md)             | `SteamiHumidity`                              | WSEN-HIDS                  | BME280                |
| [Pression](../explorer/environnement/index.md)             | `SteamiPressure`                              | WSEN-PADS                  | BME280                |
| [Lumière, couleur et gestes](../explorer/lumiere/index.md) | `SteamiLight`, `SteamiColor`, `SteamiGesture` | APDS-9960                  | aucun (message `E20`) |
| [Batterie](../explorer/batterie/index.md)                  | `SteamiBattery`                               | BQ27441                    | BQ27441               |
| [Microphone](../explorer/son/microphone/index.md)          | `SteamiMicrophone`                            | IMP34DT05                  | IMP34DT05             |

## Les pages

Les rubriques d'[Explorer la carte](../explorer/index.md) qui mesurent une grandeur :

- [**Mouvement : accéléromètre et gyroscope**](../explorer/mouvement/index.md) : l'accélération, la vitesse de rotation, la détection d'une secousse, l'orientation et la chute libre, puis le driver ISM330DL.
- [**Boussole : magnétomètre**](../explorer/mouvement/boussole/index.md) : le cap de la carte tenue à plat ou inclinée, sa calibration, gardée ou non sur la carte, et le champ magnétique, puis le driver LIS2MDL.
- [**Distance : capteur de temps de vol**](../explorer/distance/index.md) : la distance en millimètres ou en centimètres, la proximité, puis le driver VL53L1X.
- [**Pression, humidité et température**](../explorer/environnement/index.md) : la température, l'humidité, la pression, l'altitude et le point de rosée, puis les drivers WSEN-PADS, WSEN-HIDS et BME280.
- [**Lumière, couleur et gestes**](../explorer/lumiere/index.md) : sur la V1a et la V1b seulement, la lumière, la couleur et les gestes de la main, puis le driver APDS-9960.
- [**Batterie**](../explorer/batterie/index.md) : la charge, la tension, le courant, la capacité, la santé et le temps restant de la batterie, puis le driver BQ27441.
- [**Microphone**](../explorer/son/microphone/index.md) : le niveau sonore, sa calibration, la fréquence dominante et les échantillons, puis le driver IMP34DT05.

## Voir aussi

- La même page [en MicroPython](../../micropython/reference/capteurs.md) et [en blocs](../../blocs/reference/capteurs.md).
- [Calibrer les capteurs](../parcours/calibrer/index.md) : la démarche de calibration, capteur par capteur, pour la classe.
