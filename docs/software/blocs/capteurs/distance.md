---
title: Distance
sidebar_position: 3
description: Mesurer une distance et détecter un objet proche avec le capteur de temps de vol de la carte STeaMi, en blocs.
---

# Distance : capteur de temps de vol

Le capteur envoie une lumière infrarouge invisible et mesure le temps qu'elle met à revenir : il donne la distance de l'objet qui lui fait face, jusqu'à environ 4 m.

| Bloc (Capteurs › STeaMi)    | Ce qu'il donne                                 |
| --------------------------- | ---------------------------------------------- |
| **distance (mm / cm / m)**  | la distance, dans l'unité choisie              |
| **proximité (0 à 255)**     | une valeur qui grandit quand l'objet approche  |
| **objet à moins de … mm ?** | vrai quand un objet est plus près que le seuil |

## Mesurer la distance

![Programme en blocs : répéter indéfiniment effacer l'écran, dessiner le titre Distance, dessiner la valeur distance en mm, actualiser l'écran, écrire la distance dans la console, attendre 200 millisecondes](/img/software/blocs/distance-mesure.png)

Avec un objet à 16 cm du capteur :

![Photo de l'écran rond d'une V1c : Distance en titre, 160 mm au centre](/img/software/blocs/distance-mesure-v1c.png)

La console écrit une mesure tous les cinquièmes de seconde, à quelques millimètres près :

```text
159
160
161
```

Quand aucun objet n'est à portée, la mesure n'est pas valable : le bloc **distance** renvoie alors -1.

```python run
import machine
from steami import Screen
from steami import Distance
import utime

steami_screen = Screen()
steami_screen.begin()
steami_distance = Distance()

while True:
  steami_screen.clear()
  steami_screen.title(str('Distance'))
  steami_screen.value(steami_distance.read(), unit='mm')
  steami_screen.show()
  print(str(steami_distance.read()))
  utime.sleep_ms(200)
```

## Mesurer la proximité

Ce programme allume la LED rouge quand un objet passe à moins de 10 cm :

![Programme en blocs : répéter indéfiniment, si objet à moins de 100 mm, allumer la LED rouge, sinon éteindre la LED rouge, attendre 100 millisecondes](/img/software/blocs/distance-proximite.png)

```python run
import machine
from steami import Proximity
from steami import Led
import utime

steami_proximity = Proximity()
steami_led = Led()

while True:
  if steami_proximity.is_near(100):
    steami_led.on(Led.RED)
  else:
    steami_led.off(Led.RED)
  utime.sleep_ms(100)
```

## Avec le pilote VL53L1X

Les blocs passent par la couche `steami`, qui choisit le composant de la carte. Le pilote VL53L1X donne accès à ce qu'elle ne propose pas, comme le statut de chaque mesure, le compteur de passages. Il n'a pas de bloc : il se programme en MicroPython, voir [Avec le pilote VL53L1X](../../micropython/capteurs/distance#avec-le-pilote-vl53l1x).

## Voir aussi

- La même page [en MicroPython](../../micropython/capteurs/distance) et [en Arduino](../../arduino/capteurs/distance).
- [Distance en MicroPython](../../micropython/capteurs/distance) : la portée, les mesures non valables et le pilote VL53L1X.
