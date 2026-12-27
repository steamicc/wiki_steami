---
title: Entrée analogique
sidebar_position: 3
description: "Lire une tension, par exemple celle d'un potentiomètre."
---

<!-- cspell:ignore activites projets -->

# Entrée analogique

![Un personnage tourne un gros bouton ; le niveau monte dans une éprouvette graduée](/img/software/explorer/broches-entree-analogique-banniere.webp)

Une entrée analogique mesure une tension, pas seulement 0 ou 1. Ce programme lit vingt fois la tension de P2 et l'écrit dans la console, en nombre brut et en volts.

`machine.ADC` mesure la tension d'une broche analogique : P0 à P4 et P10. `read_u16()` donne un nombre de 0 (0 V) à 65535 (la tension d'alimentation du microcontrôleur, environ 3,3 V).

```python file=.external/micropython-steami-sample/examples/io/entree-analogique/main.py

```

**Dossier** : <LienSample id="io/entree-analogique" />.

## Essayer

La tension sur une broche ne doit jamais dépasser 3,3 V : alimenter le potentiomètre avec 3V3, jamais avec du 5 V.

[![Un potentiomètre de 10 kΩ entre 3V3 et GND, son curseur sur P2 : du côté de GND, environ 0 V ; au milieu, environ 1,65 V ; du côté de 3V3, environ 3,3 V](/img/diagrams/broches-entree-analogique.svg)](pathname:///img/diagrams/broches-entree-analogique.svg)

1. Carte débranchée (câble USB, et batterie si elle est branchée), relier une patte du bord du potentiomètre à 3V3, l'autre patte du bord à GND, et la patte du milieu, le curseur, à P2. Placer le bouton vers le milieu. Vérifier qu'aucun fil ne relie 3V3 directement à GND, puis brancher la carte.
2. Lancer le programme : vingt lignes s'écrivent, une toutes les 500 ms, avec le nombre brut puis la tension.
3. Pendant ce temps, tourner le bouton d'un bout à l'autre : le nombre va d'une valeur proche de 0 à une valeur proche de 65535. Vers le milieu, la ligne ressemble à `32768  1.65 V`. Si la valeur baisse au lieu de monter, tourner dans l'autre sens.
4. Débrancher la carte, retirer le potentiomètre et relier P2 à GND par un seul fil, puis relancer : le nombre est proche de 0. Déplacer ce fil, carte débranchée, de GND à 3V3 : il est proche de 65535.
5. Débrancher la carte, retirer le fil, puis relancer : une broche en l'air donne une valeur qui dérive.
