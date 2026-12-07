---
title: Des blocs au code
sidebar_position: 13
description: Lire le MicroPython produit par les blocs de vittascience.steami.cc et passer à la programmation en texte.
---

# Des blocs au code

Chaque programme en blocs est un programme MicroPython. Le lire aide à passer des blocs au texte, et à retrouver ses programmes dans les pages [MicroPython](../micropython/) du wiki.

## Lire le code produit

Le mode mixte (voir [Utiliser Vittascience](./outils/#les-modes-blocs-mixte-et-code)) montre le code à côté des blocs. Le code produit par le [premier programme](./premier-essai) a trois parties :

```python run
import machine
from steami import Screen
from steami import Temperature
import utime

steami_screen = Screen()
steami_screen.begin()
steami_temperature = Temperature()

while True:
  steami_screen.clear()
  steami_screen.title(str('Bonjour'))
  steami_screen.value(round(steami_temperature.read(), 1), unit='°C')
  steami_screen.show()
  print(str(steami_temperature.read()))
  utime.sleep(1)
```

1. **Les imports** : `from steami import Screen` charge la partie de la bibliothèque `steami` dont les blocs ont besoin.
2. **La préparation** : `steami_screen = Screen()` crée l'objet qui dessine, puis `begin()` allume l'écran. Le site ajoute ces lignes une seule fois, même si plusieurs blocs utilisent l'écran.
3. **Le programme** : les blocs de **Au démarrage** s'exécutent une fois, puis ceux de **Répéter indéfiniment** dans une boucle `while True:`.

Chaque bloc devient un appel de méthode : **dessiner le titre** devient `steami_screen.title(...)`, **température (°C)** devient `steami_temperature.read()`. Les pages MicroPython décrivent ces méthodes : [`Screen`](../micropython/ecran), [`Temperature`](../micropython/capteurs/environnement).

## Du code aux blocs

En mode code, le texte se modifie à la main. Le site traduit alors le code en blocs : il y parvient pour le code qu'il sait produire, mais pas pour tout le Python. Une ligne sans bloc équivalent devient un bloc **Code non traduit**, qui garde la ligne telle quelle.

Le bouton **Tester sur Vittascience** des pages MicroPython du wiki ouvre leur programme sur ce site, traduit de la même façon : voir [Tester sur Vittascience](../micropython/outils/vittascience#tester-sur-vittascience).

## Aller plus loin en MicroPython

Ce que les blocs ne font pas se programme en MicroPython, dans le mode code du site ou avec [mpremote](../micropython/outils/mpremote) : les bus I2C et SPI, les timers et les interruptions, la mise en veille, plusieurs tâches à la fois. Voir [Mémoire, timers et veille](../micropython/avance).

## Voir aussi

- La même page [en MicroPython](../micropython/avance) et [en Arduino](../arduino/avance).
- [MicroPython](../micropython/) : la bibliothèque `steami` et ses pilotes.
