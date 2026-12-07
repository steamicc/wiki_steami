---
title: Lumière, couleur et gestes
sidebar_position: 5
description: Mesurer la lumière et la couleur, et détecter les gestes, avec les blocs de la carte STeaMi V1a et V1b.
---

# Lumière, couleur et gestes (V1a et V1b)

Le capteur de lumière, de couleur et de gestes n'existe que sur les V1a et V1b. Sur une V1c, ces blocs ne mesurent rien : la lumière et la couleur valent 0, et la console l'explique une fois. Voir [Reconnaître la carte](../carte).

| Bloc (Capteurs › STeaMi)                 | Ce qu'il donne                                   |
| ---------------------------------------- | ------------------------------------------------ |
| **lumière ambiante**                     | une valeur qui grandit avec la lumière           |
| **canal de couleur rouge / vert / bleu** | la part de chaque couleur dans la lumière reçue  |
| **geste détecté**                        | le dernier geste de la main au-dessus du capteur |

## Mesurer la lumière et la couleur

![Programme en blocs : répéter indéfiniment, écrire la lumière ambiante dans la console, écrire le canal de couleur rouge dans la console, attendre 1 seconde](/img/software/blocs/lumiere-mesures.png)

```python run
import machine
from steami import Light
from steami import Color
import utime

steami_light = Light()
steami_color = Color()

while True:
  print(str(steami_light.read()))
  print(str(steami_color.red()))
  utime.sleep(1)
```

## Détecter les gestes

![Programme en blocs : répéter indéfiniment effacer l'écran, dessiner en titre le geste détecté, actualiser l'écran](/img/software/blocs/lumiere-gestes.png)

```python run
import machine
from steami import Screen
from steami import Gesture

steami_screen = Screen()
steami_screen.begin()
steami_gesture = Gesture()

while True:
  steami_screen.clear()
  steami_screen.title(str(steami_gesture.read()))
  steami_screen.show()
```

## Avec le pilote APDS-9960

Les blocs passent par la couche `steami`, qui choisit le composant de la carte. Le pilote APDS-9960 donne accès à ce qu'elle ne propose pas, comme la proximité infrarouge et les réglages du capteur. Il n'a pas de bloc : il se programme en MicroPython, voir [Avec le pilote APDS-9960](../../micropython/capteurs/lumiere#avec-le-pilote-apds-9960).

## Voir aussi

- La même page [en MicroPython](../../micropython/capteurs/lumiere) et [en Arduino](../../arduino/capteurs/lumiere).
- [Lumière, couleur et gestes en MicroPython](../../micropython/capteurs/lumiere) : les valeurs des gestes et le pilote APDS-9960.
