---
title: 'Serre automatique'
sidebar_label: 'Serre automatique'
sidebar_position: 27
description: "Démo Jacdac sur la carte STeaMi en MicroPython : un servomoteur ouvre la fenêtre d'une serre quand il fait trop chaud."
---

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall Slider -->

# Serre automatique

![Une serre pleine de tomates, la fenêtre du toit ouverte ; un personnage y a chaud, un autre lit le thermomètre](/img/software/jacdac/demo-serre-banniere.webp)

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](../index.md#installer) d'abord.

:::

La fenêtre de la serre s'ouvre toute seule quand il fait trop chaud. Le curseur règle la température voulue, de 15 à 35 °C. Au-dessus, le servomoteur ouvre la fenêtre peu à peu : fermée à la température voulue, elle est grande ouverte 5 °C plus haut. Si l'air est très humide (80 % ou plus), elle reste entrouverte. L'anneau est bleu quand la fenêtre est fermée, vert quand elle est un peu ouverte, rouge quand elle est presque ouverte en grand.

<video src="/img/software/jacdac/serre.webm" poster="/img/software/jacdac/serre.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules simulés : la température monte, le servomoteur ouvre la fenêtre peu à peu et l'anneau passe du bleu au vert puis au rouge"></video>

## Matériel

- [capteur de température et d'humidité](../environnement.md) (Env Sensor) ;
- [curseur](../curseur.md) (Slider) ;
- [anneau de LED](../anneau.md) (RGB Ring) ;
- [module Servo](../servo.md) et un servomoteur sur sa sortie 1 ;
- [module Power](../power.md) avec son chargeur ;
- une boîte transparente avec un volet en carton.

## Montage

:::warning Module Power obligatoire

Le connecteur de la carte ne fournit pas assez de courant pour un servomoteur. Brancher le module Power sur la chaîne Jacdac, et son chargeur sur une prise, avant de lancer le programme (voir [Alimentation](../index.md#alimentation)). Si le module Power manque, le message `J05` s'affiche dans la console.

:::

[![La carte, le curseur, le capteur de température et d'humidité, l'anneau de LED, le module Servo avec un servomoteur sur la sortie 1 et le module Power sont sur un même câble. À la température voulue, la fenêtre est fermée et l'anneau est bleu. Avec 2,5 °C de trop, elle est à moitié ouverte et l'anneau est vert. Avec 5 °C de trop ou plus, elle est grande ouverte et l'anneau est rouge](/img/diagrams/jacdac-serre.svg)](pathname:///img/diagrams/jacdac-serre.svg)

1. Brancher les cinq modules sur le connecteur Jacdac de la carte, dans n'importe quel ordre.
2. Brancher le servomoteur sur la **sortie 1** du module Servo, et le chargeur sur le module Power.
3. Mettre le curseur en haut, à 35 °C, et lancer le programme **sans rien accrocher** au servomoteur. Il rejoint l'angle 0 : c'est la fenêtre fermée.
4. Fixer alors le volet en position fermée, sans forcer. S'il s'ouvre trop ou pas assez, changer `ANGLE_OUVERT`.
5. Placer le capteur de température dans la boîte.

## Essayer

1. Lire la température sur l'écran, puis régler le curseur sur une valeur un peu plus haute : la fenêtre est fermée et l'anneau est bleu.
2. Baisser le curseur peu à peu : la fenêtre s'ouvre, l'anneau devient vert, puis rouge.
3. Remettre le curseur juste au-dessus de la température, et souffler de l'air tiède sur le capteur : la fenêtre s'ouvre, puis se referme quand l'air refroidit.

Le souffle est aussi très humide. Si l'humidité atteint 80 %, la fenêtre reste entrouverte, à 30 %, même s'il ne fait pas trop chaud.

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-serre/main.py

```

**Dossier** : <LienSample id="communication/jacdac-serre" />.

## Comment ça marche

- `calculer_ouverture()` donne l'ouverture de 0 à 100 % : 0 à la température voulue, 100 à 5 °C de plus (`ECART`).
- À partir de 80 % d'humidité (`HUMIDE`), l'ouverture ne descend pas sous 30 % (`ENTROUVERTE`).
- L'angle du servomoteur est proportionnel à l'ouverture, jusqu'à 90 degrés. L'anneau passe au rouge à partir de 70 % d'ouverture.
- `gauge()` dessine la température sur un arc de 0 à 50 °C.
- Capteur débranché, la température vaut `nan` : la fenêtre se ferme et l'écran montre deux tirets. Curseur débranché, la température voulue ne change pas.
- Le bloc `finally` ferme la fenêtre et éteint l'anneau quand le programme s'arrête.

## Pour aller plus loin

- Mettre `ECART` à 2 pour une fenêtre qui s'ouvre en grand plus vite, ou à 10 pour une ouverture plus douce.
- Baisser `HUMIDE` à 60, puis souffler sur le capteur pour voir la fenêtre s'entrouvrir.
