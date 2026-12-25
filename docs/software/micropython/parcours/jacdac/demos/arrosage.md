---
title: 'Arrosage automatique'
sidebar_label: 'Arrosage automatique'
sidebar_position: 35
description: 'Démo Jacdac sur la carte STeaMi en MicroPython : une petite pompe arrose une plante par petites doses quand la terre est trop sèche.'
---

<!-- cspell:ignore Jacdac jacdac KittenBot Haptic -->

# Arrosage automatique

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac`, qui n'est pas dans le firmware. Le bouton **Essayer sur la carte** l'installe la première fois, en quelques secondes. Avec mpremote ou Thonny, l'[installer](../index.md#installer) d'abord.

:::

Quand la terre devient trop sèche, une petite pompe arrose la plante pendant 3 secondes. Le programme attend ensuite 20 secondes, le temps que l'eau descende, puis recommence si la terre est encore sèche. La molette règle le seuil, de 30 % au départ. L'anneau montre l'humidité, en bleu, ou en orange sous le seuil.

Après cinq doses sans effet, la réserve est sans doute vide : la pompe s'arrête, l'anneau devient rouge et l'écran demande « Réserve vide ? ». Remplir la réserve, puis appuyer sur la molette.

<video src="/img/software/jacdac/arrosage.webm" poster="/img/software/jacdac/arrosage.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules simulés : la terre sèche, le relais se ferme, la plante est arrosée puis se redresse, et l'anneau repasse de l'orange au bleu"></video>

:::note Essayé avec des modules simulés

Les essais avec les vrais modules restent à faire : des réglages peuvent encore changer.

:::

## Matériel

- [capteur d'humidité du sol](../humidite-sol.md) (Moisture Sensor) ;
- [bouton rotatif](../boutons.md) (Dial Button) ;
- [anneau de LED](../anneau.md) (LED Lights) ;
- [relais](../relais.md) (Relay) ;
- [module Power](../power.md) avec son chargeur ;
- une petite pompe de 5 V et 1 A au plus, avec sa propre pile ou alimentation ;
- une réserve d'eau et une plante en pot.

Un des deux fils de la pompe passe par le contact du relais. Seule la lame du capteur va dans la terre : garder les composants et la carte au sec.

:::danger Jamais le secteur

Le contact du relais accepte 5 V et 1 A au plus, selon KittenBot. Ne jamais y brancher un appareil relié à une prise électrique.

:::

:::warning Ne pas laisser sans surveillance

Si la carte s'arrête pendant une dose, le contact peut rester fermé et la pompe continuer. Prendre une petite réserve, qui ne puisse rien inonder, et couper l'alimentation de la pompe avant d'arrêter la carte ou de la reprogrammer.

:::

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-arrosage/main.py

```

**Dossier** : <LienSample id="communication/jacdac-arrosage" />.

## Comment ça marche

- `decider()` choisit la suite : repos, dose, pause ou alerte. La pompe ne tourne que pendant une dose.
- La pause (`DUREE_PAUSE`) évite de noyer la plante : l'eau met du temps à atteindre le capteur.
- Une dose compte comme utile si l'humidité a gagné 3 points (`PROGRES`). Après cinq doses sans progrès (`DOSES_MAX`), le programme passe en alerte.
- Un module débranché arrête la pompe, et l'écran donne son nom.
- Un relais qui redémarre ouvre son contact. Le programme compare donc son état à l'état voulu à chaque tour, et renvoie l'ordre si besoin.
- Le bloc `finally` ouvre le contact et éteint l'anneau quand le programme s'arrête.

## Pour aller plus loin

- Mettre `DUREE_DOSE` à 1000 pour un petit pot.
- Mesurer combien de points gagne la terre après une dose, puis ajuster `PROGRES`.
