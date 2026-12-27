---
title: 'Exemple ScreenHelloWorld : bonjour'
sidebar_position: 2
sidebar_label: 'Bonjour'
description: "Exemple ScreenHelloWorld de la bibliothèque STeaMi : le plus petit programme d'écran, un titre, un compteur et deux lignes de texte."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemple ScreenHelloWorld : bonjour

Exemple **ScreenHelloWorld** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**). C'est la version Arduino de l'exemple MicroPython [hello_world.py](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/steami_screen/examples/hello_world.py).

**Objectif** : afficher un titre, un compteur et deux lignes de texte avec le moins de code possible, sans capteur.

## Ce qu'on observe

Le plus petit exemple de l'écran. `HELLO` s'écrit en gris en haut, un compteur en grands chiffres blancs au centre, sous le petit mot `Demo` en gris, et deux lignes en gris foncé en bas : `screen`, puis `Hello world`. Le compteur part de `0` et augmente de 1 environ chaque seconde, un peu moins vite en réalité : la pause d'une seconde s'ajoute au temps de dessiner l'image et de l'envoyer à l'écran. Un appui sur le bouton Reset le fait repartir de `0`. Sur une V1a ou une V1b, la même disposition s'affiche en niveaux de gris sur l'écran de 128 pixels.

![Écran rond d'une V1c pendant l'exemple : HELLO en gris en haut, Demo puis 7 en grands chiffres blancs au centre, screen et Hello world en gris foncé en bas](/img/software/micropython/exemples/bonjour.webp)

L'exemple n'utilise aucun capteur et n'écrit rien dans la console. Comme pour [ScreenTemperature](./temperature.md), seule la bibliothèque y écrit la ligne de la release, puis le message `E30` ou `E31` de `SteamiScreen` si l'écran ne démarre pas.

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/ScreenHelloWorld/ScreenHelloWorld.ino

```

<EssayerExemple id="STEAMI_BOARD/ScreenHelloWorld" />

## Comment ça marche

Chaque tour de `loop()` suit les étapes décrites dans [ScreenTemperature](./temperature.md) : `clear()`, les fonctions de mise en page, puis `show()`. Le titre, la valeur et les lignes du bas sont expliqués dans [Titre, valeur et barre](../../../../explorer/ecran/widgets/titre-valeur-barre.md) et [Mettre en page avec SteamiScreen](../../../../explorer/ecran/widgets/index.md#mettre-en-page-avec-steamiscreen). `screen.begin()` vient au tout début de `setup()`, tant que la mémoire est encore libre, et `Serial.begin(115200)` ouvre la console où `SteamiScreen` écrit ses messages.

- `title("HELLO")` écrit le titre en haut, en gris (`STEAMI_GRAY`) par défaut.
- `subtitle("screen", "Hello world")` écrit deux lignes centrées en bas, dans l'ordre des arguments, en gris foncé (`STEAMI_DARK`) par défaut.
- `value(counter, nullptr, SteamiAt::CENTER, "Demo")` écrit le compteur au centre. L'étiquette est le quatrième argument : le programme donne donc aussi l'unité, `nullptr` pour aucune, et la position, `CENTER`, comme [ScreenBattery](./batterie.md) pour le décalage vertical. L'étiquette s'écrit au-dessus de la valeur, en petites lettres grises, comme `TEMP` et `HUM` dans [ScreenComfort](./confort.md).
- `counter` est un `unsigned long`. `value()` accepte les entiers, signés ou non, les nombres à virgule et les textes : un entier s'écrit sans décimale.

## En MicroPython

Le même exemple s'appelle [Bonjour](../../../../../micropython/reference/exemples/steami-board/ecran/bonjour.md) en MicroPython (`hello_world.py`). Seule l'écriture de l'appel change : `screen.value(counter, label="Demo")` nomme l'argument et laisse les autres à leur valeur par défaut (voir [Titre, valeur et barre](../../../../../micropython/explorer/ecran/widgets/titre-valeur-barre.md) côté MicroPython).
