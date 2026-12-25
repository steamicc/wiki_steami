---
title: 'Bras robot'
sidebar_label: 'Bras robot'
sidebar_position: 28
description: 'Démo Jacdac sur la carte STeaMi en MicroPython : conduire un bras à deux servomoteurs, puis lui faire refaire le geste tout seul.'
---

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall Slider Keycap keycap -->

# Bras robot

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac`, qui n'est pas dans le firmware. Le bouton **Essayer sur la carte** l'installe la première fois, en quelques secondes. Avec mpremote ou Thonny, l'[installer](../index.md#installer) d'abord.

:::

Un bras à deux servomoteurs se conduit à la main : le curseur commande le premier, le bouton rotatif le second. Le bouton carré change de mode, dans cet ordre :

1. LIBRE (anneau bleu) : conduire le bras ;
2. APPREND (anneau rouge) : la carte retient les mouvements, pendant 10 secondes au plus ;
3. REJOUE (anneau vert) : le bras refait le geste en boucle, tout seul.

C'est ainsi que l'on programme certains robots d'usine : en leur montrant le geste.

<video src="/img/software/jacdac/bras.webm" poster="/img/software/jacdac/bras.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules simulés : le curseur et le bouton rotatif conduisent le bras, puis l'anneau passe au rouge pendant l'apprentissage et au vert quand le bras rejoue le geste"></video>

## Matériel

- [curseur](../curseur.md) (Slider) ;
- [bouton rotatif](../boutons.md) (Rotary Button) et bouton carré (Keycap Button) ;
- [anneau de LED](../anneau.md) (RGB Ring) ;
- [module Servo](../servo.md) et deux servomoteurs, sur les sorties 1 et 2 ;
- [module Power](../power.md) avec son chargeur ;
- un bras en carton.

:::warning Éloigner les doigts

Au retour en mode LIBRE, le bras peut bouger d'un coup.

:::

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-bras/main.py

```

**Dossier** : <LienSample id="communication/jacdac-bras" />.

## Comment ça marche

- `lire_commandes()` transforme la position du curseur en un angle de 0 à 180 degrés. Chaque cran du bouton rotatif ajoute ou retire 9 degrés (`DEGRES_PAR_CRAN`) à l'autre angle.
- En mode APPREND, les deux angles sont rangés dans `geste1` et `geste2` toutes les 100 ms (`PERIODE_MS`). Après 100 positions (`N`), le programme passe seul en mode REJOUE.
- Si rien n'a été retenu, le mode REJOUE est sauté.
- L'instant du tour suivant est fixé à l'avance : un tour trop long est rattrapé par les suivants, et le geste garde son rythme.
- L'écran est redessiné à chaque changement de mode, puis deux fois par seconde au plus.
- Une commande débranchée laisse son angle tel qu'il est.

## Pour aller plus loin

- Mettre `N` à 200 pour retenir un geste de 20 secondes.
- Rejouer le geste deux fois plus vite, en avançant `rang` de deux positions à chaque tour en mode REJOUE.
