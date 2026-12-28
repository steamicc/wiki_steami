---
title: 'Arrosage automatique'
sidebar_label: 'Arrosage automatique'
sidebar_position: 35
description: 'Démo Jacdac sur la carte STeaMi en MicroPython : une petite pompe arrose une plante par petites doses quand la terre est trop sèche.'
---

<!-- cspell:ignore Jacdac jacdac KittenBot Haptic -->

# Arrosage automatique

![Un personnage verse quelques gouttes avec une tasse sur une plante assoiffée ; un autre apporte un seau d'eau](/img/software/jacdac/demo-arrosage-banniere.webp)

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](../index.md#installer) d'abord.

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

Seule la lame du capteur va dans la terre : garder les composants et la carte au sec.

:::danger Jamais le secteur

Le contact du relais accepte 5 V et 1 A au plus, selon KittenBot. Ne jamais y brancher un appareil relié à une prise électrique.

:::

:::warning Ne pas laisser sans surveillance

Si la carte s'arrête pendant une dose, le contact peut rester fermé et la pompe continuer. Prendre une petite réserve, qui ne puisse rien inonder, et couper l'alimentation de la pompe avant d'arrêter la carte ou de la reprogrammer.

:::

## Montage

:::warning Module Power obligatoire

Le connecteur de la carte ne fournit pas assez de courant pour un relais. Brancher le module Power sur la chaîne Jacdac, et son chargeur sur une prise, avant de lancer le programme (voir [Alimentation](../index.md#alimentation)). Si le module Power manque, le message `J05` s'affiche dans la console.

:::

[![La carte, le capteur d'humidité, le bouton rotatif, l'anneau de LED, le relais et le module Power sont sur un même câble. Un fil de la pompe passe par le relais, l'autre va directement à la pile. Terre sèche : la pompe tourne 3 secondes, puis attend 20 secondes, et recommence si la terre est encore sèche. Après cinq doses sans effet, l'écran affiche « Réserve vide ? »](/img/diagrams/jacdac-arrosage.svg)](pathname:///img/diagrams/jacdac-arrosage.svg)

1. Brancher les cinq modules sur le connecteur Jacdac de la carte, dans n'importe quel ordre, et le chargeur sur le module Power.
2. Laisser la pile débranchée. Relier un fil de la pompe à une vis du bornier vert du relais, et l'autre vis à la pile. Relier le second fil de la pompe directement à la pile.
3. Planter la lame du capteur dans la terre du pot.
4. Placer la pompe dans la réserve et le bout du tuyau au-dessus de la terre, plus haut que l'eau de la réserve. Sinon, l'eau peut continuer à couler quand la pompe s'arrête.
5. Poser la carte, les modules et la pile plus haut que l'eau et à l'écart.

## Essayer

1. Lancer le programme, la pile toujours débranchée. L'écran affiche l'humidité et « Seuil 30 % ». Si la terre est déjà plus sèche, une dose commence aussitôt : attendre la fin de la pause.
2. Tourner le bouton rotatif : le seuil change de 2 % par cran. Le régler au-dessus de l'humidité. L'anneau devient orange, le relais fait un clic et l'écran affiche « Pompe en marche », puis « Pause » 3 secondes plus tard.
3. Régler le seuil au-dessous de l'humidité. L'anneau devient bleu et, à la fin de la pause, l'écran affiche « Pompe arrêtée ».
4. Brancher la pile de la pompe, puis remonter le seuil : l'eau coule pendant 3 secondes. Vérifier qu'elle tombe bien dans le pot.
5. Si l'écran affiche « Réserve vide ? », vérifier l'eau et le tuyau avant d'appuyer sur le bouton rotatif : la pompe repart aussitôt si la terre est encore sèche.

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
