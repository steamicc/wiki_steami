---
title: 'Serre automatique'
sidebar_label: 'Serre automatique'
sidebar_position: 27
description: "Démo Jacdac sur la carte STeaMi en Arduino : un servomoteur ouvre la fenêtre d'une serre quand il fait trop chaud."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall Slider -->

# Serre automatique

La fenêtre de la serre s'ouvre toute seule quand il fait trop chaud. Le curseur règle la température voulue, de 15 à 35 °C. Au-dessus, le servomoteur ouvre la fenêtre peu à peu : fermée à la température voulue, elle est grande ouverte 5 °C plus haut. Si l'air est très humide (80 % ou plus), elle reste entrouverte. L'anneau est bleu quand la fenêtre est fermée, vert quand elle est un peu ouverte, rouge quand elle est presque ouverte en grand.

<video src="/img/software/jacdac/serre.webm" poster="/img/software/jacdac/serre.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules simulés : la température monte, le servomoteur ouvre la fenêtre peu à peu et l'anneau passe du bleu au vert puis au rouge"></video>

## Matériel

- [capteur de température et d'humidité](../environnement.md) (Env Sensor) ;
- [curseur](../curseur.md) (Slider) ;
- [anneau de LED](../anneau.md) (RGB Ring) ;
- [module Servo](../servo.md) et un servomoteur sur sa sortie 1 ;
- [module Power](../power.md) avec son chargeur ;
- une boîte transparente avec un volet en carton.

Pour essayer, souffler de l'air tiède sur le capteur. Régler `ANGLE_OUVERT` selon le montage.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/communication/jacdac-serre/jacdac-serre.ino

```

<EssayerExemple id="communication/jacdac-serre" source="sample" />

## Comment ça marche

- `calculerOuverture()` donne l'ouverture de 0 à 100 % : 0 à la température voulue, 100 à 5 °C de plus (`ECART`).
- À partir de 80 % d'humidité (`HUMIDE`), l'ouverture ne descend pas sous 30 % (`ENTROUVERTE`).
- L'angle du servomoteur est proportionnel à l'ouverture, jusqu'à 90 degrés. L'anneau passe au rouge à partir de 70 % d'ouverture.
- `gauge()` dessine la température sur un arc de 0 à 50 °C.
- Capteur débranché, la température vaut `NAN` : la fenêtre se ferme. Curseur débranché, la température voulue ne change pas.

## Pour aller plus loin

- Mettre `ECART` à 2 pour une fenêtre qui s'ouvre en grand plus vite, ou à 10 pour une ouverture plus douce.
- Baisser `HUMIDE` à 60, puis souffler sur le capteur pour voir la fenêtre s'entrouvrir.
