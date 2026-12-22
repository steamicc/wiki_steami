---
title: "Exemple ScreenBattery : batterie à l'écran"
sidebar_position: 5
sidebar_label: "Batterie à l'écran"
description: 'Exemple ScreenBattery de la bibliothèque STeaMi : afficher la charge de la batterie, sa tension et une barre de remplissage.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemple ScreenBattery : batterie à l'écran

Exemple **ScreenBattery** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : afficher la charge de la batterie, sa tension et une barre de remplissage, avec `value()`, `bar()` et `subtitle()`.

## Ce qu'on observe

L'écran affiche `Battery` en haut, puis la charge de la batterie en grands chiffres, par exemple `100`, avec `%` en dessous, et une barre horizontale remplie de vert depuis la gauche, en proportion de la charge. En bas, deux lignes en gris foncé : la tension en millivolts, par exemple `4164 mV`, et `BQ27441`, le nom de la jauge. L'image est refaite chaque seconde. Sur une V1a ou une V1b, la même disposition s'affiche en niveaux de gris sur l'écran de 128 pixels, la partie remplie de la barre en gris clair.

Comme pour [ScreenTemperature](./temperature.md), la console ne reçoit que les lignes de la bibliothèque. Sans batterie, la jauge ne répond pas : la console écrit le message `E10` de `SteamiBattery` (voir [Battery](../batterie-son/batterie.md)), et l'écran affiche `0`, une barre vide, dont seul le fond gris très foncé apparaît, et `--` à la place de la tension. Brancher la batterie, puis appuyer sur le bouton Reset.

![Écran rond d'une V1c pendant l'exemple ScreenBattery : Battery en haut, 100 en grands chiffres blancs, % en dessous, une barre verte pleine sur toute sa largeur, puis 4170 mV et BQ27441 en gris foncé en bas](/img/software/arduino/steami-board-screen-battery.webp)

**Matériel** : une batterie branchée sur la carte.

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/ScreenBattery/ScreenBattery.ino

```

<EssayerExemple id="STEAMI_BOARD/ScreenBattery" />

## Comment ça marche

La barre et les fonctions de mise en page sont décrites dans [Titre, valeur et barre](../../../../explorer/ecran/widgets/titre-valeur-barre.md) et [Mettre en page avec SteamiScreen](../../../../explorer/ecran/widgets/index.md#mettre-en-page-avec-steamiscreen). `percent()` renvoie un nombre entier, de 0 à 100 : `value()` l'écrit sans décimale. Sans jauge, il vaut 0, d'où le `0` à l'écran, et non `--`. `voltage()` renvoie la tension en volts, ou `NAN` sans jauge. Le programme prépare lui-même le texte de la première ligne du bas dans `volts` : `snprintf` y écrit la tension arrondie en millivolts, suivie de `mV`, et le texte reste `--` quand la tension vaut `NAN`.

- `value(battery.percent(), "%", SteamiAt::CENTER, nullptr, STEAMI_WHITE, 2, -12)` précise tous les arguments, parce que le décalage vertical vient en dernier : la position (`CENTER`, le centre), l'étiquette (`nullptr` : aucune), la couleur, la taille (2, celle par défaut) et le décalage vertical. Ce décalage, `-12`, remonte la valeur de 12 pixels sur l'écran de 128 pixels, et de 22 sur celui de 240 : comme les positions, il se compte en pixels de l'écran de 128.
- `bar(battery.percent(), 100, -12, STEAMI_GREEN)` trace une barre horizontale centrée, sous le centre de l'écran et remontée du même décalage : 88 × 8 pixels sur l'écran de 128, 165 × 15 sur celui de 240. Son fond est gris très foncé (`STEAMI_GRID_DARK`) ; la partie remplie, en vert, part de la gauche et couvre la fraction `v / maxV` de la largeur, ici la charge sur 100. Une valeur hors de l'intervalle de 0 à `maxV` est ramenée à la borne la plus proche, et `NAN` laisse la barre vide. Sur l'écran en niveaux de gris, la partie remplie est éclaircie au besoin pour rester au moins 4 niveaux au-dessus du fond.
- `subtitle(volts, "BQ27441")` écrit deux lignes centrées en bas ; `subtitle()` en accepte trois au plus. `BQ27441` est un texte fixe du programme : il reste affiché même sans jauge.

Comme tout appel de lecture, chaque `percent()` interroge la jauge : le nombre et la barre viennent de deux lectures successives.

## En MicroPython

Le même exemple s'appelle [Batterie à l'écran](../../../../../micropython/reference/exemples/steami-board/ecran/batterie.md) en MicroPython.
