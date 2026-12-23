---
title: Une alarme de proximité
sidebar_position: 3
description: 'Le buzzer sonne à moins de 20 cm, de plus en plus aigu quand l’objet s’approche.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Une alarme de proximité

Ce croquis transforme la carte en alarme : le buzzer sonne quand un objet est à moins de 20 cm du capteur de distance, et le son devient plus aigu quand l'objet s'approche.

**Matériel** : la carte seule.

**Ce qu'on observe** : la console affiche les distances mesurées, sous la forme `Distance : 87 mm`. Quand la main s'approche à moins de 20 cm du capteur, le buzzer sonne, et le son devient plus aigu à mesure que la main se rapproche. Il se tait dès qu'elle repasse au-delà de 20 cm.

```cpp file=.external/arduino-steami-sample/examples/vl53l1x/proximity-alert/proximity-alert.ino

```

**Comment ça marche** : à chaque nouvelle mesure, le programme compare la distance au seuil `ALARM_THRESHOLD_MM`, 200 mm. En dessous, la fréquence du son vaut `1500 - 5 × distance` hertz : 1000 Hz à 100 mm, 505 Hz à 199 mm. `tone(SPEAKER, fréquence)`, sans durée, fait sonner le buzzer jusqu'au `tone()` ou au `noTone()` suivant (voir [Jouer un son](/docs/software/arduino/apprendre/premiers-programmes/son)) : chaque mesure change la hauteur du son.

Attention aux distances très courtes : ST ne garantit ses mesures qu'à partir de 4 cm environ.

La condition `distance > 0` traite `0` comme une absence de mesure. Ici, `distanceMm()` n'est appelée qu'après `dataReady()` : l'attente du pilote ne peut pas expirer, et un `0` lu à ce moment vient d'une mesure que le capteur déclare non valable, par exemple quand rien n'est à portée.

<EssayerExemple id="vl53l1x/proximity-alert" source="sample" />

**Voir aussi** : [Mesurer la distance](/docs/software/arduino/explorer/distance/mesurer) et le même programme [en MicroPython](/docs/software/micropython/explorer/distance/alarme).
