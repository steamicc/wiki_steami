---
title: 'Exemple ScreenGauge : jauge'
sidebar_position: 7
sidebar_label: 'Jauge'
description: 'Exemple ScreenGauge de la bibliothèque STeaMi : afficher la distance mesurée par le capteur ToF dans un anneau qui se remplit.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemple ScreenGauge : jauge

Exemple **ScreenGauge** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : afficher la distance mesurée devant la carte dans un anneau qui se remplit, avec la valeur au centre.

## Ce qu'on observe

Un anneau gris foncé, ouvert en bas, suit le bord de l'écran. Il se remplit de gris clair depuis le bas à gauche, dans le sens des aiguilles d'une montre, en proportion de la distance mesurée devant la carte : vide à 0 mm, plein à 500 mm et au-delà. `0` et `500` s'écrivent en petits chiffres gris aux deux bouts de l'anneau. À l'intérieur, `Distance` en haut, la distance en grands chiffres blancs, par exemple `103`, avec `mm` en dessous, et `VL53L1X ToF` en gris foncé en bas. L'image est refaite plusieurs fois par seconde : une main qui s'approche du capteur, sur le bord de la partie ronde à droite de l'écran, vide l'anneau ; en s'éloignant, elle le remplit. Sur une V1a ou une V1b, la même disposition s'affiche en niveaux de gris sur l'écran de 128 pixels.

La console ne reçoit que les lignes de la bibliothèque. Si le capteur ne répond pas, elle reçoit le message `E10` de `SteamiDistance` ; `read()` renvoie alors `-1` : l'anneau reste vide et l'écran affiche `-1` et `mm`.

![Écran rond d'une V1c pendant l'exemple ScreenGauge : un anneau gris foncé ouvert en bas, rempli de gris clair sur son premier cinquième depuis le bas à gauche, 0 et 500 aux deux bouts ; Distance en haut, 105 en grands chiffres blancs, mm en dessous et VL53L1X ToF en gris foncé en bas](/img/software/arduino/steami-board-screen-gauge.webp)

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/ScreenGauge/ScreenGauge.ino

```

<EssayerExemple id="STEAMI_BOARD/ScreenGauge" />

## Comment ça marche

Le widget est décrit dans [Jauge](../../../../explorer/ecran/widgets/jauge.md). À chaque tour, le programme lit une seule fois la distance, dans `d` : la jauge et le nombre viennent de la même mesure. L'ordre des appels compte, car un dessin passe par-dessus ceux qui le précèdent : la jauge vient juste après `clear()`, et le texte s'écrit ensuite par-dessus l'anneau.

- `gauge(d, 0, 500)` trace l'anneau de 270° et écrit ses deux bornes, `0` et `500`. Le fond de l'anneau est gris foncé (`STEAMI_DARK`) ; la partie remplie, gris clair (`STEAMI_LIGHT`) par défaut, couvre la fraction `(d − 0) / (500 − 0)` de l'anneau, ramenée entre 0 et 1. `NAN` laisse l'anneau vide. Un quatrième argument facultatif change la couleur du remplissage, comme le bleu de la [station météo](/docs/software/arduino/projets/instruments/weather-station) ; avec une borne basse plus grande que la borne haute, l'anneau se remplit quand la valeur baisse.
- `gauge()` n'écrit ni la valeur ni son unité : `value(d, "mm")` s'en charge, comme dans [ScreenTemperature](./temperature.md). `d` est un entier : il s'écrit sans décimale.
- `title()` et `subtitle()` écrivent le haut et le bas de l'écran, à l'intérieur de l'anneau.

L'anneau fait 7 pixels d'épaisseur sur l'écran de 128 et 13 sur celui de 240. Sur l'écran en niveaux de gris, la partie remplie est éclaircie au besoin pour rester au moins 4 niveaux au-dessus du fond, comme pour `bar()`.

## En MicroPython

Le même exemple s'appelle [Jauge](../../../../../micropython/reference/exemples/steami-board/ecran/jauge.md) en MicroPython.
