---
title: Le chronomètre de réaction
sidebar_position: 9
description: "Appuyer dès que la LED s'allume : combien de millisecondes ?"
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Le chronomètre de réaction

Mesurer ses réflexes : appuyer le plus vite possible quand le signal apparaît. La carte donne le temps de réaction, en millisecondes. 1000 millisecondes font une seconde.

**Matériel** : la carte seule.

## Jouer

[![D'abord une attente dont la durée change à chaque fois, puis le signal, puis l'appui. Le temps de réaction va du signal à l'appui](/img/diagrams/projet-reaction.svg)](pathname:///img/diagrams/projet-reaction.svg)

1. Attendre, le pouce près du **haut de la croix**, sans appuyer.
2. Quand la LED rouge s'allume, appuyer le plus vite possible.
3. Lire son temps dans la console.
4. Relâcher : deux secondes plus tard, une nouvelle manche commence.

Le jeu continue sans fin. Ne pas tricher : garder le bouton enfoncé donne un temps proche de 0, qui ne veut rien dire.

## Dans la console

Une ligne par manche, par exemple `Temps de réaction : 254 ms`. La console reste vide jusqu'au premier appui.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/mcp23009e/reaction-timer/reaction-timer.ino

```

<EssayerExemple id="mcp23009e/reaction-timer" source="sample" />

## Comprendre le croquis

- **Pourquoi l'attente change-t-elle à chaque fois ?** Pour empêcher de deviner. Elle est tirée au hasard entre 0,3 et 1,5 seconde.
- **Comment mesurer le temps de réaction ?** Le croquis note l'heure quand la LED s'allume, puis quand le bouton est appuyé, avec `millis()`. La différence est le temps de réaction.
- **Pourquoi n'y a-t-il aucune pause pendant la mesure ?** Le croquis regarde le bouton sans arrêt : une pause ajouterait du retard au résultat.

**En MicroPython** : [Le chronomètre de réaction](/docs/software/micropython/projets/jeux/reaction-timer) donne le départ dans la console, compte les faux départs et s'arrête après cinq manches.

**Pour comprendre** : [Boutons et D-PAD](/docs/software/arduino/explorer/led-boutons/boutons).
