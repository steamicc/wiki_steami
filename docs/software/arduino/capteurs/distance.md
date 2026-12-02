---
title: 'Distance : capteur de temps de vol'
sidebar_label: Distance
sidebar_position: 3
---

import TOCInline from '@theme/TOCInline';

import EssayerExemple from '@site/src/components/EssayerExemple';

# Distance : capteur de temps de vol

Les croquis de cette page viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), où chacun est compilé pour la STeaMi. Ils y sont republiés sous licence GPL-3.0. Le bouton **Téléverser** sous un croquis envoie sur la carte le programme compilé. Chaque programme affiche ses mesures dans le moniteur série, à 115200 bauds.

Avant de commencer, installer la bibliothèque STeaMi : voir [Avant de commencer](/docs/software/arduino/capteurs#avant-de-commencer) sur la page Capteurs.

<TOCInline toc={toc} />

## Mesurer la distance

```cpp file=.external/arduino-steami-sample/examples/distance/mesure/mesure.ino

```

<EssayerExemple id="distance/mesure" source="sample" />

`read()` donne la distance en millimètres, et `cm()` en centimètres. `read()` renvoie `-1`, et `cm()` renvoie `NAN`, quand le capteur ne répond pas ou ne donne pas de résultat à temps. Le capteur ne signale pas une cible hors de portée : `read()` renvoie quand même un nombre de millimètres, qui n'est pas une mesure fiable. Une vraie distance de 0 mm se lit aussi `-1`.

## Avec le driver VL53L1X

Composant VL53L1X, présent sur toutes les releases. Driver : bibliothèque STeaMi.

```cpp file=.external/arduino-steami-sample/examples/distance/driver-vl53l1x/driver-vl53l1x.ino

```

<EssayerExemple id="distance/driver-vl53l1x" source="sample" />

Les exemples **STeaMi → VL53L1X** montrent aussi un radar de recul (**ParkingSensor**), une alarme de proximité (**ProximityAlarm**), un compteur de passages (**ObjectCounter**) et un geste de la main devant le capteur qui allume ou éteint la LED (**GestureDetection**).

Exemples à essayer sur la carte : [Exemples VL53L1X](../exemples/vl53l1x).
