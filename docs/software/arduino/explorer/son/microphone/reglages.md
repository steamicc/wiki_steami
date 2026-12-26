---
title: Régler le microphone
sidebar_position: 3
description: 'Régler la fenêtre de mesure, le volume et le décalage du microphone.'
---

<!-- cspell:ignore dbfs -->

# Régler le microphone

![Un personnage chante devant un microphone ; un autre, casque sur la tête, règle une table de mixage](/img/software/explorer/microphone-reglages-banniere.webp)

Trois réglages changent la mesure du [niveau sonore](/docs/software/arduino/explorer/son/microphone/niveau) : la durée de la fenêtre, le volume et le décalage. Sans réglage, le microphone marche déjà : la fenêtre dure 100 ms et le volume vaut 5.

## Essayer

[![Le même bruit mesuré de deux façons : avec une fenêtre de 20 ms, deux claquements de mains font deux pics ; avec une fenêtre de 800 ms, ils se fondent dans la moyenne](/img/diagrams/son-reglages.svg)](pathname:///img/diagrams/son-reglages.svg)

Partir du croquis de la page [Le niveau sonore](/docs/software/arduino/explorer/son/microphone/niveau), qui écrit le niveau deux fois par seconde. À la fin de `setup()`, ajouter une seule de ces lignes à la fois, puis relancer :

1. `microphone.setWindow(20);`, une fenêtre courte : taper plusieurs fois dans les mains. Le niveau saute d'une ligne à l'autre, et certains claquements manquent : ils tombent entre deux lectures.
2. `microphone.setWindow(4000);`, une fenêtre longue : le niveau ne change que toutes les 4 secondes. Un claquement le fait monter bien moins haut.
3. `microphone.setOffset(10);` : tous les niveaux affichés montent de 10 dB, sans que le bruit change.
4. `microphone.setVolume(0);` : le microphone est muet. L'écran affiche `--` et le moniteur série écrit `nan`.

## La fenêtre

`setWindow(ms)` règle la durée de la fenêtre, de 1 à 4000 ms : une valeur hors de ces bornes est ramenée à la plus proche. `window()` la renvoie. Une longue fenêtre donne un niveau stable ; une courte fenêtre suit les bruits brefs :

- 200 ms pour un sonomètre affiché à l'écran ;
- 10 à 20 ms pour attraper un claquement de mains.

La fenêtre vaut pour le microphone, donc pour tous les objets `SteamiMicrophone` du programme. `setWindow()` peut s'appeler avant `begin()`. La prendre au moins aussi longue que le tour de la boucle : une lecture ne donne que la dernière fenêtre terminée, et celles d'entre deux sont perdues.

Exemple avec une fenêtre de 20 ms : [Compter des claquements](/docs/software/arduino/explorer/son/microphone/claquements).

## Le volume

`setVolume(v)` règle le gain numérique du filtre, égal à `2 × v`, avec `v` de 0 à 6 ; le volume par défaut est 5. Elle renvoie `false` pour une valeur hors de ces bornes, sans rien changer. `volume()` renvoie le volume en cours. Le volume vaut pour le microphone, donc pour tous les objets `SteamiMicrophone`, et s'applique aussi aux échantillons de [`readInto()`](/docs/software/arduino/explorer/son/microphone/echantillons).

La formule du niveau tient compte du volume : changer le volume ne change pas, en principe, le niveau estimé, mais déplace la saturation. Dans un lieu très bruyant, par exemple avec un buzzer tout près de la carte, `setVolume(1)` repousse la saturation vers 114 dB SPL, au lieu de 100. Au volume 0, le microphone est muet : `read()` et `frequency()` renvoient `NAN`, et `dbfs()` renvoie −120.

## Le décalage et la calibration

Une **calibration** enregistrée dans la zone de configuration du DAPLink, sous la clé `mi`, corrige l'estimation d'après un sonomètre. Elle est appliquée d'elle-même au démarrage du microphone, par `begin()` ou par le pilote partagé, comme les autres calibrations (voir [Calibrations](/docs/software/arduino/explorer/avance/carte#calibrations)), et vaut pour tous les objets `SteamiMicrophone`. L'exemple **STeaMi → STEAMI_CONFIG → calibrate_microphone** la mesure et l'enregistre : voir [calibrate_microphone](/docs/software/arduino/reference/exemples/steami-config/calibrations#calibrate_microphone).

`micro.setOffset(-3)` ajoute en plus un décalage, en dB, à chaque `read()` de cet objet, par-dessus la calibration enregistrée ; `offset()` le renvoie. Ce décalage reste en mémoire vive : rien n'est enregistré, et il se perd au redémarrage de la carte. `dbfs()` et `peak()` ne tiennent compte d'aucun décalage.

`Steami.calibrated(SteamiChip::IMP34DT05)` indique si la calibration `mi` a été appliquée. `Steami.printInfo()` n'a pas de ligne pour le microphone, qui n'est pas sur le bus I²C. `Steami.calibrate(SteamiChip::IMP34DT05)`, appelé avant le démarrage du microphone, renvoie `false` ; la calibration est essayée de nouveau au démarrage.

La démarche complète, à faire avec un sonomètre, est dans [Calibrer le microphone](/docs/software/arduino/parcours/calibrer/microphone).
