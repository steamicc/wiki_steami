---
title: "Exemple battery_demo.py : batterie à l'écran"
sidebar_position: 5
sidebar_label: "Batterie à l'écran"
description: 'Exemple battery_demo.py de la bibliothèque steami_screen de MicroPython : afficher la charge de la batterie en pourcentage, avec une barre et la tension en millivolts.'
---

<!-- cspell:ignore ddap celsius minmax pullup -->

# Exemple battery_demo.py : batterie à l'écran

Exemple `battery_demo.py` de la bibliothèque `steami_screen` ([micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami_screen/examples)).

**Objectif** : afficher la charge de la batterie en pourcentage, avec une barre, la tension en millivolts et le nom de la jauge.

**Matériel** : une batterie branchée sur la carte.

## Ce qu'on observe

L'écran affiche `Battery` en haut, puis la charge de la batterie en grands chiffres, par exemple `100`, avec `%` en dessous, et une barre horizontale remplie de vert depuis la gauche, en proportion de la charge. En bas, deux lignes en gris foncé : la tension en millivolts, par exemple `4164 mV`, et `BQ27441`, le nom de la jauge. L'image est refaite chaque seconde. Sur une V1a ou une V1b, la même disposition s'affiche en niveaux de gris sur l'écran de 128 pixels, la partie remplie de la barre en gris clair.

![Écran rond d'une V1c pendant l'exemple battery_demo.py : Battery en haut, 76 en grands chiffres blancs, % en dessous, une barre verte aux trois quarts pleine, puis 3910 mV et BQ27441 en gris foncé](/img/software/micropython/exemples/batterie.webp)

La console ne reçoit que les lignes de la bibliothèque. Sans batterie, la jauge ne répond pas : la console écrit `[STeaMi] Battery: the BQ27441 battery gauge (I2C 0x55) did not answer. Plug in a battery, then reset the board. (E10)`, et l'écran affiche `0`, une barre vide, dont seul le fond gris très foncé apparaît, et `--` à la place de la tension. Brancher la batterie, puis relancer l'exemple : une fonction qui a échoué n'est pas réessayée avant le redémarrage du programme.

## Le programme

```python file=.external/micropython-steami-lib/lib/steami_screen/examples/battery_demo.py

```

## Comment ça marche

`Battery` utilise la [jauge BQ27441](/docs/hardware/main-components/power/bq27441), présente sur les trois releases et alimentée par la batterie : sans batterie, elle ne répond pas (voir [Batterie](../../../../explorer/batterie/index.md)). `percent()` renvoie un nombre entier de 0 à 100, ou `0` sans jauge, d'où le `0` à l'écran, et non `--`. `voltage()` renvoie la tension en volts, ou `nan` sans jauge : le programme prépare lui-même le texte de la première ligne du bas, la tension arrondie en millivolts suivie de `mV`, ou `--`.

Les widgets sont décrits dans [Titre, valeur et barre](../../../../explorer/ecran/widgets/titre-valeur-barre.md) ; voici ce que cet exemple y règle.

- `value(percent, unit="%", y_offset=-12)` écrit la charge au centre, remontée de 12 pixels sur l'écran de 128 pixels et de 22 sur celui de 240 : `y_offset` se compte en pixels de l'écran de 128, comme les positions des widgets.
- `bar(percent, max_val=100, y_offset=-12, color=GREEN)` trace la barre de [`comfort_bar_demo.py`](./temperature.md), remontée du même décalage, pour que la valeur, la barre et les deux lignes du bas tiennent ensemble.
- `subtitle(text, "BQ27441")` écrit deux lignes centrées en bas. `BQ27441` est un texte fixe du programme : il reste affiché même sans jauge.

Le programme lit la charge une seule fois par tour : le nombre et la barre viennent de la même lecture.

## En Arduino

Le même exemple s'appelle [ScreenBattery](../../../../../arduino/reference/exemples/steami-board/ecran/batterie.md) dans la bibliothèque Arduino, avec le même écran. Il appelle `percent()` deux fois, une pour le nombre et une pour la barre.
