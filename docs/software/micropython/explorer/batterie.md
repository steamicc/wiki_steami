---
title: Batterie
sidebar_position: 8
---

import TOCInline from '@theme/TOCInline';

# Batterie

<TOCInline toc={toc} />

## Lire la charge, la tension et le courant

```python file=.external/micropython-steami-sample/examples/batterie/niveau/main.py

```

**Dossier** : <LienSample id="batterie/niveau" />.

`percent()` donne la charge en %, `voltage()` la tension en volts et `current()` le courant moyen en mA, positif pendant la charge et négatif pendant la décharge. `is_charging()` vaut `True` quand le courant est positif.

La jauge BQ27441 est alimentée par la batterie : sans batterie (carte alimentée par l'USB seul), elle ne répond pas, `begin()` renvoie `False` et le message `E10` demande de brancher une batterie. Les lectures renvoient alors `0`, `nan`, `0` et `False`. Brancher la batterie, puis relancer le programme.

## Capacité, santé et temps restant

```python file=.external/micropython-steami-lib/lib/steami/examples/battery.py

```

L'exemple affiche chaque seconde, sur deux lignes en anglais, la charge, la capacité, la tension et le courant (avec « (charging) » pendant la charge), puis la santé, la température et le temps restant (« not discharging » quand la batterie ne se décharge pas). Au démarrage, il écrit « Battery gauge: » suivi du nom de la puce, ou « No battery gauge: » suivi de la cause quand la jauge ne répond pas ; dans ce cas, rien d'autre n'est affiché. La jauge estime aussi ce qui reste dans la batterie et son usure :

- `capacity()` donne la capacité restante, en mAh, et `full_capacity()` la capacité de la batterie pleine, telle que la jauge l'a apprise ;
- `health()` donne l'état de santé, en % : la capacité de la batterie comparée à celle d'une batterie neuve ;
- `temperature()` donne la température de la batterie, en °C, mesurée par la jauge ;
- `minutes_left()` estime le nombre de minutes avant que la batterie soit vide, au courant moyen du moment : `capacity()` divisée par le courant, fois 60. Il vaut `-1` quand la batterie ne se décharge pas : en charge, pleine sur l'USB, ou sans jauge.

Sans jauge, `capacity()`, `full_capacity()` et `health()` renvoient `0`, et `temperature()` renvoie `nan`. L'exemple [`battery.py`](../reference/exemples/steami-board/batterie-son/batterie.md) est aussi décrit dans la section « Exemples à essayer ».

## Avec le pilote BQ27441

Le programme de cette section vient des exemples de la bibliothèque (voir [Aller plus loin : les pilotes](../reference/capteurs.md#aller-plus-loin--les-pilotes)).

```python file=.external/micropython-steami-lib/lib/bq27441/examples/fuel_gauge.py

```

Sans batterie, la jauge n'est pas sur le bus I²C : le constructeur lève une erreur `OSError` qui demande de brancher une batterie. Le constructeur indique à la jauge la capacité de la batterie, 650 mAh par défaut ; pour une autre batterie, la passer en paramètre : `BQ27441(i2c, capacity_mAh=1000)`. L'exemple [`tamagotchi.py`](../reference/exemples/bq27441.md#tamagotchi) fait vivre un petit personnage selon la charge de la batterie, sur l'écran, avec le D-PAD et le buzzer.

Trois autres programmes surveillent la batterie avec le pilote (ils sont dans le dépôt [micropython-steami-sample](https://github.com/steamicc/micropython-steami-sample)) :

- [`low_battery_alert.py`](../reference/exemples/bq27441.md#low_battery_alert) affiche la charge chaque seconde, fait clignoter la LED rouge à 20 % ou moins, et y ajoute deux bips du buzzer à 5 % ou moins. C'est l'équivalent du croquis Arduino [low_battery_alert](../../arduino/reference/exemples/bq27441.md#low_battery_alert) ;
- [`charging_monitor.py`](../reference/exemples/bq27441.md#charging_monitor) déduit l'état de la batterie du signe du courant moyen et l'affiche sur l'écran, avec `steami.Screen`, sur les trois releases : `En charge` en charge, `Sur batterie` en décharge, `Repos` entre −5 et +5 mA, `Plein` à 100 % sans courant. En dessous viennent la charge en %, une barre, le courant et une estimation du temps restant avant la charge complète ou avant la décharge. Brancher et débrancher le câble USB pour voir l'état changer : le courant moyen met quelques secondes à se stabiliser ;
- [`battery_logger.py`](../reference/exemples/bq27441.md#battery_logger) **modifie la carte** : il nomme `BATTERY.CSV` le [fichier du disque USB](./fichiers/disque-usb.md) et y ajoute une ligne par minute, après le contenu déjà présent, pour suivre la durée d'une charge. Chaque ligne donne les secondes depuis le démarrage, la tension en mV, la charge en %, le courant moyen en mA et la capacité restante en mAh. Lancer la carte sur batterie, câble USB débranché. Pour lire le fichier, débrancher aussi la batterie, qui garde le DAPLink alimenté, puis brancher le câble USB : sans batterie, la jauge ne répond pas et le programme s'arrête sans rien écrire. Avec `EFFACER_AU_DEMARRAGE = True`, il efface d'abord tout le fichier.

Exemples à essayer sur la carte : [Exemples BQ27441](../reference/exemples/bq27441.md).

## Voir aussi

- La même page [en Arduino](../../arduino/explorer/batterie.md) et [en blocs](../../blocs/explorer/batterie.md).
