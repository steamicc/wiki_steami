---
title: Batterie
sidebar_position: 6
description: Lire la charge, la tension et l'état de la batterie de la carte STeaMi avec les blocs.
---

# Batterie

La jauge de batterie de la carte mesure la batterie branchée sur la carte. Sans batterie, quand la carte vit sur l'USB seul, la jauge ne répond pas et ses blocs renvoient 0. Le bloc **batterie** a un menu qui choisit la mesure.

| Choix du bloc **batterie**                              | Ce qu'il donne                                                                                      |
| ------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| charge (%)                                              | de 0 à 100 %                                                                                        |
| tension (V)                                             | autour de 4,2 V batterie pleine                                                                     |
| courant (mA)                                            | positif en charge, négatif en décharge                                                              |
| capacité restante (mAh), capacité à pleine charge (mAh) | l'énergie disponible                                                                                |
| état de santé (%)                                       | la capacité de la batterie comparée à celle d'une batterie neuve                                    |
| température (°C)                                        | la température de la batterie                                                                       |
| autonomie restante (min)                                | le temps avant la décharge complète, au courant du moment ; -1 quand la batterie ne se décharge pas |

Le bloc **batterie en charge ?** vaut vrai quand le courant est positif, pendant la charge par le câble USB.

## Lire la charge, la tension et le courant

![Programme en blocs : répéter indéfiniment effacer l'écran, dessiner le titre Batterie, dessiner une jauge de la charge en % de 0 à 100, actualiser l'écran, écrire la tension dans la console, écrire batterie en charge dans la console, attendre 2 secondes](/img/software/blocs/batterie-charge.png)

Batterie pleine et câble USB branché :

![Photo de l'écran rond d'une V1c : Batterie en titre, une jauge circulaire remplie de 0 à 100](/img/software/blocs/batterie-charge-v1c.png)

La console écrit la tension en volts, puis `False` : la batterie pleine ne charge plus.

```text
4.162
False
```

```python run
import machine
from steami import Screen
from steami import Battery
import utime

steami_screen = Screen()
steami_screen.begin()
steami_battery = Battery()

while True:
  steami_screen.clear()
  steami_screen.title(str('Batterie'))
  steami_screen.gauge(steami_battery.percent(), 0, 100)
  steami_screen.show()
  print(str(steami_battery.voltage()))
  print(str(steami_battery.is_charging()))
  utime.sleep(2)
```

## Capacité, santé et temps restant

Les autres choix du bloc **batterie** se lisent de la même façon. L'autonomie restante n'a de sens que câble USB débranché, quand la carte vit sur sa batterie : branchée et pleine, elle vaut -1.

## Avec le pilote BQ27441

Les blocs passent par la couche `steami`, qui choisit le composant de la carte. Le pilote BQ27441 donne accès à ce qu'elle ne propose pas, comme le suivi détaillé de la charge et de la décharge. Il n'a pas de bloc : il se programme en MicroPython, voir [Avec le pilote BQ27441](../../micropython/capteurs/batterie#avec-le-pilote-bq27441).

## Voir aussi

- La même page [en MicroPython](../../micropython/capteurs/batterie) et [en Arduino](../../arduino/capteurs/batterie).
- [Batterie en MicroPython](../../micropython/capteurs/batterie) : le pilote BQ27441.
