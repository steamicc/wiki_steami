---
title: "Trésor à l'aveugle"
sidebar_label: "Trésor à l'aveugle"
sidebar_position: 31
description: "Démo Jacdac sur la carte STeaMi en Arduino : un capteur d'aimant et un vibreur pour chercher un trésor les yeux fermés."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall Keycap -->

# Trésor à l'aveugle

Un joueur cache un aimant sous l'un de plusieurs gobelets. Le chercheur ferme les yeux, tient le vibreur dans une main et promène le capteur d'aimant avec l'autre. Plus l'aimant est proche, plus les vibrations sont fortes et rapprochées. Une longue vibration annonce le trésor, et l'écran montre la force du champ aux spectateurs.

<video src="/img/software/jacdac/tresor-aveugle.webm" poster="/img/software/jacdac/tresor-aveugle.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules simulés : le capteur s'approche de l'aimant, la jauge monte, les vibrations se rapprochent, puis l'écran annonce le trésor"></video>

## Matériel

- [capteur d'aimant](../aimant.md) (Magnet Sensor) ;
- [vibreur](../vibreur.md) (Haptic Output) ;
- [bouton carré](../boutons.md) (Keycap Button) ;
- un aimant et quelques gobelets opaques.

Quand le trésor est trouvé, éloigner le capteur de l'aimant, puis appuyer sur le bouton carré pour relancer une chasse.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/communication/jacdac-tresor-aveugle/jacdac-tresor-aveugle.ino

```

<EssayerExemple id="communication/jacdac-tresor-aveugle" source="sample" />

## Comment ça marche

- `strength()` donne la force du champ, en pourcentage. En dessous d'environ 12 %, elle vaut 0 et le vibreur se tait. Capteur débranché, la mesure vaut `NAN`, que `chercher()` remplace par 0.
- Au-dessus de 0, `vibrate()` lance une vibration de 80 ms. Sa force, `40 + force * 60 / 100` en pourcentage, augmente près de l'aimant, et l'attente avant la suivante, `1000 - force * 10` en millisecondes, raccourcit.
- À partir de `TROUVE`, soit 80 %, `chercher()` se termine et une vibration de 1,5 s commence.
- La jauge de `gauge()` n'est redessinée que si la force change de tranche de 5 %.
- Un premier appel à `wasPressed()` oublie un appui fait pendant la chasse.

## Pour aller plus loin

- Baisser `TROUVE` à 60 pour que le trésor soit annoncé de plus loin.
- Remplacer la force de la vibration par une valeur fixe, 70 par exemple : seul le rythme guide alors le chercheur.
