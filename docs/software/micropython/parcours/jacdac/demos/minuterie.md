---
title: "Minuterie d'escalier"
sidebar_label: "Minuterie d'escalier"
sidebar_position: 34
description: "Démo Jacdac sur la carte STeaMi en MicroPython : un relais allume une lampe pour une durée réglable, sauf s'il fait jour."
---

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall Keycap Duree duree eclairer -->

# Minuterie d'escalier

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac`, qui n'est pas dans le firmware. Le bouton **Essayer sur la carte** l'installe la première fois, en quelques secondes. Avec mpremote ou Thonny, l'[installer](../index.md#installer) d'abord.

:::

Comme dans une cage d'escalier, la lumière s'éteint toute seule. Un appui sur le bouton carré allume la lampe, le curseur règle la durée, de 5 à 60 secondes, et les LED jaunes de l'anneau montrent le temps qui reste. Un nouvel appui repart pour toute la durée. S'il fait déjà jour, la lampe reste éteinte et l'énergie est économisée.

<video src="/img/software/jacdac/minuterie.webm" poster="/img/software/jacdac/minuterie.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules simulés : un appui allume la lampe, les LED de l'anneau s'éteignent une à une, puis la lampe s'éteint"></video>

## Matériel

- [bouton carré](../boutons.md) (Keycap Button) ;
- [curseur](../curseur.md) (Slider) ;
- [capteur de lumière](../lumiere.md) (Light Sensor) ;
- [anneau de LED](../anneau.md) (RGB Ring) ;
- [relais](../relais.md) (Relay) ;
- [module Power](../power.md) avec son chargeur ;
- une petite lampe avec sa pile, dont un fil passe par le contact du relais.

Tourner le capteur de lumière vers la fenêtre.

:::danger Jamais le secteur

Le contact du relais accepte 5 V et 1 A au plus, selon KittenBot. Ne jamais y brancher un appareil relié à une prise électrique.

:::

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-minuterie/main.py

```

**Dossier** : <LienSample id="communication/jacdac-minuterie" />.

## Comment ça marche

- `lire_duree()` convertit la position du curseur en une durée de `DUREE_MIN` à `DUREE_MAX` secondes. Sans curseur, la durée ne change pas ; elle vaut 20 s au départ.
- À l'appui, si `light_level()` dépasse `JOUR`, soit 50 %, l'écran affiche « JOUR » et la lampe reste éteinte. Sans capteur de lumière, la lampe s'allume.
- `eclairer()` compte le temps avec `ticks_ms()`. Un nouvel appui relit le curseur et repart de zéro.
- `montrer()` garde une LED allumée par huitième de temps restant, arrondi au-dessus.
- Un relais qui redémarre ouvre son contact : `eclairer()` vérifie `is_on()` et le referme. Le bloc `finally` éteint la lampe et l'anneau quand le programme s'arrête.

## Pour aller plus loin

- Mettre `DUREE_MAX` à 120 pour des durées allant jusqu'à deux minutes.
- Prévenir avant l'extinction : dans `montrer()`, passer l'anneau au rouge quand il reste moins de 5 secondes.
