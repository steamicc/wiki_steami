---
title: Avec le pilote VL53L1X
sidebar_position: 5
description: 'Tout ce que le composant sait faire, sans passer par la classe.'
---

<!-- cspell:ignore activites projets -->

# Avec le pilote VL53L1X

Le pilote VL53L1X lit le capteur directement, sans passer par `Distance` ni `Proximity`.

Le programme de cette page vient des exemples de la bibliothèque (voir [Aller plus loin : les pilotes](/docs/software/micropython/reference/capteurs#aller-plus-loin--les-pilotes)).

```python file=.external/micropython-steami-lib/lib/vl53l1x/examples/distance.py

```

`read()` renvoie la distance en millimètres ; ce programme l'affiche en continu. D'autres programmes réagissent à cette distance :

- [Une alarme de proximité](/docs/software/micropython/explorer/distance/alarme) fait sonner le buzzer quand un objet s'approche ;
- [Le radar de recul](/docs/software/micropython/projets/instruments/parking-sensor) bipe de plus en plus vite quand un objet s'approche, comme un radar de recul : une pause de 700 ms entre deux bips à 200 mm, de 10 ms à 10 mm, et le silence au-delà de 200 mm. Il a [son équivalent en Arduino](/docs/software/arduino/projets/instruments/parking-sensor) ;
- [`object_counter.py`](/docs/software/micropython/reference/exemples/vl53l1x#objectcounter) compte les objets qui passent devant le capteur. Il mesure d'abord le fond pendant une seconde environ, champ de vision dégagé, puis compte chaque passage plus proche que ce fond d'au moins 50 mm ; un fond à 50 mm ou moins, ou sans mesure, l'arrête avec un message. C'est l'équivalent du croquis Arduino [ObjectCounter](/docs/software/arduino/reference/exemples/vl53l1x#objectcounter) ;
- [`gesture_detection.py`](/docs/software/micropython/reference/exemples/vl53l1x#gesturedetection) allume ou éteint la LED bleue quand une main passe vite devant le capteur : plus près que 150 mm, puis au-delà de 250 mm en 600 ms au plus. Une main qui reste devant le capteur ne change rien. C'est l'équivalent du croquis Arduino [GestureDetection](/docs/software/arduino/reference/exemples/vl53l1x#gesturedetection).

Exemples à essayer sur la carte : [Exemples VL53L1X](/docs/software/micropython/reference/exemples/vl53l1x).
