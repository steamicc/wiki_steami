---
title: 'Plante qui a soif'
sidebar_label: 'Plante qui a soif'
sidebar_position: 23
description: 'Démo Jacdac sur la carte STeaMi en MicroPython : un visage content ou triste dit quand arroser une plante en pot.'
---

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac sonar etalonner -->

# Plante qui a soif

![Une plante fanée au visage triste, une plante verte au visage content ; entre les deux, un personnage tient un arrosoir](/img/software/jacdac/demo-plante-banniere.webp)

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](../index.md#installer) d'abord.

:::

L'écran donne un visage à une plante en pot : content quand la terre est humide, triste quand elle sèche. Un bip prévient au moment où la plante commence à avoir soif.

<video src="/img/software/jacdac/plante.webm" poster="/img/software/jacdac/plante.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules simulés : la terre sèche, le visage devient triste, puis redevient content après l'arrosage"></video>

## Matériel

- [capteur d'humidité du sol](../humidite-sol.md) (Moisture Sensor) ;
- une plante en pot.

Seule la lame du capteur va dans la terre, jusqu'au trait « max » : garder les composants et la carte au sec.

## Montage

[![Le capteur d'humidité du sol est branché sur la carte, sa lame dans la terre du pot. Terre sèche : appuyer sur A, l'écran affiche 0 % et un visage triste. Terre arrosée, quelques minutes après : appuyer sur B, il affiche 100 % et un visage content. Plus tard, sous 30 %, un bip sonne et le visage est triste](/img/diagrams/jacdac-plante.svg)](pathname:///img/diagrams/jacdac-plante.svg)

1. Brancher le capteur sur le connecteur Jacdac de la carte.
2. Planter la lame dans la terre du pot. Choisir une plante qui a besoin d'eau : le réglage commence avec une terre sèche.
3. Poser la carte à côté du pot, à un endroit que l'eau de l'arrosage n'atteint pas.

## Essayer

Chaque terre donne des valeurs différentes. Les deux boutons apprennent à la carte ce que veulent dire « sec » et « arrosé » dans ce pot.

1. Lancer le programme. L'écran affiche un visage et un pourcentage, qui n'est pas encore réglé pour cette terre.
2. Quand la terre est sèche, appuyer sur le bouton A. L'écran affiche « 0 % » et « J'ai soif », avec un visage triste.
3. Arroser, attendre quelques minutes, puis appuyer sur le bouton B. L'écran affiche « 100 % » et « Tout va bien », avec un visage content.
4. Laisser la carte allumée et la terre sécher. Sous 30 %, un bip sonne et le visage redevient triste : il est temps d'arroser.

Le réglage est oublié quand la carte s'éteint ou que le programme redémarre : refaire alors les étapes 2 et 3.

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-plante/main.py

```

**Dossier** : <LienSample id="communication/jacdac-plante" />.

## Comment ça marche

- `etalonner()` ramène la mesure sur l'échelle réglée avec A et B, par une règle de trois.
- `a_soif()` utilise deux seuils : la plante a soif sous 30 %, et n'a plus soif à partir de 40 %. Avec un seul seuil, le visage changerait sans arrêt autour de cette valeur.
- Le bip n'est joué qu'au passage de « pas soif » à « soif », grâce à la variable `avant`.
- L'écran n'est redessiné que si le pourcentage ou l'humeur change.

## Pour aller plus loin

- Ajouter un troisième visage pour une terre trop mouillée.
- Noter la valeur chaque jour à la même heure : en combien de temps la terre sèche-t-elle ?
