---
title: 'Les capteurs : classes et composants'
sidebar_position: 1
---

# Les capteurs : classes et composants

Les pages d'[Explorer la carte](../explorer/index.md) donnent un programme minimal pour chaque fonction de la carte. Chaque programme affiche ses mesures dans le moniteur série, à 115200 bauds.

Les croquis de ces pages viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), où chacun est compilé pour la STeaMi. Ils y sont republiés sous licence GPL-3.0. Quelques sections montrent à la place un exemple de la bibliothèque STeaMi, de **Fichier → Exemples → STeaMi → STEAMI_BOARD**. Le bouton **Essayer sur la carte** au-dessus du croquis envoie sur la carte le programme compilé.

## Avant de commencer

- installer la bibliothèque **STeaMi** depuis le gestionnaire de bibliothèques (voir [Bibliothèques STeaMi](../demarrer/installation.md)). Si la compilation s'arrête sur l'en-tête d'une classe, comme `SteamiAccelerometer.h: No such file or directory`, la bibliothèque installée est trop ancienne : la mettre à jour ;
- garder en tête que les capteurs sont sur le [bus I²C interne](../demarrer/installation.md#le-bus-ic-interne) : les classes par fonction s'en chargent ; les programmes avec le driver passent au driver le bus `Steami.wire()` de `<SteamiBoard.h>`.

Chaque page de capteur commence par la **classe par fonction**, comme `SteamiTemperature` ou `SteamiCompass`. Son programme marche tel quel sur une V1a, une V1b ou une V1c : la classe choisit le composant présent sur la carte. Si la carte n'a pas ce composant (lumière, couleur et gestes sur une V1c) ou s'il ne répond pas, `begin()` renvoie `false`, un message s'affiche une fois sur le moniteur série et les lectures renvoient une valeur qui signale l'absence de mesure, donnée dans chaque page. Ce message part au démarrage, souvent avant l'ouverture du moniteur : ouvrir le moniteur série à 115200 bauds, puis appuyer sur le bouton Reset de la carte pour le lire (voir [Les messages](../explorer/avance/carte.md#les-messages)).

Une seconde partie, nommée d'après le composant (par exemple **Avec le driver ISM330DL**), sert à ce que la classe n'offre pas, comme la proximité infrarouge de l'APDS-9960 ou un réglage du composant. Les composants dépendent de la release de la carte (voir [Révisions](/docs/hardware/revisions)) : quand ils diffèrent, ces programmes sont présentés en onglets **V1a / V1b / V1c**. Un driver créé dans le programme ne reçoit pas les calibrations de la zone de configuration du DAPLink : pour une mesure calibrée, garder la classe (voir [les drivers partagés](../explorer/avance/carte.md#aller-plus-loin--les-drivers-partagés)). La [forme commune des classes](../explorer/avance/carte.md#la-forme-commune), leurs [messages](../explorer/avance/carte.md#les-messages) et les [calibrations](../explorer/avance/carte.md#calibrations) sont décrits dans [Reconnaître la carte](../explorer/avance/carte.md).

L'écran a aussi deux classes, `SteamiDisplay` et `SteamiScreen`, décrites sur leur propre page, [Écran](../explorer/ecran/index.md). Les boutons et le D-PAD, les pads et la LED RGB, avec `SteamiButtons`, `SteamiPad` et `SteamiLed`, sont sur la page [LED, boutons et pads](../explorer/led-boutons/index.md). Le fichier du disque USB a sa classe, `SteamiUsbFile`, décrite dans [Stockage](../explorer/fichiers/disque-usb.md). Le Bluetooth ([Radio et Bluetooth](../explorer/radio/index.md)) n'a pas de classe par fonction : sa page donne directement la bibliothèque.

Pour aller plus loin, la bibliothèque STeaMi fournit des exemples plus complets, rangés par composant dans **Fichier → Exemples → STeaMi**. La page [Exemples à essayer](./exemples/index.md) les reprend un par un, avec un bouton pour les envoyer sur la carte ; chaque page de capteur renvoie aux exemples de son composant. Les exemples des classes par fonction sont dans **STeaMi → STEAMI_BOARD** (voir [Exemples STEAMI_BOARD](./exemples/steami-board/index.md)).

## Quel composant répond selon la release

| Fonction                                             | Classes                                       | V1a et V1b                 | V1c                   |
| ---------------------------------------------------- | --------------------------------------------- | -------------------------- | --------------------- |
| [Mouvement](../explorer/mouvement/index.md)          | `SteamiAccelerometer`, `SteamiGyroscope`      | ISM330DL                   | ISM330DL              |
| [Boussole](../explorer/mouvement/boussole.md)        | `SteamiCompass`, `SteamiMagnetometer`         | LIS2MDL                    | LIS2MDL               |
| [Distance](../explorer/distance.md)                  | `SteamiDistance`, `SteamiProximity`           | VL53L1X                    | VL53L1X               |
| [Température](../explorer/environnement.md)          | `SteamiTemperature`                           | WSEN-HIDS, sinon WSEN-PADS | BME280                |
| [Humidité](../explorer/environnement.md)             | `SteamiHumidity`                              | WSEN-HIDS                  | BME280                |
| [Pression](../explorer/environnement.md)             | `SteamiPressure`                              | WSEN-PADS                  | BME280                |
| [Lumière, couleur et gestes](../explorer/lumiere.md) | `SteamiLight`, `SteamiColor`, `SteamiGesture` | APDS-9960                  | aucun (message `E20`) |
| [Batterie](../explorer/batterie.md)                  | `SteamiBattery`                               | BQ27441                    | BQ27441               |
| [Microphone](../explorer/son/microphone.md)          | `SteamiMicrophone`                            | IMP34DT05                  | IMP34DT05             |

## Les pages

- [**Mouvement : accéléromètre et gyroscope**](../explorer/mouvement/index.md) : l'accélération, la vitesse de rotation, la détection d'une secousse, l'orientation et la chute libre, puis le driver ISM330DL.
- [**Boussole : magnétomètre**](../explorer/mouvement/boussole.md) : le cap de la carte tenue à plat ou inclinée, sa calibration, gardée ou non sur la carte, et le champ magnétique, puis le driver LIS2MDL.
- [**Distance : capteur de temps de vol**](../explorer/distance.md) : la distance en millimètres ou en centimètres, la proximité, puis le driver VL53L1X.
- [**Pression, humidité et température**](../explorer/environnement.md) : la température, l'humidité, la pression, l'altitude et le point de rosée, puis les drivers WSEN-PADS, WSEN-HIDS et BME280.
- [**Lumière, couleur et gestes**](../explorer/lumiere.md) : sur la V1a et la V1b seulement, la lumière, la couleur et les gestes de la main, puis le driver APDS-9960.
- [**Batterie**](../explorer/batterie.md) : la charge, la tension, le courant, la capacité, la santé et le temps restant de la batterie, puis le driver BQ27441.
- [**Microphone**](../explorer/son/microphone.md) : le niveau sonore, sa calibration, la fréquence dominante et les échantillons, puis le driver IMP34DT05.

## Voir aussi

- La même page [en MicroPython](../../micropython/reference/capteurs.md) et [en blocs](../../blocs/reference/capteurs.md).
- [Calibrer les capteurs](../parcours/calibrer.md) : la démarche de calibration, capteur par capteur, pour la classe.
