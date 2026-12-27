---
title: Entrée analogique
sidebar_position: 3
description: "Lire une tension, par exemple celle d'un potentiomètre."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Entrée analogique

![Un personnage tourne un gros bouton ; le niveau monte dans une éprouvette graduée](/img/software/explorer/broches-entree-analogique-banniere.webp)

Une entrée analogique mesure une tension, pas seulement 0 ou 1. Ce croquis lit vingt fois la tension de P2 et l'écrit dans le moniteur série, en nombre brut et en volts.

`analogRead()` mesure la tension d'une broche analogique : P0 à P4 et P10. Par défaut, elle donne un nombre sur 10 bits (0 à 1023) ; `analogReadResolution(16)` le donne sur 16 bits, comme `read_u16()` en MicroPython, de 0 (0 V) vers 65535 (la tension d'alimentation du microcontrôleur, environ 3,3 V). La valeur maximale réellement lue est à confirmer.

```cpp file=.external/arduino-steami-sample/examples/io/entree-analogique/entree-analogique.ino

```

<EssayerExemple id="io/entree-analogique" source="sample" />

## Essayer

La tension sur une broche ne doit jamais dépasser 3,3 V : alimenter le potentiomètre avec 3V3, jamais avec du 5 V.

[![Un potentiomètre de 10 kΩ entre 3V3 et GND, son curseur sur P2 : du côté de GND, environ 0 V ; au milieu, environ 1,65 V ; du côté de 3V3, environ 3,3 V](/img/diagrams/broches-entree-analogique.svg)](pathname:///img/diagrams/broches-entree-analogique.svg)

1. Carte débranchée (câble USB, et batterie si elle est branchée), relier une patte du bord du potentiomètre à 3V3, l'autre patte du bord à GND, et la patte du milieu, le curseur, à P2. Placer le bouton vers le milieu. Vérifier qu'aucun fil ne relie 3V3 directement à GND, puis brancher la carte.
2. Lancer le croquis : vingt lignes s'écrivent, une toutes les 500 ms, avec le nombre brut puis la tension, et le moniteur série termine par `Fin`. Le bouton Reset de la carte relance le croquis.
3. Pendant les vingt lignes, tourner le bouton d'un bout à l'autre : le nombre va d'une valeur proche de 0 à une valeur proche du maximum. Vers le milieu, la ligne ressemble à `32768  1.65 V`. Si la valeur baisse au lieu de monter, tourner dans l'autre sens.
4. Débrancher la carte, retirer le potentiomètre et relier P2 à GND par un seul fil, puis rebrancher : le nombre est proche de 0. Déplacer ce fil, carte débranchée, de GND à 3V3 : il est proche du maximum.
5. Débrancher la carte, retirer le fil, puis rebrancher : une broche en l'air donne une valeur qui dérive.
