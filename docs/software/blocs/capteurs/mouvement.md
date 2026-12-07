---
title: Mouvement
sidebar_position: 1
description: Lire l'accélération, la vitesse de rotation, l'orientation et la chute de la carte STeaMi avec les blocs.
---

# Mouvement : accéléromètre et gyroscope

| Bloc (Capteurs › STeaMi)                   | Ce qu'il donne                                                                                                         |
| ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| **accélération x / y / z / intensité (g)** | l'accélération sur un axe, ou sa norme, en g (1 g : la pesanteur)                                                      |
| **vitesse angulaire x / y / z (°/s)**      | la vitesse de rotation autour d'un axe                                                                                 |
| **orientation de la carte**                | un texte : `SCREEN_UP` (à plat, écran vers le haut), `SCREEN_DOWN`, `TOP_EDGE_DOWN` (dressée sur un bord)… ou `MOVING` |
| **carte secouée ?**                        | vrai quand l'accélération dépasse 2 g                                                                                  |
| **carte en chute libre ?**                 | vrai pendant une chute                                                                                                 |

## Lire l’accélération et la vitesse de rotation

Ce programme affiche l'accélération sur l'axe z, arrondie à deux décimales, et l'orientation :

![Programme en blocs : répéter indéfiniment effacer l'écran, dessiner le titre Accélération, dessiner la valeur arrondie de l'accélération z avec 2 décimales en g, dessiner le sous-titre orientation de la carte, actualiser l'écran, écrire l'orientation dans la console, attendre 500 millisecondes](/img/software/blocs/mouvement-acceleration.png)

Carte posée à plat, écran vers le haut :

![Photo de l'écran rond d'une V1c : Accélération en titre, -1.03 g au centre, SCREEN_UP en bas](/img/software/blocs/mouvement-acceleration-v1c.png)

Le MicroPython produit :

```python run
import machine
from steami import Screen
from steami import Accelerometer
import utime

steami_screen = Screen()
steami_screen.begin()
steami_accelerometer = Accelerometer()

while True:
  steami_screen.clear()
  steami_screen.title(str('Accélération'))
  steami_screen.value(round(steami_accelerometer.z(), 2), unit='g')
  steami_screen.subtitle(*str(steami_accelerometer.orientation()).split("\n"))
  steami_screen.show()
  print(str(steami_accelerometer.orientation()))
  utime.sleep_ms(500)
```

## Orientation et chute

Ce programme joue un son aigu quand la carte tombe. Une chute de quelques centimètres sur un coussin suffit. Pendant la chute, la carte ne mesure presque plus la pesanteur : le bloc **carte en chute libre ?** devient vrai quand l'intensité passe sous 0,3 g.

![Programme en blocs : répéter indéfiniment, si carte en chute libre, jouer un son de 880 Hz pendant 300 ms](/img/software/blocs/mouvement-chute.png)

```python run
import machine
from steami import Accelerometer
from steami import tone

steami_accelerometer = Accelerometer()

while True:
  if steami_accelerometer.is_falling():
    tone(int(880), int(300))
```

## Avec le pilote ISM330DL

Les blocs passent par la couche `steami`, qui choisit le composant de la carte. Le pilote ISM330DL donne accès à ce qu'elle ne propose pas, comme les plages de mesure, les jeux qui se pilotent en penchant la carte. Il n'a pas de bloc : il se programme en MicroPython, voir [Avec le pilote ISM330DL](../../micropython/capteurs/mouvement#avec-le-pilote-ism330dl).

## Voir aussi

- La même page [en MicroPython](../../micropython/capteurs/mouvement) et [en Arduino](../../arduino/capteurs/mouvement).
- [Mouvement en MicroPython](../../micropython/capteurs/mouvement) : les axes de la carte et le pilote ISM330DL.
