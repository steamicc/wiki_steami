---
title: Boussole
sidebar_position: 2
description: Lire le cap et la direction de la boussole de la carte STeaMi, et l'étalonner, avec les blocs.
---

# Boussole : magnétomètre

| Bloc (Capteurs › STeaMi)                        | Ce qu'il donne                                               |
| ----------------------------------------------- | ------------------------------------------------------------ |
| **cap de la boussole (°)**                      | de 0 à 360°, 0° quand le haut de l'écran pointe vers le nord |
| **direction de la boussole**                    | un texte : `N`, `NE`, `E`, `SE`, `S`, `SW`, `W` ou `NW`      |
| **champ magnétique x / y / z / intensité (µT)** | le champ mesuré par le magnétomètre                          |
| **étalonner la boussole**                       | l'étalonnage décrit plus bas                                 |

## Carte tenue à plat

Le cap n'est juste qu'avec la carte tenue à plat. Ce programme dessine une rose des vents qui suit le cap, et écrit la direction dans la console :

![Programme en blocs : répéter indéfiniment effacer l'écran, dessiner une boussole au cap de la boussole, actualiser l'écran, écrire la direction de la boussole dans la console, attendre 200 millisecondes](/img/software/blocs/boussole-cap.png)

![Photo de l'écran rond d'une V1c : une rose des vents avec N à gauche, E en haut, S à droite et W en bas, l'aiguille vers N](/img/software/blocs/boussole-cap-v1c.png)

La rose tourne pour que `N` et l'aiguille montrent le nord. Sur la photo, le haut de l'écran pointe vers l'est, et la console écrit `E`.

```python run
import machine
from steami import Screen
from steami import Compass
import utime

steami_screen = Screen()
steami_screen.begin()
steami_compass = Compass()

while True:
  steami_screen.clear()
  steami_screen.compass(steami_compass.heading())
  steami_screen.show()
  print(str(steami_compass.direction()))
  utime.sleep_ms(200)
```

### Calibration

Un aimant, un câble ou une pièce métallique proche fausse le cap. L'étalonnage corrige l'effet de ce qui est fixé à la carte. Le bloc **étalonner la boussole jusqu'au redémarrage** le lance : pendant 12 secondes, tourner la carte lentement dans toutes les directions. La correction reste valable jusqu'au prochain redémarrage.

### Enregistrer la calibration

Avec le choix **enregistrer sur la carte**, la correction est écrite dans la zone de configuration de la carte et appliquée à chaque démarrage, sans refaire l'étalonnage. Le bloc **étalonner la boussole pendant 12 s … et vérifier le résultat** renvoie vrai si l'étalonnage a réussi.

### Nord géographique

Le cap est compté depuis le nord magnétique. Le nord géographique s'en écarte de la déclinaison magnétique du lieu, quelques degrés au plus en France métropolitaine. Aucun bloc ne la règle : pour viser le nord géographique, ajouter la déclinaison au cap avec un bloc de calcul, ou voir [Nord géographique](../../micropython/capteurs/boussole#nord-géographique) en MicroPython.

## Carte tenue inclinée

Le bloc **cap de la boussole** suppose la carte tenue à plat. Penchée, elle donne un cap faux : en France, une inclinaison de 20° suffit à le fausser d'une trentaine de degrés. MicroPython a un cap corrigé de l'inclinaison avec l'accéléromètre, sans bloc équivalent : voir [Carte tenue inclinée](../../micropython/capteurs/boussole#carte-tenue-inclinée).

## Le champ magnétique

Le bloc **champ magnétique** donne la mesure en microteslas. Le champ terrestre vaut de 25 à 65 µT, mais la carte elle-même ajoute le sien, souvent plus fort : c'est ce que corrige l'étalonnage. Approcher un aimant de la carte fait monter l'intensité.

## Avec le pilote LIS2MDL

Les blocs passent par la couche `steami`, qui choisit le composant de la carte. Le pilote LIS2MDL donne accès à ce qu'elle ne propose pas, comme la calibration en deux dimensions et le champ brut. Il n'a pas de bloc : il se programme en MicroPython, voir [Avec le pilote LIS2MDL](../../micropython/capteurs/boussole#avec-le-pilote-lis2mdl).

## Voir aussi

- La même page [en MicroPython](../../micropython/capteurs/boussole) et [en Arduino](../../arduino/capteurs/boussole).
- [Boussole en MicroPython](../../micropython/capteurs/boussole) : la carte tenue inclinée, le nord géographique et le pilote LIS2MDL.
