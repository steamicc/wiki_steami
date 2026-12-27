---
title: Capacité, santé et temps restant
sidebar_position: 2
description: "La capacité restante, l'usure et l'autonomie estimées par la jauge."
---

<!-- cspell:ignore activites projets -->

# Capacité, santé et temps restant

![Un médecin écoute une batterie au stéthoscope ; un autre personnage regarde un sablier](/img/software/explorer/batterie-sante-banniere.webp)

La jauge estime ce qui reste dans la batterie, son usure et le temps restant. Ce programme écrit ces valeurs dans la console chaque seconde.

```python file=.external/micropython-steami-lib/lib/steami/examples/battery.py

```

## Essayer

[![Batterie neuve : 650 mAh. Pleine aujourd'hui : 624 mAh, soit 96 % de santé. Il reste 512 mAh, soit 82 % de charge, et 10 heures 40 à 48 mA](/img/diagrams/batterie-sante.svg)](pathname:///img/diagrams/batterie-sante.svg)

1. Batterie et câble USB branchés, lancer le programme : `Battery gauge: BQ27441` s'écrit, puis deux lignes par seconde.
2. Lire la première ligne, par exemple `82 %, 512/624 mAh, 3.99 V, 120 mA (charging)` : la charge, la capacité restante sur la capacité pleine, la tension et le courant.
3. Lire la seconde, par exemple `health 96 %, 24.5 C, not discharging` : la santé, la température et le temps restant. Diviser la capacité restante par la capacité pleine : le résultat est proche de la charge affichée.
4. Pour voir le temps restant, lancer le programme dans le [simulateur de STeaMi Python](/docs/software/micropython/outils/steami-python/simulateur/capteurs-boutons#tous-les-curseurs-et-les-gestes) : la carte y démarre sur sa batterie, et la seconde ligne se termine par une durée, avec `min left`. Cliquer sur **Brancher l'USB** : `not discharging` revient.

## Comment ça marche

L'exemple affiche, sur deux lignes en anglais, la charge, la capacité, la tension et le courant (avec « (charging) » pendant la charge), puis la santé, la température et le temps restant (« not discharging » quand la batterie ne se décharge pas). Au démarrage, il écrit « Battery gauge: » suivi du nom de la puce, ou « No battery gauge: » suivi de la cause quand la jauge ne répond pas ; dans ce cas, rien d'autre n'est affiché.

Ces valeurs viennent de `Battery` :

- `capacity()` donne la capacité restante, en mAh, et `full_capacity()` la capacité de la batterie pleine, telle que la jauge l'a apprise ;
- `health()` donne l'état de santé, en % : la capacité de la batterie comparée à celle d'une batterie neuve ;
- `temperature()` donne la température de la batterie, en °C, mesurée par la jauge ;
- `minutes_left()` estime le nombre de minutes avant que la batterie soit vide, au courant moyen du moment : `capacity()` divisée par le courant, fois 60. Il vaut `-1` quand la batterie ne se décharge pas : en charge, pleine sur l'USB, ou sans jauge.

Sans jauge, `capacity()`, `full_capacity()` et `health()` renvoient `0`, et `temperature()` renvoie `nan`. L'exemple [`battery.py`](/docs/software/micropython/reference/exemples/steami-board/batterie-son/batterie) a aussi sa page parmi les exemples de la bibliothèque.
