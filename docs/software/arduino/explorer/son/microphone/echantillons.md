---
title: Les échantillons
sidebar_position: 5
description: "Le son brut, pour le tracer ou l'enregistrer."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Les échantillons

![Un personnage siffle ; une onde faite de petits points arrive jusqu'à un autre](/img/software/explorer/microphone-echantillons-banniere.webp)

Le microphone transforme le son en une suite de nombres, les échantillons, qui suivent la pression de l'air. Ce croquis en lit 100 ms à la fois, et écrit chaque seconde leur nombre, le plus petit et le plus grand.

`readInto(tampon, nombre)` remplit un tableau de `int16_t` avec des échantillons neufs, des entiers de −32 768 à 32 767, à 16 000 par seconde. Elle jette d'abord les échantillons en attente, puis bloque le temps de remplir le tableau, `nombre / 16` millisecondes, et renvoie le nombre d'échantillons copiés : 0 sans microphone, et moins que `nombre` si le son cesse d'arriver en cours de route.

```cpp file=.external/arduino-steami-sample/examples/microphone/echantillons/echantillons.ino

```

<EssayerExemple id="microphone/echantillons" source="sample" />

## Essayer

[![Une milliseconde de son devient 16 nombres. Dans une pièce calme, ils restent près de zéro, par exemple de -120 à 150 ; avec une voix tout près, ils s'en éloignent, par exemple de -3000 à 3200](/img/diagrams/son-echantillons.svg)](pathname:///img/diagrams/son-echantillons.svg)

1. Ouvrir le moniteur série et ne pas faire de bruit : une ligne arrive chaque seconde environ, par exemple `1600 échantillons, de -120 à 150`.
2. Dire un long « aaa » près de la carte, pendant deux ou trois secondes : les deux nombres s'éloignent de zéro. L'un est négatif, l'autre positif.
3. Recommencer avec un « aaa » plus doux : les deux nombres se rapprochent de zéro.
4. Taper une fois dans les mains : le claquement manque souvent, car le croquis n'écoute que 100 ms, puis attend une seconde.
5. Remplacer `1600` par `3200` dans la ligne `NOMBRE` et téléverser de nouveau : la ligne compte `3200 échantillons`, soit 200 ms de son.

## Comment ça marche

Le programme n'appelle pas `begin()` : la première lecture démarre le microphone. Chaque échantillon prend deux octets : une seconde de son prend 32 000 octets de mémoire vive.

Pendant `readInto()`, le programme ne fait rien d'autre. Entre deux appels, les échantillons attendent dans un anneau du pilote de 1024 échantillons, soit 64 ms, puis se perdent. Pour traiter le son en continu, lire plutôt le pilote partagé au moins toutes les 64 ms, avec `available()` et `read()` : `overruns()` compte les échantillons perdus (voir [Avec le pilote IMP34DT05](/docs/software/arduino/explorer/son/microphone/pilote)).
