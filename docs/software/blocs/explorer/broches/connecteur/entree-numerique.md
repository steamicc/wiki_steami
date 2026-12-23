---
title: 'Entrée numérique'
sidebar_position: 2
description: 'Lire un contact branché sur une broche.'
---

# Entrée numérique

Une entrée numérique lit 0 ou 1 : de quoi savoir si un contact est fermé. Ce programme surveille P1 pendant 15 secondes et écrit chaque changement dans la console.

**Montage** : un fil à pince crocodile sur P1, à toucher au pad GND.

![Le connecteur de la carte STeaMi V1c et ses broches](/img/software/io/broches-v1c.webp)

<Blocs sample="io/entree-numerique" alt="Programme en blocs : au démarrage, écrire Relier P1 à GND, pendant 15 secondes ; affecter à dernier la valeur nul et noter l'heure de départ ; répéter tant que moins de 15000 millisecondes sont passées : affecter à niveau l'état de la broche P1 avec résistance de tirage ; si niveau ≠ dernier, écrire P1 relié à GND si niveau = 0, sinon P1 en l'air, puis affecter niveau à dernier ; attendre 20 millisecondes" />

La **résistance de tirage** relie doucement la broche à 3,3 V. En l'air, elle lit donc 1 ; reliée à la masse, 0. Sans elle, une broche en l'air donne n'importe quoi.

`dernier` garde l'état précédent. Le programme n'écrit que quand l'état **change**, au lieu de cinquante lignes par seconde.
