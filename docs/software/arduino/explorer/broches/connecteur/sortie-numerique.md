---
title: Sortie numérique
sidebar_position: 1
description: 'Mettre une broche à 0 ou à 3,3 V.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets numerique -->

# Sortie numérique

![Un interrupteur levé allume une ampoule ; un autre, baissé, laisse la sienne éteinte](/img/software/explorer/broches-sortie-numerique-banniere.webp)

Une sortie numérique met une broche à 3,3 V ou à 0 V : de quoi allumer une LED. Ce croquis fait clignoter dix fois une LED branchée sur P0.

`pinMode(P0, OUTPUT)` met la broche en sortie : `digitalWrite(P0, HIGH)` la met à 3,3 V, `digitalWrite(P0, LOW)` à 0 V.

```cpp file=.external/arduino-steami-sample/examples/io/sortie-numerique/sortie-numerique.ino

```

<EssayerExemple id="io/sortie-numerique" source="sample" />

## Essayer

[![Une LED et une résistance de 220 Ω en série entre P0 et GND, patte longue du côté de P0 ; P0 à 3,3 V, la LED s'allume 250 ms, P0 à 0 V, elle s'éteint 250 ms, 10 fois de suite](/img/diagrams/broches-sortie-numerique.svg)](pathname:///img/diagrams/broches-sortie-numerique.svg)

1. Carte débranchée (câble USB, et batterie si elle est branchée), relier la patte **longue** de la LED (anode) à P0. Placer une résistance de 220 Ω entre la patte **courte** (cathode) et GND.
2. Vérifier le montage, brancher la carte, puis lancer le croquis : le moniteur série écrit `La LED de P0 clignote 10 fois`, et la LED clignote, 250 ms allumée, 250 ms éteinte.
3. Regarder la fin : après le dixième clignotement, la LED reste éteinte et le moniteur série écrit `Fin`. Le bouton Reset de la carte relance le croquis.
4. Débrancher la carte, retourner la LED, puis recommencer : la LED reste éteinte, car elle ne laisse passer le courant que dans un sens.

## Comment ça marche

Une broche du microcontrôleur fournit au plus quelques milliampères : une LED avec sa résistance, oui ; un moteur ou un relais, non (passer par un transistor ou une carte de puissance).
