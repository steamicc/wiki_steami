---
title: "Trésor à l'aveugle"
sidebar_label: "Trésor à l'aveugle"
sidebar_position: 31
description: "Démo Jacdac sur la carte STeaMi en MicroPython : un capteur d'aimant et un vibreur pour chercher un trésor les yeux fermés."
---

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall Keycap -->

# Trésor à l'aveugle

![Un personnage aux yeux bandés promène un détecteur sur le sable, tout près d'un coffre à moitié enfoui](/img/software/jacdac/demo-tresor-aveugle-banniere.webp)

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](../index.md#installer) d'abord.

:::

Un joueur cache un aimant sous l'un de plusieurs gobelets. Le chercheur ferme les yeux, tient le vibreur dans une main et promène le capteur d'aimant avec l'autre. Plus l'aimant est proche, plus les vibrations sont fortes et rapprochées. Une longue vibration annonce le trésor, et l'écran montre la force du champ aux spectateurs.

<video src="/img/software/jacdac/tresor-aveugle.webm" poster="/img/software/jacdac/tresor-aveugle.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules simulés : le capteur s'approche de l'aimant, la jauge monte, les vibrations se rapprochent, puis l'écran annonce le trésor"></video>

## Matériel

- [capteur d'aimant](../aimant.md) (Magnet Sensor) ;
- [vibreur](../vibreur.md) (Haptic Output) ;
- [bouton carré](../boutons.md) (Keycap Button) ;
- un aimant et quelques gobelets opaques.

## Montage

[![La carte, le capteur d'aimant, le vibreur et le bouton carré sont sur un même câble. Capteur loin de l'aimant : vibrations espacées et faibles. Plus près : vibrations rapprochées et fortes. Au-dessus : une longue vibration, le trésor est trouvé](/img/diagrams/jacdac-tresor-aveugle.svg)](pathname:///img/diagrams/jacdac-tresor-aveugle.svg)

1. Brancher les trois modules sur le connecteur Jacdac de la carte, dans n'importe quel ordre.
2. Garder assez de câble pour promener le capteur d'aimant au-dessus des gobelets.
3. Poser les gobelets à l'envers sur une table, espacés d'une main.

## Jouer

1. Le chercheur ferme les yeux et prend le vibreur dans une main, le capteur d'aimant dans l'autre.
2. L'autre joueur cache l'aimant sous un gobelet.
3. Passer lentement le capteur au-dessus des gobelets. Aucune vibration : l'aimant est trop loin. Des vibrations plus fortes et plus rapprochées : il est tout près.
4. À partir de 80 %, une longue vibration de 1,5 seconde annonce le trésor. L'écran affiche « Trouvé ! Appuyer ».
5. Éloigner le capteur de l'aimant, puis appuyer sur le bouton carré : une nouvelle chasse commence. Si le capteur reste près de l'aimant, le trésor est trouvé tout de suite.

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-tresor-aveugle/main.py

```

**Dossier** : <LienSample id="communication/jacdac-tresor-aveugle" />.

## Comment ça marche

- `strength()` donne la force du champ, en pourcentage. En dessous d'environ 12 %, elle vaut 0 et le vibreur se tait. Capteur débranché, la mesure vaut `nan`, que `chercher()` remplace par 0.
- Au-dessus de 0, `vibrate()` lance une vibration de 80 ms. Sa force, `40 + force * 60 // 100` en pourcentage, augmente près de l'aimant, et l'attente avant la suivante, `1000 - force * 10` en millisecondes, raccourcit.
- À partir de `TROUVE`, soit 80 %, `chercher()` se termine et une vibration de 1,5 s commence.
- La jauge de `gauge()` n'est redessinée que si la force change de tranche de 5 %.
- Un premier appel à `was_pressed()` oublie un appui fait pendant la chasse. Le bloc `finally` arrête la vibration quand le programme s'arrête.

## Pour aller plus loin

- Baisser `TROUVE` à 60 pour que le trésor soit annoncé de plus loin.
- Remplacer la force de la vibration par une valeur fixe, 70 par exemple : seul le rythme guide alors le chercheur.
