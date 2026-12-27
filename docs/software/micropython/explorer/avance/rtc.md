---
title: Horloge temps réel (RTC)
sidebar_position: 5
description: "Lire et régler la date et l'heure de la carte."
---

# Horloge temps réel (RTC)

![Un personnage règle les aiguilles d'une grande horloge ; un autre tient un chronomètre près d'un calendrier](/img/software/explorer/rtc-banniere.webp)

L'horloge temps réel du microcontrôleur est cadencée par le quartz de 32 kHz de la carte. `machine.RTC().datetime()` donne la date et l'heure sous la forme `(année, mois, jour, jour de la semaine, heures, minutes, secondes, microsecondes)`, avec le jour de la semaine de 1 (lundi) à 7 (dimanche).

```python run
from machine import RTC

rtc = RTC()
annee, mois, jour, jour_semaine, h, m, s, us = rtc.datetime()
print("{:04d}-{:02d}-{:02d} {:02d}:{:02d}:{:02d}".format(annee, mois, jour, h, m, s))
```

## Essayer

[![Jamais réglée, l'horloge part du 1er janvier 2015 à 0 h ; réglée à 14 h 30, elle montre 14 h 32 deux minutes plus tard, même après un appui sur Reset](/img/diagrams/avance-rtc.svg)](pathname:///img/diagrams/avance-rtc.svg)

1. Lancer le programme : la console écrit la date et l'heure de la carte. Une date de janvier 2015 signifie que l'horloge n'a pas été réglée.
2. Ajouter, juste après `rtc = RTC()`, une ligne qui règle l'horloge, avec la date et l'heure du moment, par exemple `rtc.datetime((2026, 11, 28, 6, 14, 30, 0, 0))`. Relancer : la console écrit cette date.
3. Retirer cette ligne, attendre une ou deux minutes, appuyer sur Reset, puis relancer : l'horloge a continué d'avancer.

## Comment ça marche

Tant qu'elle n'a pas été réglée, l'horloge part du 1er janvier 2015 à 0 h, la valeur posée par le firmware ([rtc.c](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/ports/stm32/rtc.c)). Une fois lancée, elle continue à travers un appui sur Reset et une veille profonde : le firmware ne la remet à zéro que si elle ne tourne pas. Pour la régler :

- depuis l'ordinateur : `mpremote rtc --set` copie l'heure de l'ordinateur sur la carte ;
- dans un programme : `rtc.datetime((2026, 11, 28, 6, 14, 30, 0, 0))` (samedi 28 novembre 2026, 14 h 30).

## La montre à aiguilles

L'exemple `watch` de `steami_screen` dessine une montre à aiguilles avec cette horloge, sur l'écran de chaque release (voir [Exemples STEAMI_SCREEN](../../reference/exemples/steami-board/ecran/montre.md)) :

```python file=.external/micropython-steami-lib/lib/steami_screen/examples/watch.py

```

### Essayer la montre

1. Lancer le programme : la montre s'affiche, et l'aiguille des secondes avance.
2. Comparer avec une vraie montre. Si l'heure ne correspond pas, régler l'horloge comme ci-dessus.
3. Le programme tourne sans fin : l'arrêter avec Ctrl-C, ou **Arrêter** sur le wiki.
