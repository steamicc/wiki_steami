---
title: "L'œuf à porter"
sidebar_label: "L'œuf à porter"
sidebar_position: 30
description: 'Démo Jacdac sur la carte STeaMi en Arduino : porter un accéléromètre dans une cuillère pendant 30 secondes sans le secouer.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall -->

# L'œuf à porter

Porter le module accéléromètre comme un œuf dans une cuillère, pendant 30 secondes, sans le secouer. L'œuf a 8 points de solidité, les 8 LED vertes de l'anneau. Un petit choc en retire un, un gros choc trois, et le vibreur vibre : l'œuf se fend. S'il tombe, il est cassé tout de suite. Au bout des 30 secondes, l'œuf est sauvé. Secouer le module lance la partie suivante.

<video src="/img/software/jacdac/oeuf.webm" poster="/img/software/jacdac/oeuf.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules simulés : le compte à rebours défile, des chocs fêlent l'œuf et éteignent des LED vertes de l'anneau, puis une chute le casse et l'écran affiche CASSÉ"></video>

## Matériel

- [accéléromètre](../accelerometre.md) (Accelerometer) ;
- [anneau de LED](../anneau.md) (RGB Ring) ;
- [vibreur](../vibreur.md) (Haptic Output) ;
- une grande cuillère.

Tenir la carte dans l'autre main.

:::warning Rattraper le module

Le jeu se joue avec le module au bout d'une cuillère : le rattraper s'il tombe.

:::

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/communication/jacdac-oeuf/jacdac-oeuf.ino

```

<EssayerExemple id="communication/jacdac-oeuf" source="sample" />

## Comment ça marche

- `strength()` donne la force mesurée, 1 g au repos. L'écart avec 1 est le choc : au-delà de 0,4 g (`PETIT`), un point perdu ; au-delà de 1 g (`GROS`), trois.
- `wasGesture(JacdacGesture::FREEFALL)` signale une chute libre : tous les points sont perdus.
- Après un choc, une pause de 400 ms évite de le compter plusieurs fois. La vibration dure d'autant plus longtemps que la perte est grande.
- `montrer()` allume en vert une LED par point restant.
- `wasGesture(JacdacGesture::SHAKE)` attend la secousse qui relance le jeu. Juste avant, un autre appel oublie une secousse faite pendant la partie.

## Pour aller plus loin

- Mettre `PETIT` à 0.2 pour un jeu plus difficile.
- Mettre `DUREE_S` à 60 et tracer un parcours avec des obstacles à contourner.
