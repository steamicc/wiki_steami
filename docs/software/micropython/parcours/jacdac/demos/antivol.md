---
title: 'Antivol'
sidebar_label: 'Antivol'
sidebar_position: 29
description: "Démo Jacdac sur la carte STeaMi en MicroPython : une alarme sonne quand l'objet surveillé bouge, et un aimant sert de clé."
---

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall -->

# Antivol

![Un voleur masqué touche une coupe et une alarme rouge s'allume ; le gardien tient un aimant](/img/software/jacdac/demo-antivol-banniere.webp)

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](../index.md#installer) d'abord.

:::

Une alarme protège un objet précieux : l'accéléromètre, fixé dessus, sent qu'on le déplace. Un aimant sert de clé. L'approcher du capteur d'aimant met l'alarme en marche : reposer alors l'objet et ne plus y toucher pendant 3 secondes. Ensuite, si l'objet bouge ou si l'accéléromètre est débranché, la sirène sonne, l'anneau clignote en rouge et le vibreur vibre. Approcher de nouveau l'aimant arrête tout.

<video src="/img/software/jacdac/antivol.webm" poster="/img/software/jacdac/antivol.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules simulés : un aimant met l'alarme en marche, l'objet bouge, la sirène se déclenche avec l'anneau qui clignote en rouge, puis l'aimant l'arrête"></video>

## Matériel

- [capteur d'aimant](../aimant.md) (Magnet Sensor) et un aimant ;
- [accéléromètre](../accelerometre.md) (Accelerometer) ;
- [anneau de LED](../anneau.md) (RGB Ring) ;
- [vibreur](../vibreur.md) (Haptic Output) ;
- un objet à protéger.

## Montage

[![La carte, le capteur d'aimant, l'accéléromètre, le vibreur et l'anneau de LED sont sur un même câble. L'alarme est arrêtée ; l'aimant la fait passer à Poser, pendant 3 secondes, puis à En garde. Si l'objet bouge, la sirène sonne. L'aimant ramène à Arrêté, depuis la garde ou la sirène](/img/diagrams/jacdac-antivol.svg)](pathname:///img/diagrams/jacdac-antivol.svg)

1. Brancher les quatre modules sur le connecteur Jacdac de la carte, dans n'importe quel ordre.
2. Fixer l'accéléromètre sur l'objet, avec du ruban adhésif ou un élastique.
3. Poser le capteur d'aimant à part : approcher la clé ne doit pas faire bouger l'objet.

## Essayer

1. Au départ, l'anneau est vert et l'écran affiche « Arrêté ».
2. Approcher l'aimant du capteur, puis l'éloigner. L'anneau devient orange et l'écran compte 3 secondes : reposer l'objet et ne plus y toucher.
3. L'anneau devient bleu et l'écran affiche « En garde ».
4. Soulever l'objet : la sirène sonne et l'écran affiche « AU VOLEUR ! ».
5. Approcher l'aimant : tout s'arrête et l'anneau redevient vert. Approcher l'aimant pendant la garde l'arrête aussi, sans sirène.

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-antivol/main.py

```

**Dossier** : <LienSample id="communication/jacdac-antivol" />.

## Comment ça marche

- `attendre_cle()` attend que `was_detected()` signale l'aimant. Pendant les 3 secondes pour reposer l'objet (`POSE_S`), l'anneau est orange.
- `surveiller()` retient la position de repos, puis la compare à la mesure toutes les 50 ms.
- `a_bouge()` additionne les écarts sur les trois axes. À partir de 0,3 g (`SEUIL`), c'est un vol. Module débranché, la mesure vaut `nan` et l'alarme sonne aussi.
- `sonner()` alterne deux notes, à 1200 et 800 Hz, jusqu'au retour de l'aimant.
- Si l'accéléromètre manque à la mise en marche, l'écran affiche « Pas de module » et l'alarme reste arrêtée.

## Pour aller plus loin

- Mettre `SEUIL` à 0.1 pour une alarme plus sensible.
- Mettre `POSE_S` à 10 pour avoir le temps de ranger l'objet.
