---
title: "Cuve d'eau de pluie"
sidebar_label: "Cuve d'eau"
sidebar_position: 36
description: "Démo Jacdac sur la carte STeaMi en MicroPython : un sonar mesure le niveau d'une cuve et un bip prévient quand la réserve est basse."
---

<!-- cspell:ignore Jacdac jacdac KittenBot Haptic mediane -->

# Cuve d'eau de pluie

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac`, qui n'est pas dans le firmware. Le bouton **Essayer sur la carte** l'installe la première fois, en quelques secondes. Avec mpremote ou Thonny, l'[installer](../index.md#installer) d'abord.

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

Garder les modules et la carte au sec, hors de portée de l'eau et de la pluie. Pour essayer sans cuve, tenir le capteur au-dessus d'un livre posé sur la table, puis le monter et le descendre.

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
