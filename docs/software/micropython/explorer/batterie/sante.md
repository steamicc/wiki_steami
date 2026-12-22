---
title: Capacité, santé et temps restant
sidebar_position: 2
description: "La capacité restante, l'usure et l'autonomie estimées par la jauge."
---

<!-- cspell:ignore activites projets -->

# Capacité, santé et temps restant

La jauge estime ce qui reste dans la batterie, son usure et le temps restant. Ce programme écrit ces valeurs dans la console chaque seconde.

```python file=.external/micropython-steami-lib/lib/steami/examples/battery.py

```

L'exemple affiche, sur deux lignes en anglais, la charge, la capacité, la tension et le courant (avec « (charging) » pendant la charge), puis la santé, la température et le temps restant (« not discharging » quand la batterie ne se décharge pas). Au démarrage, il écrit « Battery gauge: » suivi du nom de la puce, ou « No battery gauge: » suivi de la cause quand la jauge ne répond pas ; dans ce cas, rien d'autre n'est affiché.

Ces valeurs viennent de `Battery` :

- `capacity()` donne la capacité restante, en mAh, et `full_capacity()` la capacité de la batterie pleine, telle que la jauge l'a apprise ;
- `health()` donne l'état de santé, en % : la capacité de la batterie comparée à celle d'une batterie neuve ;
- `temperature()` donne la température de la batterie, en °C, mesurée par la jauge ;
- `minutes_left()` estime le nombre de minutes avant que la batterie soit vide, au courant moyen du moment : `capacity()` divisée par le courant, fois 60. Il vaut `-1` quand la batterie ne se décharge pas : en charge, pleine sur l'USB, ou sans jauge.

Sans jauge, `capacity()`, `full_capacity()` et `health()` renvoient `0`, et `temperature()` renvoie `nan`. L'exemple [`battery.py`](/docs/software/micropython/reference/exemples/steami-board/batterie-son/batterie) a aussi sa page parmi les exemples de la bibliothèque.
