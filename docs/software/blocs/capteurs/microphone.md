---
title: Microphone
sidebar_position: 7
description: Mesurer le niveau sonore et la fréquence dominante avec le microphone de la carte STeaMi, en blocs.
---

# Microphone

| Bloc (Capteurs › STeaMi)            | Ce qu'il donne                               |
| ----------------------------------- | -------------------------------------------- |
| **niveau sonore (dB SPL)**          | une estimation du niveau sonore, en décibels |
| **son fort ?**                      | vrai quand le niveau dépasse un seuil        |
| **fréquence sonore dominante (Hz)** | la fréquence la plus présente dans le son    |

## Le niveau sonore

![Programme en blocs : répéter indéfiniment effacer l'écran, dessiner le titre Son, dessiner la valeur arrondie du niveau sonore avec 0 décimale en dB, actualiser l'écran, écrire le niveau sonore dans la console, attendre 500 millisecondes](/img/software/blocs/microphone-niveau.png)

Dans une pièce calme, avec un ordinateur qui tourne à côté :

![Photo de l'écran rond d'une V1c : Son en titre, 63 dB au centre](/img/software/blocs/microphone-niveau-v1c.png)

Le niveau est une estimation : le microphone de la carte n'est pas un sonomètre étalonné. Il sert à comparer deux sons ou à réagir quand le bruit monte.

```python run
import machine
from steami import Screen
from steami import Microphone
import utime

steami_screen = Screen()
steami_screen.begin()
steami_microphone = Microphone()

while True:
  steami_screen.clear()
  steami_screen.title(str('Son'))
  steami_screen.value(round(steami_microphone.read()), unit='dB')
  steami_screen.show()
  print(str(steami_microphone.read()))
  utime.sleep_ms(500)
```

## La fréquence dominante

![Programme en blocs : répéter indéfiniment, écrire la fréquence sonore dominante dans la console, attendre 1 seconde](/img/software/blocs/microphone-frequence.png)

Avec un son pur de 1000 Hz joué par le haut-parleur d'un ordinateur posé à côté, la console écrit :

```text
999.998
1000.07216
1000.2369
```

Dans le silence, la valeur change au hasard et ne veut rien dire.

```python run
import machine
from steami import Microphone
import utime

steami_microphone = Microphone()

while True:
  print(str(steami_microphone.frequency()))
  utime.sleep(1)
```

## Voir aussi

- La même page [en MicroPython](../../micropython/capteurs/microphone) et [en Arduino](../../arduino/capteurs/microphone).
- [Microphone en MicroPython](../../micropython/capteurs/microphone) : ce que vaut l'estimation, la fenêtre de mesure et le pilote IMP34DT05.
