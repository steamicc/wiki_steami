---
title: 'Plante qui a soif'
sidebar_label: 'Plante qui a soif'
sidebar_position: 23
description: 'Démo Jacdac sur la carte STeaMi en MicroPython : un visage content ou triste dit quand arroser une plante en pot.'
---

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac sonar etalonner -->

# Plante qui a soif

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac`, qui n'est pas dans le firmware. Le bouton **Essayer sur la carte** l'installe la première fois, en quelques secondes. Avec mpremote ou Thonny, l'[installer](../index.md#installer) d'abord.

:::

L'écran donne un visage à une plante en pot : content quand la terre est humide, triste quand elle sèche. Un bip prévient au moment où la plante commence à avoir soif.

<video src="/img/software/jacdac/plante.webm" poster="/img/software/jacdac/plante.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules simulés : la terre sèche, le visage devient triste, puis redevient content après l'arrosage"></video>

## Matériel

- [capteur d'humidité du sol](../humidite-sol.md) (Moisture Sensor) ;
- une plante en pot.

Seule la lame du capteur va dans la terre, jusqu'au trait « max » : garder les composants et la carte au sec.

Chaque terre donne des valeurs différentes. Pour régler l'échelle, appuyer sur A quand la terre est sèche, puis arroser, attendre quelques minutes et appuyer sur B. Le pourcentage affiché va alors de 0 (terre sèche) à 100 (terre arrosée). Ce réglage est oublié quand la carte s'éteint ou que le programme redémarre.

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
