---
title: 'Sortie numérique'
sidebar_position: 1
description: 'Mettre une broche à 0 ou à 3,3 V.'
---

# Sortie numérique

![Un interrupteur levé allume une ampoule ; un autre, baissé, laisse la sienne éteinte](/img/software/explorer/broches-sortie-numerique-banniere.webp)

Une sortie numérique met une broche à 3,3 V ou à 0 V : de quoi allumer une LED. Ce programme fait clignoter dix fois une LED branchée sur P0.

![Le connecteur de la carte STeaMi V1c et ses broches](/img/software/io/broches-v1c.webp)

<Blocs sample="io/sortie-numerique" alt="Programme en blocs : au démarrage, essayer de répéter 10 fois : écrire l'état HAUT sur la broche numérique P0, attendre 250 millisecondes, écrire l'état BAS, attendre 250 millisecondes ; dans tous les cas écrire l'état BAS sur P0" />

## Essayer

[![Une LED et une résistance de 220 Ω en série entre P0 et GND, patte longue du côté de P0 ; P0 à 3,3 V, la LED s'allume 250 ms, P0 à 0 V, elle s'éteint 250 ms, 10 fois de suite](/img/diagrams/broches-sortie-numerique.svg)](pathname:///img/diagrams/broches-sortie-numerique.svg)

1. Carte débranchée (câble USB, et batterie si elle est branchée), relier la patte **longue** de la LED (anode) à P0. Placer une résistance de 220 Ω entre la patte **courte** (cathode) et GND.
2. Vérifier le montage, brancher la carte, puis lancer le programme : la LED clignote 10 fois, 250 ms allumée, 250 ms éteinte.
3. Regarder la fin : après le dixième clignotement, la LED reste éteinte.
4. Débrancher la carte, retourner la LED, puis recommencer : la LED reste éteinte, car elle ne laisse passer le courant que dans un sens.

## Comment ça marche

**écrire l'état HAUT (1)** met la broche à 3,3 V, **BAS (0)** à 0 V. **dans tous les cas** éteint la LED à la fin, même si le programme est interrompu.

Une broche ne fournit que quelques milliampères. Une LED avec sa résistance, oui ; un moteur ou un relais, non : passer par un transistor ou une carte de puissance.

**Aller plus loin** : [Un premier circuit](/docs/software/blocs/apprendre/montages/premier-circuit).
