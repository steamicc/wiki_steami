---
title: Distance
sidebar_position: 5
---

import TOCInline from '@theme/TOCInline';

# Distance : capteur de temps de vol

<TOCInline toc={toc} />

## Mesurer la distance

```python file=.external/micropython-steami-lib/lib/steami/examples/distance.py

```

Le VL53L1X mesure la distance de l'objet le plus proche en face de lui. `read()` donne la distance en millimètres, et `cm()` en centimètres. `read()` renvoie `-1`, et `cm()` renvoie `nan`, quand le capteur ne répond pas, ne donne pas de résultat ou déclare la mesure non valable, en particulier quand rien n'est à portée. L'exemple affiche chaque seconde la distance, par exemple `250 mm (25.0 cm)`, ou `no result` quand `read()` renvoie `-1` ; au démarrage, il écrit `Distance sensor:` suivi du nom de la puce, ou `No distance sensor:` suivi de la cause. Une vraie distance de 0 mm se lit aussi `-1`.

## Mesurer la proximité

```python file=.external/micropython-steami-lib/lib/steami/examples/proximity.py

```

`Proximity` lit le même VL53L1X que `Distance`, avec le même pilote partagé, sur les trois releases. `read()` donne un nombre de 0 à 255 qui augmente quand un objet s'approche : 255 moins la distance en millimètres, et 0 à 255 mm et au-delà. Une distance de 0 mm comptant comme une absence de mesure, la plus grande valeur lue est 254, à 1 mm. `read()` renvoie aussi 0 quand le capteur ne voit pas de cible ou ne répond pas.

L'exemple affiche, deux fois par seconde, une jauge de 20 caractères suivie de la valeur, par exemple `[#####...............]  64 near` : chaque `#` représente un vingtième de 255, et le mot `near` apparaît quand une cible est à moins de 100 mm. Au démarrage, il écrit `Proximity sensor:` suivi du nom de la puce, ou `No proximity sensor:` suivi de la cause. Pour l'essayer, approcher une main de l'avant de la carte.

`is_near()` vaut `True` quand une cible est à moins de 100 mm ; `is_near(50)` change ce seuil, en millimètres. Il vaut `False` quand le capteur ne voit pas de cible ou ne répond pas. Comme pour `Distance`, chaque appel fait sa propre mesure : la valeur affichée et le mot `near` viennent de deux mesures.

Sur la V1a et la V1b, l'APDS-9960 mesure lui aussi une proximité, par la lumière infrarouge renvoyée : elle se lit avec son pilote (voir [Lumière, couleur et gestes](./lumiere.md#avec-le-pilote-apds-9960)). L'exemple [`proximity.py`](../reference/exemples/steami-board/distance-lumiere/proximite.md) est aussi décrit dans la section « Exemples à essayer ».

## Avec le pilote VL53L1X

Le programme de cette section vient des exemples de la bibliothèque (voir [Aller plus loin : les pilotes](../reference/capteurs.md#aller-plus-loin--les-pilotes)).

```python file=.external/micropython-steami-lib/lib/vl53l1x/examples/distance.py

```

`read()` renvoie la distance en millimètres ; ce programme l'affiche en continu. Les autres exemples, ceux du pilote et ceux du dépôt [micropython-steami-sample](https://github.com/steamicc/micropython-steami-sample), réagissent à cette distance :

- [`proximity_alert.py`](../reference/exemples/vl53l1x.md#proximityalarm) fait sonner le buzzer quand un objet s'approche ;
- [`parking_sensor.py`](../reference/exemples/vl53l1x.md#parkingsensor) bipe de plus en plus vite quand un objet s'approche, comme un radar de recul : une pause de 700 ms entre deux bips à 200 mm, de 10 ms à 10 mm, et le silence au-delà de 200 mm. C'est l'équivalent du croquis Arduino [ParkingSensor](../../arduino/reference/exemples/vl53l1x.md#parkingsensor) ;
- [`object_counter.py`](../reference/exemples/vl53l1x.md#objectcounter) compte les objets qui passent devant le capteur. Il mesure d'abord le fond pendant une seconde environ, champ de vision dégagé, puis compte chaque passage plus proche que ce fond d'au moins 50 mm ; un fond à 50 mm ou moins, ou sans mesure, l'arrête avec un message. C'est l'équivalent du croquis Arduino [ObjectCounter](../../arduino/reference/exemples/vl53l1x.md#objectcounter) ;
- [`gesture_detection.py`](../reference/exemples/vl53l1x.md#gesturedetection) allume ou éteint la LED bleue quand une main passe vite devant le capteur : plus près que 150 mm, puis au-delà de 250 mm en 600 ms au plus. Une main qui reste devant le capteur ne change rien. C'est l'équivalent du croquis Arduino [GestureDetection](../../arduino/reference/exemples/vl53l1x.md#gesturedetection).

Exemples à essayer sur la carte : [Exemples VL53L1X](../reference/exemples/vl53l1x.md).

## Voir aussi

- La même page [en Arduino](../../arduino/explorer/distance.md) et [en blocs](../../blocs/explorer/distance.md).
