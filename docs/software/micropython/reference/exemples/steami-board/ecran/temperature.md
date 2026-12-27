---
title: "Exemple comfort_bar_demo.py : température à l'écran"
sidebar_position: 3
sidebar_label: "Température à l'écran"
description: "Exemple comfort_bar_demo.py de la bibliothèque steami_screen de MicroPython : afficher la température de la carte en grands chiffres, avec une barre qui se remplit jusqu'à 40 °C."
---

<!-- cspell:ignore ddap celsius minmax pullup -->

# Exemple comfort_bar_demo.py : température à l'écran

Exemple `comfort_bar_demo.py` de la bibliothèque `steami_screen` ([micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami_screen/examples)).

**Objectif** : afficher la température de la carte en grands chiffres, avec une barre qui montre où elle se situe entre 0 et 40 °C.

## Ce qu'on observe

`Temp` s'écrit en gris en haut, puis la température en grands chiffres blancs au centre, par exemple `23.4`, sous le petit mot `TEMP` en gris et au-dessus de `C` en gris clair. En dessous, une barre horizontale se remplit de vert depuis la gauche, en proportion de la température : vide à 0 °C, pleine à 40 °C et au-delà. L'image est refaite environ toutes les 100 ms, plus le temps de la dessiner et de l'envoyer. Sur une V1a ou une V1b, la même disposition s'affiche en niveaux de gris sur l'écran de 128 pixels.

![Écran rond d'une V1c pendant l'exemple comfort_bar_demo.py : Temp en haut, TEMP puis 23.4 en grands chiffres blancs, C en dessous et une barre verte remplie un peu au-delà de la moitié](/img/software/micropython/exemples/temperature.webp)

La console ne reçoit que les lignes de la bibliothèque. Si aucun capteur de température ne répond, elle reçoit un message de `Temperature` : `E11` quand la release vient de la zone de configuration (le cas habituel), `E10` sinon. L'écran affiche alors `--` à la place de la valeur, sans barre.

## Le programme

```python file=.external/micropython-steami-lib/lib/steami_screen/examples/comfort_bar_demo.py

```

## Comment ça marche

`Temperature` utilise le BME280 sur une V1c, le WSEN-HIDS, puis le WSEN-PADS si le premier ne répond pas, sur une V1a ou une V1b (voir [Pression, humidité et température](../../../../explorer/environnement/index.md)). `read()` renvoie des degrés Celsius, ou `nan` quand la mesure manque : `math.isnan()` le reconnaît, et le programme écrit alors `--` sans tracer la barre. Les widgets sont décrits dans [Titre, valeur et barre](../../../../explorer/ecran/widgets/titre-valeur-barre.md) ; voici ce que cet exemple y règle.

- `title("Temp")` écrit une ligne centrée en haut de l'écran, en gris (`GRAY`) par défaut.
- `value(temp, unit="C", label="TEMP")` écrit la valeur au centre, en blanc, son unité centrée en dessous, en gris clair, et l'étiquette au-dessus, en petites lettres grises. `value()` écrit le nombre tel que `str()` le donne : `round(celsius, 1)` le limite donc à un chiffre après le point.
- `bar(temp, max_val=40, color=GREEN)` trace une barre horizontale centrée, sous le centre de l'écran : 88 × 8 pixels sur l'écran de 128, 165 × 15 sur celui de 240. Son fond est gris très foncé ; la partie remplie, en vert, part de la gauche et couvre la fraction `temp / 40` de la largeur. Une valeur négative laisse la barre vide.

## En Arduino

Le même exemple s'appelle [ScreenTemperature](../../../../../arduino/reference/exemples/steami-board/ecran/temperature.md) dans la bibliothèque Arduino. Il affiche aussi la température au centre, avec `°C` et le nom du capteur en bas, mais sans étiquette ni barre.
