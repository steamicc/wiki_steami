---
title: "Exemple ScreenTemperature : température à l'écran"
sidebar_position: 3
sidebar_label: "Température à l'écran"
description: 'Exemple ScreenTemperature de la bibliothèque STeaMi : afficher la température avec SteamiScreen, sans calculer de coordonnées.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemple ScreenTemperature : température à l'écran

Exemple **ScreenTemperature** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : afficher la température sur l'écran rond avec les fonctions de mise en page de `SteamiScreen`, qui placent elles-mêmes le texte.

## Ce qu'on observe

L'écran affiche `Temperature` en gris en haut, la température en grands chiffres blancs au centre, par exemple `21.6`, avec `°C` en gris clair juste en dessous, et le nom du capteur en gris foncé en bas : `BME280` sur une V1c. L'image est refaite deux fois par seconde. Sur une V1a ou une V1b, la même disposition s'affiche en niveaux de gris sur l'écran de 128 pixels, avec `WSEN-HIDS` en bas.

L'exemple n'écrit rien dans la console. Seule la bibliothèque y écrit la ligne de la release, par exemple `[STeaMi] Board V1c (read from the board config, revision 131)`, puis un message codé si l'écran ou le capteur manque.

![Écran rond d'une V1c pendant l'exemple ScreenTemperature : Temperature en gris en haut, 27.0 en grands chiffres blancs au centre, °C juste en dessous et BME280 en gris foncé en bas](/img/software/arduino/steami-board-screen-temperature.webp)

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/ScreenTemperature/ScreenTemperature.ino

```

<EssayerExemple id="STEAMI_BOARD/ScreenTemperature" />

## Comment ça marche

`SteamiScreen` est une `SteamiDisplay` : `begin()`, `clear()`, `show()` et les fonctions de dessin de [Drawing](./formes.md) s'utilisent de la même façon, et `screen.begin()` vient aussi au tout début de `setup()`, tant que la mémoire est encore libre (voir [Drawing](./formes.md)). Les fonctions de mise en page, qui calculent elles-mêmes leur place sur l'écran rond, sont décrites dans [Titre, valeur et barre](../../../../explorer/ecran/widgets/titre-valeur-barre.md) et [Mettre en page avec SteamiScreen](../../../../explorer/ecran/widgets/index.md#mettre-en-page-avec-steamiscreen). Chaque tour de `loop()` refait toute l'image : `clear()` la remplit de noir, les fonctions dessinent dans l'ordre des appels, puis `show()` l'envoie à l'écran.

- `title("Temperature")` écrit une ligne centrée en haut de l'écran, en gris (`STEAMI_GRAY`) par défaut.
- `value(temperature.read(), "°C")` écrit la valeur au centre de l'écran, en blanc, et son unité centrée en dessous, en gris clair. Un nombre à virgule (`float`) s'écrit avec un chiffre après le point, comme `27.2` ; `screen.setDecimals(2)` en donne deux, et 4 au plus. `NAN`, que `read()` renvoie quand la mesure manque, s'écrit `--`.
- `subtitle(temperature.chip())` écrit le nom du composant en bas, en gris foncé (`STEAMI_DARK`) par défaut.

Les positions et les marges sont données pour l'écran de 128 pixels, puis agrandies dans le rapport 240/128 sur une V1c, où les caractères sont deux fois plus hauts : 8 × 8 pixels pour le titre, l'unité et le sous-titre sur une V1a ou une V1b, 8 pixels de large et 16 de haut sur une V1c, dans la police Spleen. Les chiffres de la valeur sont encore deux fois plus grands : 16 × 16 pixels sur l'écran de 128, 16 × 32 en gras sur celui de 240. Le même programme donne ainsi la même image sur les deux écrans. Aucun texte ne sort du cercle : une valeur trop large passe à des chiffres plus petits, et un texte qui ne tient toujours pas est coupé, sans points de suspension.

Si le capteur ne répond pas, la console reçoit un message de `SteamiTemperature` : `E11` quand la release vient de la zone de configuration ou d'un `#define` (le cas habituel), `E10` sinon (voir [Les messages](/docs/software/arduino/explorer/avance/carte/messages)). L'écran affiche `--` à la place de la valeur, sans nom en bas : `chip()` renvoie alors un texte vide, que `subtitle()` n'écrit pas. Si l'écran ne démarre pas, `screen.begin()` écrit les messages `E30` ou `E31` décrits dans [Drawing](./formes.md), avec `SteamiScreen` à la place de `SteamiDisplay`, par exemple `[STeaMi] SteamiScreen: not enough RAM for the colour screen (115200 bytes in one block). Call screen.begin() first in setup(). (E31)`. L'exemple ne teste pas ce que renvoie `begin()` : après un échec, les fonctions de l'écran ne font rien et la boucle continue sans rien afficher.

## En MicroPython

Le même exemple s'appelle [Température à l'écran](../../../../../micropython/reference/exemples/steami-board/ecran/temperature.md) en MicroPython.
