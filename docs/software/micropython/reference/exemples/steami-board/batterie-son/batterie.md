---
title: 'Exemple battery.py : batterie'
sidebar_position: 1
sidebar_label: 'Batterie'
description: 'Exemple battery.py de la couche steami de MicroPython : lire la charge, la tension, le courant, la santé et le temps restant de la batterie.'
---

<!-- cspell:ignore celsius colour dbfs isnan pullup -->

# Exemple battery.py : batterie

Exemple `battery.py` de la couche `steami` ([micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami/examples)).

**Objectif** : écrire chaque seconde l'état de la batterie (charge, capacité, tension, courant, santé, température et temps restant) d'après la jauge de la carte.

**Matériel** : une batterie branchée sur la carte.

## Ce qu'on observe

La console écrit `Battery gauge: BQ27441`, puis chaque seconde deux lignes. La première donne la charge, la capacité restante sur la capacité de la batterie pleine, la tension et le courant ; la seconde, la santé de la batterie, sa température et le temps restant. Par exemple :

```text
87 %, 560/640 mAh, 3.95 V, 120 mA (charging)
  health 98 %, 24.5 C, not discharging
```

[![Câble USB branché : le courant est positif et la ligne finit par charging. Câble débranché : le courant est négatif et la seconde ligne donne le temps restant.](/img/diagrams/exemple-batterie.svg)](pathname:///img/diagrams/exemple-batterie.svg)

Le courant est positif pendant la charge, avec `(charging)` en fin de ligne. Pendant la décharge, la seconde ligne finit par le temps restant, par exemple `5 h 12 min left`.

Sans batterie, la console écrit `[STeaMi] Battery: the BQ27441 battery gauge (I2C 0x55) did not answer. Plug in a battery, then reset the board. (E10)`, puis `No battery gauge: no answer`, et plus rien ensuite. Brancher la batterie, puis relancer l'exemple.

## Le programme

```python file=.external/micropython-steami-lib/lib/steami/examples/battery.py

```

## Comment ça marche

`Battery` utilise la [jauge BQ27441](/docs/hardware/main-components/power/bq27441), présente sur les trois releases. La jauge est alimentée par la batterie : sans elle, elle ne répond pas. C'est pourquoi la boucle teste `is_available()` avant d'écrire : sans jauge, elle n'écrit rien.

La jauge mesure elle-même la tension et le courant de la batterie, et en déduit la charge restante. `percent()` lit cette charge estimée, en % ; `voltage()` la tension, en volts ; `current()` le courant moyen, en milliampères. `is_charging()` refait une lecture du courant et renvoie `True` quand il est positif.

`capacity()` donne la capacité restante, en mAh, et `full_capacity()` celle de la batterie pleine, telle que la jauge l'a apprise. `health()` compare la capacité de la batterie à celle d'une batterie neuve, en %, et `temperature()` donne la température mesurée par la jauge, en degrés Celsius. `minutes_left()` estime les minutes avant que la batterie soit vide, au courant moyen du moment, et renvoie `-1` quand elle ne se décharge pas : l'exemple écrit alors `not discharging`, sinon les heures et les minutes, `minutes // 60` et `minutes % 60`.

Le détail de la classe est dans [Batterie](../../../../explorer/batterie/index.md).

## En Arduino

Le même exemple s'appelle [Battery](../../../../../arduino/reference/exemples/steami-board/batterie-son/batterie.md) dans la bibliothèque Arduino : `SteamiBattery` à la place de `Battery`. L'exemple Arduino donne les mêmes informations, mais sur une seule ligne par seconde, et le message `E10` cite `SteamiBattery`.
