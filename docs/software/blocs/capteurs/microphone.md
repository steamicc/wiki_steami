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

### Ce que vaut l'estimation

Le niveau est une estimation, pas la mesure d'un sonomètre. Il va d'environ 30 dB SPL, le bruit propre du microphone, à 100 dB SPL, où le signal sature. La sensibilité varie d'un microphone à l'autre, et le niveau n'est pas pondéré comme les dB(A) d'un sonomètre : un son grave lit plus fort. Il sert à comparer deux sons ou à réagir quand le bruit monte. Le détail est dans [Ce que vaut l'estimation](../../micropython/capteurs/microphone#ce-que-vaut-lestimation).

### La fenêtre

Le niveau est calculé sur une courte durée de son, la fenêtre. Les blocs gardent la fenêtre par défaut. La raccourcir, pour attraper un claquement de mains, se fait en MicroPython : voir [La fenêtre](../../micropython/capteurs/microphone#la-fenêtre).

### Le volume

Le volume, un gain numérique, n'a pas de bloc : les blocs gardent le volume par défaut. Le baisser repousse la saturation dans un lieu très bruyant : voir [Le volume](../../micropython/capteurs/microphone#le-volume).

### Le décalage et la calibration

Une calibration enregistrée dans la carte, d'après un sonomètre, corrige le niveau sans rien faire : les blocs l'appliquent comme les programmes MicroPython. Voir [Le décalage et la calibration](../../micropython/capteurs/microphone#le-décalage-et-la-calibration).

## Afficher le niveau sur l'écran

Le programme ci-dessus affiche déjà le niveau. Pour une jauge, remplacer **dessiner la valeur** par **dessiner une jauge … de 30 à 100**, la plage de lecture : voir [Jauge](../ecran#jauge).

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

## Les échantillons

Les échantillons du son, une suite de nombres qui suit la pression de l'air, ne se lisent pas avec les blocs : voir [Les échantillons](../../micropython/capteurs/microphone#les-échantillons) en MicroPython.

## La mémoire et l'arrêt

Le microphone prend environ 6 900 octets de mémoire vive, et l'image de l'écran demande un grand bloc d'un seul tenant. Dans un programme qui utilise les deux, l'écran doit être créé avant le microphone. C'est le cas dans le code produit par le programme ci-dessus : `Screen()` et `begin()` viennent avant `Microphone()`. Voir [La mémoire et l'arrêt](../../micropython/capteurs/microphone#la-mémoire-et-larrêt).

## Avec le pilote IMP34DT05

Les blocs passent par la couche `steami`, qui choisit le composant de la carte. Le pilote IMP34DT05 donne accès à ce qu'elle ne propose pas, comme les échantillons bruts et la détection de claquements. Il n'a pas de bloc : il se programme en MicroPython, voir [Avec le pilote IMP34DT05](../../micropython/capteurs/microphone#avec-le-pilote-imp34dt05).

## Voir aussi

- La même page [en MicroPython](../../micropython/capteurs/microphone) et [en Arduino](../../arduino/capteurs/microphone).
- [Microphone en MicroPython](../../micropython/capteurs/microphone) : ce que vaut l'estimation, la fenêtre de mesure et le pilote IMP34DT05.
