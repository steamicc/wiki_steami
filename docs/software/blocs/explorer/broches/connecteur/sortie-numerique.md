---
title: 'Sortie numérique'
sidebar_position: 1
description: 'Mettre une broche à 0 ou à 3,3 V.'
---

# Sortie numérique

Une sortie numérique met une broche à 3,3 V ou à 0 V : de quoi allumer une LED. Ce programme fait clignoter dix fois une LED branchée sur P0.

**Montage** : une LED en série avec une résistance de 220 Ω, entre P0 (patte longue) et GND.

![Le connecteur de la carte STeaMi V1c et ses broches](/img/software/io/broches-v1c.webp)

<Blocs sample="io/sortie-numerique" alt="Programme en blocs : au démarrage, essayer de répéter 10 fois : écrire l'état HAUT sur la broche numérique P0, attendre 250 millisecondes, écrire l'état BAS, attendre 250 millisecondes ; dans tous les cas écrire l'état BAS sur P0" />

**écrire l'état HAUT (1)** met la broche à 3,3 V, **BAS (0)** à 0 V. **dans tous les cas** éteint la LED à la fin, même si le programme est interrompu.

Une broche ne fournit que quelques milliampères. Une LED avec sa résistance, oui ; un moteur ou un relais, non : passer par un transistor ou une carte de puissance.

**Aller plus loin** : [Un premier circuit](/docs/software/blocs/apprendre/montages/premier-circuit).
