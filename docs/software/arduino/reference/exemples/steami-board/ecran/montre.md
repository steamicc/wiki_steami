---
title: 'Exemple ScreenWatch : montre'
sidebar_position: 11
sidebar_label: 'Montre'
description: "Exemple ScreenWatch de la bibliothèque STeaMi : dessiner une montre à aiguilles dont l'heure part d'une valeur écrite dans le programme."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemple ScreenWatch : montre

Exemple **ScreenWatch** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : dessiner une montre à aiguilles, dont l'heure part d'une valeur écrite dans le programme et avance avec `millis()`.

## Ce qu'on observe

Une montre à aiguilles. Le cadran gris foncé porte douze graduations, plus longues à 12, 3, 6 et 9, et ces quatre chiffres en blanc. Les aiguilles des heures et des minutes sont gris clair, la trotteuse, plus fine, est grise. Au démarrage, la montre indique 10:10:30, puis la trotteuse avance d'un cran chaque seconde ; l'image est refaite deux fois par seconde. Un appui sur le bouton Reset la fait repartir de 10:10:30. Sur une V1a ou une V1b, la même montre s'affiche en niveaux de gris sur l'écran de 128 pixels.

La console ne reçoit que les lignes de la bibliothèque : l'exemple n'utilise aucun capteur.

![Écran rond d'une V1c pendant l'exemple ScreenWatch : un cadran à douze graduations avec les chiffres 12, 3, 6 et 9, les aiguilles des heures et des minutes en gris clair vers 10 h 10 et une trotteuse grise vers le bas à gauche](/img/software/arduino/steami-board-screen-watch.webp)

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/ScreenWatch/ScreenWatch.ino

```

<EssayerExemple id="STEAMI_BOARD/ScreenWatch" />

## Comment ça marche

Le widget est décrit dans [Montre](../../../../explorer/ecran/widgets/montre.md). La carte n'a pas d'horloge qui garde l'heure. L'heure de départ est écrite dans le programme, en secondes depuis minuit : `START` vaut `10 * 3600 + 10 * 60 + 30`, soit 10:10:30. `millis()` compte les millisecondes depuis le démarrage de la carte : `START + millis() / 1000` donne l'heure actuelle en secondes depuis minuit, que la boucle découpe en heures (`(s / 3600) % 24`), minutes (`(s / 60) % 60`) et secondes (`s % 60`). Le bouton **Essayer sur la carte**, sous le code, envoie le programme tel quel, qui part toujours de 10:10:30. Pour une montre à l'heure, ouvrir l'exemple dans l'Arduino IDE (**Fichier → Exemples → STeaMi → STEAMI_BOARD → ScreenWatch**), remplacer `10`, `10` et `30` dans `START` par l'heure à laquelle la carte démarrera, téléverser le programme, puis appuyer sur le bouton Reset à cette heure-là.

`watch(h, m, s)` dessine le cadran et les trois aiguilles. L'aiguille des heures avance avec les minutes, et celle des minutes avec les secondes, de degré en degré : à 10:30, l'aiguille des heures est à mi-chemin entre 10 et 11. Les heures vont de 0 à 23, les minutes et les secondes de 0 à 59 ; une valeur plus grande donne l'angle correspondant, si bien que `watch(25, 0, 0)` montre 1 h. Un quatrième argument facultatif change la couleur des aiguilles des heures et des minutes, gris clair (`STEAMI_LIGHT`) par défaut.

## En MicroPython

Le même exemple s'appelle [Montre](../../../../../micropython/reference/exemples/steami-board/ecran/montre.md) en MicroPython.
