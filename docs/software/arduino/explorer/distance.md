---
title: 'Distance : capteur de temps de vol'
sidebar_label: Distance
sidebar_position: 5
---

import TOCInline from '@theme/TOCInline';

import EssayerExemple from '@site/src/components/EssayerExemple';

# Distance : capteur de temps de vol

Les croquis de cette page, sauf celui de la proximité, viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), où chacun est compilé pour la STeaMi. Ils y sont republiés sous licence GPL-3.0. Le bouton **Essayer sur la carte** au-dessus du croquis envoie sur la carte le programme compilé. Chaque programme affiche ses mesures dans le moniteur série, à 115200 bauds.

Avant de commencer, installer la bibliothèque STeaMi : voir [Avant de commencer](/docs/software/arduino/reference/capteurs#avant-de-commencer) sur la page Les capteurs : classes et composants.

<TOCInline toc={toc} />

## Mesurer la distance

```cpp file=.external/arduino-steami-sample/examples/distance/mesure/mesure.ino

```

<EssayerExemple id="distance/mesure" source="sample" />

`read()` donne la distance en millimètres, et `cm()` en centimètres. `read()` renvoie `-1`, et `cm()` renvoie `NAN`, quand le capteur ne répond pas, ne donne pas de résultat à temps ou déclare la mesure non valable, en particulier quand rien n'est à portée. Une vraie distance de 0 mm se lit aussi `-1`.

## Mesurer la proximité

Cet exemple de la bibliothèque, **Fichier → Exemples → STeaMi → STEAMI_BOARD → Proximity** dans l'Arduino IDE, écrit ses messages en anglais :

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Proximity/Proximity.ino

```

Cet exemple se téléverse depuis la page [Exemples STEAMI_BOARD](../reference/exemples/steami-board/distance-lumiere/proximite.md), qui le présente en détail.

`SteamiProximity` lit le même VL53L1X que `SteamiDistance`, avec le même driver partagé, sur les trois releases. `read()` donne un nombre de 0 à 255 qui augmente quand un objet s'approche : 255 moins la distance en millimètres, et 0 à 255 mm et au-delà. Une distance de 0 mm comptant comme une absence de mesure, la plus grande valeur lue est 254, à 1 mm. `read()` renvoie aussi 0 quand le capteur ne voit pas de cible ou ne répond pas.

`isNear()` vaut `true` quand une cible est à moins de 100 mm ; `isNear(50)` change ce seuil, en millimètres. Il vaut `false` quand le capteur ne voit pas de cible ou ne répond pas. Comme pour `SteamiDistance`, chaque appel fait sa propre mesure : la valeur affichée et le mot `near` viennent de deux mesures.

Ce croquis allume la LED rouge quand un objet passe à moins de 10 cm (100 mm) du capteur, et l'éteint sinon. Pour l'essayer, approcher une main de l'avant de la carte :

```cpp file=.external/arduino-steami-sample/examples/distance/proximite/proximite.ino

```

<EssayerExemple id="distance/proximite" source="sample" />

Sur la V1a et la V1b, l'APDS-9960 mesure lui aussi une proximité, par la lumière infrarouge renvoyée : elle se lit avec son driver (voir [Lumière, couleur et gestes](./lumiere.md#avec-le-driver-apds-9960)).

## Avec le driver VL53L1X

Composant VL53L1X, présent sur toutes les releases. Driver : bibliothèque STeaMi.

```cpp file=.external/arduino-steami-sample/examples/distance/driver-vl53l1x/driver-vl53l1x.ino

```

<EssayerExemple id="distance/driver-vl53l1x" source="sample" />

Les exemples **STeaMi → VL53L1X** montrent aussi un compteur de passages (**ObjectCounter**) et un geste de la main devant le capteur qui allume ou éteint la LED (**GestureDetection**). Un radar de recul (**ParkingSensor**) et une alarme de proximité (**ProximityAlarm**) sont dans le dépôt arduino-steami-sample.

Exemples à essayer sur la carte : [Exemples VL53L1X](../reference/exemples/vl53l1x.md).

## Voir aussi

- La même page [en MicroPython](../../micropython/explorer/distance.md) et [en blocs](../../blocs/explorer/distance.md).
