---
title: "Minuterie d'escalier"
sidebar_label: "Minuterie d'escalier"
sidebar_position: 34
description: "Démo Jacdac sur la carte STeaMi en MicroPython : un relais allume une lampe pour une durée réglable, sauf s'il fait jour."
---

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall Keycap Duree duree eclairer -->

# Minuterie d'escalier

![Un personnage tourne un minuteur ; un autre lit à la lumière d'une lanterne](/img/software/jacdac/demo-minuterie-banniere.webp)

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](../index.md#installer) d'abord.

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

## Montage

:::danger Jamais de lampe du secteur

Le relais accepte 5 V et 1 A au plus. Ne jamais y brancher une lampe du secteur, ni rien qui se branche sur une prise : il y a un risque de mort par électrocution. Utiliser une petite lampe avec sa pile.

:::

:::warning Module Power obligatoire

Le connecteur de la carte ne fournit pas assez de courant pour le relais. Brancher le module Power sur la chaîne Jacdac, et son chargeur sur une prise, avant de lancer le programme (voir [Alimentation](../index.md#alimentation)). Si le module Power manque, le message `J05` s'affiche dans la console.

:::

[![La carte, le bouton carré, le curseur, le capteur de lumière, l'anneau de LED, le relais et le module Power sont sur un même câble. La lampe et sa pile sont branchées sur le relais. Un appui allume la lampe et les 8 LED ; à la moitié du temps, il en reste 4 ; le temps écoulé, tout s'éteint. S'il fait déjà jour, la lampe reste éteinte](/img/diagrams/jacdac-minuterie.svg)](pathname:///img/diagrams/jacdac-minuterie.svg)

1. Brancher les six modules sur le connecteur Jacdac de la carte, dans n'importe quel ordre.
2. Relier directement une borne de la pile à la lampe.
3. Faire passer l'autre fil de la lampe par le relais : le relais laisse passer le courant quand il se ferme, et le coupe quand il s'ouvre.
4. Brancher le chargeur sur le module Power.

## Essayer

1. Régler la durée avec le curseur : l'écran l'affiche, en secondes.
2. Cacher le capteur de lumière avec la main, pour imiter la nuit, et appuyer sur le bouton carré : la lampe s'allume.
3. Regarder l'anneau : ses 8 LED s'éteignent une à une. L'écran compte les secondes.
4. Appuyer de nouveau avant la fin : le temps repart, avec la durée que montre le curseur à ce moment.
5. Attendre la fin : la lampe et l'anneau s'éteignent.
6. Laisser le capteur en pleine lumière et appuyer : l'écran affiche « JOUR », la lampe reste éteinte.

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
