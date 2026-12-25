---
title: 'Plante qui a soif'
sidebar_label: 'Plante qui a soif'
sidebar_position: 23
description: 'Démo Jacdac sur la carte STeaMi en Arduino : un visage content ou triste dit quand arroser une plante en pot.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac sonar etalonner -->

# Plante qui a soif

L'écran donne un visage à une plante en pot : content quand la terre est humide, triste quand elle sèche. Un bip prévient au moment où la plante commence à avoir soif.

<video src="/img/software/jacdac/plante.webm" poster="/img/software/jacdac/plante.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules simulés : la terre sèche, le visage devient triste, puis redevient content après l'arrosage"></video>

## Matériel

- [capteur d'humidité du sol](../humidite-sol.md) (Moisture Sensor) ;
- une plante en pot.

Seule la lame du capteur va dans la terre, jusqu'au trait « max » : garder les composants et la carte au sec.

Chaque terre donne des valeurs différentes. Pour régler l'échelle, appuyer sur A quand la terre est sèche, puis arroser, attendre quelques minutes et appuyer sur B. Le pourcentage affiché va alors de 0 (terre sèche) à 100 (terre arrosée). Ce réglage est oublié quand la carte s'éteint ou que le programme redémarre.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/communication/jacdac-plante/jacdac-plante.ino

```

<EssayerExemple id="communication/jacdac-plante" source="sample" />

## Comment ça marche

- `etalonner()` ramène la mesure sur l'échelle réglée avec A et B, par une règle de trois.
- Deux seuils décident de la soif : la plante a soif sous 30 %, et n'a plus soif à partir de 40 %. Avec un seul seuil, le visage changerait sans arrêt autour de cette valeur.
- Le bip n'est joué qu'au passage de « pas soif » à « soif », grâce à la variable `avant`.
- `afficher()` ne redessine l'écran que si le pourcentage ou l'humeur change.

## Pour aller plus loin

- Ajouter un troisième visage pour une terre trop mouillée.
- Noter la valeur chaque jour à la même heure : en combien de temps la terre sèche-t-elle ?
