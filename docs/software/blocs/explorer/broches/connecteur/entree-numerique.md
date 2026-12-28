---
title: 'Entrée numérique'
sidebar_position: 2
description: 'Lire un contact branché sur une broche.'
---

# Entrée numérique

![Un pont levé arrête un personnage ; le même pont baissé le laisse passer](/img/software/explorer/broches-entree-numerique-banniere.webp)

Une entrée numérique lit 0 ou 1 : de quoi savoir si un contact est fermé. Ce programme surveille P1 pendant 15 secondes et écrit chaque changement dans la console.

![Le connecteur de la carte STeaMi V1c et ses broches](/img/software/io/broches-v1c.webp)

<Blocs sample="io/entree-numerique" alt="Programme en blocs : au démarrage, écrire Relier P1 à GND, pendant 15 secondes ; donner à dernier une valeur qui n'est ni 0 ni 1 et noter l'heure de départ ; répéter tant que moins de 15000 millisecondes sont passées : affecter à niveau l'état de la broche P1 avec résistance de tirage ; si niveau ≠ dernier, écrire P1 relié à GND si niveau = 0, sinon P1 en l'air, puis affecter niveau à dernier ; attendre 20 millisecondes" />

## Essayer

[![Un fil part de P1 : en l'air, P1 lit 1 et le programme écrit « P1 en l'air » ; quand il touche GND, P1 lit 0 et le programme écrit « P1 relié à GND »](/img/diagrams/broches-entree-numerique.svg)](pathname:///img/diagrams/broches-entree-numerique.svg)

1. Carte débranchée (câble USB, et batterie si elle est branchée), accrocher un fil à pince crocodile à l'anneau P1. Laisser l'autre bout en l'air, puis brancher la carte.
2. Lancer le programme : la console écrit `Relier P1 à GND, pendant 15 secondes`, puis `P1 en l'air`.
3. Toucher l'anneau GND avec l'autre bout du fil : la ligne `P1 relié à GND` s'écrit. Ne pas toucher en même temps l'anneau 3V, juste à côté : relier 3V et GND met la carte en court-circuit.
4. Garder le contact : rien de plus ne s'écrit. Retirer le fil : `P1 en l'air` s'écrit de nouveau.
5. Après 15 secondes, le programme s'arrête. Le relancer pour recommencer.

## Comment ça marche

La **résistance de tirage** relie doucement la broche à 3,3 V. En l'air, elle lit donc 1 ; reliée à la masse, 0. Sans elle, une broche en l'air donne n'importe quoi.

<MakeCode>

Le bloc **tirer la broche P1 vers 3V3**, au début du programme, met cette résistance en service. **état de la broche P1** lit ensuite 0 ou 1.

</MakeCode>

`dernier` garde l'état précédent. Le programme n'écrit que quand l'état **change**, au lieu de cinquante lignes par seconde.
