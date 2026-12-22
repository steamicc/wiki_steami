---
title: Les échantillons
sidebar_position: 3
description: "Le son brut, pour le tracer ou l'enregistrer."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Les échantillons

Le microphone transforme le son en une suite de nombres, les échantillons, qui suivent la pression de l'air. Ce croquis en lit 100 ms à la fois, et écrit chaque seconde leur nombre, le plus petit et le plus grand.

`readInto(tampon, nombre)` remplit un tableau de `int16_t` avec des échantillons neufs, des entiers de −32 768 à 32 767, à 16 000 par seconde. Elle jette d'abord les échantillons en attente, puis bloque le temps de remplir le tableau, `nombre / 16` millisecondes, et renvoie le nombre d'échantillons copiés : 0 sans microphone, et moins que `nombre` si le son cesse d'arriver en cours de route.

```cpp file=.external/arduino-steami-sample/examples/microphone/echantillons/echantillons.ino

```

<EssayerExemple id="microphone/echantillons" source="sample" />

Le programme n'appelle pas `begin()` : la première lecture démarre le microphone. Chaque échantillon prend deux octets : une seconde de son prend 32 000 octets de mémoire vive.

Pendant `readInto()`, le programme ne fait rien d'autre. Entre deux appels, les échantillons attendent dans un anneau du driver de 1024 échantillons, soit 64 ms, puis se perdent. Pour traiter le son en continu, lire plutôt le driver partagé au moins toutes les 64 ms, avec `available()` et `read()` : `overruns()` compte les échantillons perdus (voir [Avec le pilote IMP34DT05](/docs/software/arduino/explorer/son/microphone/pilote)).
