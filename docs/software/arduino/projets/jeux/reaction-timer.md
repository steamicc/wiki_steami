---
title: Le chronomètre de réaction
sidebar_position: 9
description: "Appuyer dès que la LED s'allume : combien de millisecondes ?"
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Le chronomètre de réaction

Un jeu de réflexes : attendre que la LED s'allume en rouge, puis appuyer le plus vite possible sur le bouton haut du D-PAD. Le programme donne le temps de réaction, en millisecondes.

**Ce qu'on observe** : la LED RGB s'allume après une attente au hasard, entre 0,3 et 1,5 s. À l'appui sur le bouton haut, la LED s'éteint et la console écrit le temps de réaction, par exemple `Temps de réaction : 254 ms`. Deux secondes plus tard, une fois le bouton relâché, une nouvelle attente commence et la LED se rallume. Le programme n'écrit aucun message au démarrage : la console reste vide jusqu'au premier appui. La LED reste allumée tant que le bouton n'est pas enfoncé.

```cpp file=.external/arduino-steami-sample/examples/mcp23009e/reaction-timer/reaction-timer.ino

```

**Comment ça marche** : `setup()` ne règle que le bouton haut. Chaque tour de `loop()` est une manche. Le programme attend d'abord que le bouton soit relâché, puis tire l'attente avec `random(300, 1500)` (de 300 à 1 499 ms). Il allume la LED, note l'heure avec `millis()`, et lit le bouton en boucle, sans aucune pause, jusqu'à le trouver enfoncé : le temps de réaction est la différence entre les deux heures, en millisecondes. `randomSeed(analogRead(0))` initialise le tirage au hasard avec une mesure analogique, pour que les attentes ne se répètent pas à chaque démarrage.

Le programme ne vérifie pas que le joueur attend la LED : un appui pendant l'attente est ignoré, et un bouton gardé enfoncé au moment où la LED s'allume donne un temps proche de 0 ms.

**En MicroPython** : [Le chronomètre de réaction](/docs/software/micropython/projets/jeux/reaction-timer) donne le départ dans la console, compte les faux départs et s'arrête après cinq manches.

<EssayerExemple id="mcp23009e/reaction-timer" source="sample" />

**Pour comprendre** : [Boutons et D-PAD](/docs/software/arduino/explorer/led-boutons/boutons).
