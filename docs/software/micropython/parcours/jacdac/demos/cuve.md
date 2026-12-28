---
title: "Cuve d'eau de pluie"
sidebar_label: "Cuve d'eau"
sidebar_position: 36
description: "Démo Jacdac sur la carte STeaMi en MicroPython : un sonar mesure le niveau d'une cuve et un bip prévient quand la réserve est basse."
---

<!-- cspell:ignore Jacdac jacdac KittenBot Haptic mediane -->

# Cuve d'eau de pluie

![Un personnage sur une échelle regarde au fond d'une cuve presque vide ; un autre agite une cloche](/img/software/jacdac/demo-cuve-banniere.webp)

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](../index.md#installer) d'abord.

:::

Un sonar placé au-dessus de l'eau mesure la distance jusqu'à la surface. L'écran affiche le niveau en pourcentage et l'anneau le montre en bleu. Sous 20 %, l'anneau devient rouge et un bip prévient.

Pour régler l'échelle, appuyer sur **A** quand la cuve est vide et sur **B** quand elle est pleine. Au départ, la cuve est vide à 100 cm du capteur et pleine à 20 cm. Ce réglage est oublié quand le programme s'arrête.

<video src="/img/software/jacdac/cuve.webm" poster="/img/software/jacdac/cuve.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules simulés : l'eau descend dans la cuve, l'anneau s'éteint LED par LED puis devient rouge, et l'eau remonte"></video>

:::note Essayé avec des modules simulés

Les essais avec les vrais modules restent à faire : des réglages peuvent encore changer.

:::

## Matériel

- [capteur de distance](../sonar.md) (Sonar Sensor), dirigé vers le bas ;
- [anneau de LED](../anneau.md) (LED Lights, ou RGB Ring du kit A) ;
- les boutons A et B de la carte.

Garder les modules et la carte au sec, hors de portée de l'eau et de la pluie.

## Montage

[![La carte, le capteur de distance et l'anneau de LED sont sur un même câble. Le capteur est au-dessus de l'eau. Eau à 20 cm : 100 % et huit LED bleues. À 60 cm : 50 % et quatre LED bleues. À 92 cm : 10 %, l'anneau est rouge et un bip sonne](/img/diagrams/jacdac-cuve.svg)](pathname:///img/diagrams/jacdac-cuve.svg)

1. Brancher les deux modules sur le connecteur Jacdac de la carte, dans n'importe quel ordre.
2. Pour un premier essai sans eau, poser un livre sur une table : il joue le rôle de la surface. Tenir le capteur au-dessus, dirigé vers le bas.
3. Pour une vraie cuve, fixer ensuite le capteur face à l'eau, plus haut que le niveau de la cuve pleine. Rien ne doit passer entre le capteur et l'eau.

## Essayer

Les distances de ces étapes sont celles du réglage de départ.

1. Tenir le capteur à 20 cm du livre. L'écran affiche 100 % et tout l'anneau est bleu.
2. Monter le capteur à 60 cm : l'écran affiche environ 50 % et quatre LED restent allumées.
3. Monter le capteur à plus de 85 cm. Un bip sonne, tout l'anneau devient rouge et l'écran affiche « Réserve basse ».
4. Redescendre à 70 cm : l'anneau redevient bleu.
5. Changer l'échelle : tenir le capteur à 50 cm et appuyer sur le bouton A. Cette distance devient celle de la cuve vide, et l'alerte se déclenche.
6. Si l'écran affiche « Réglage refusé », les distances « vide » et « pleine » sont trop proches : il faut au moins 5 cm entre les deux.

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-cuve/main.py

```

**Dossier** : <LienSample id="communication/jacdac-cuve" />.

## Comment ça marche

- `niveau()` transforme la distance en pourcentage : plus l'eau est loin du capteur, plus la cuve est vide.
- Des vagues ou un écho peuvent fausser une mesure. `mediane()` garde la valeur du milieu des cinq dernières.
- L'alerte commence sous 20 % et ne finit qu'au-dessus de 25 %. Sans cet écart, le bip sonnerait sans arrêt autour de 20 %.
- Le réglage est refusé si « vide » et « pleine » sont à moins de 5 cm (`ECART_MIN`). Pour une petite cuve, régler d'abord « pleine ».
- Le bloc `finally` éteint l'anneau quand le programme s'arrête.

## Pour aller plus loin

- Afficher un volume en litres : multiplier le pourcentage par la contenance de la cuve.
- Pour une cuve droite, le niveau et le volume vont ensemble. Chercher ce qui change avec une bouteille couchée.
