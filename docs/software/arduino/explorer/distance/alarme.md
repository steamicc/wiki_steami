---
title: Une alarme de proximité
sidebar_position: 3
description: 'Le buzzer sonne quand un objet est à 3 cm ou moins.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Une alarme de proximité

Ce croquis transforme la carte en alarme : le buzzer sonne quand un objet est à 3 cm ou moins du capteur de distance, et se tait quand l'objet s'éloigne.

**Matériel** : la carte seule.

**Ce qu'on observe** : la console affiche les distances mesurées, sous la forme `Distance : 87 mm`. Quand un doigt s'approche du capteur et que la distance lue tombe à 30 mm ou moins, le buzzer sonne ; il se tait dès qu'elle remonte au-dessus.

```cpp file=.external/arduino-steami-sample/examples/vl53l1x/proximity-alert/proximity-alert.ino

```

**Comment ça marche** : à chaque nouvelle mesure, le programme compare la distance à un seuil, `ALARM_THRESHOLD_MM` (sonne si `distance <= 30`), et décide en tout ou rien : son continu ou silence. `tone(SPEAKER, ALARM_TONE_HZ)`, sans durée, fait sonner le buzzer jusqu'au `noTone()` suivant (voir [Jouer un son](/docs/software/arduino/apprendre/premiers-programmes/son)).

Attention, ce seuil est très près du capteur : ST ne garantit ses mesures qu'à partir de 4 cm environ, et dans les tout premiers centimètres la distance lue peut être fausse, donc l'alarme peut ne pas sonner ou se couper.

La condition `distance > 0` traite `0` comme une absence de mesure. Ici, `distanceMm()` n'est appelée qu'après `dataReady()` : l'attente du pilote ne peut pas expirer, et un `0` lu à ce moment vient d'une mesure que le capteur déclare non valable, par exemple quand rien n'est à portée.

<EssayerExemple id="vl53l1x/proximity-alert" source="sample" />

**Différence avec MicroPython** : le programme MicroPython de la page [Une alarme de proximité](/docs/software/micropython/explorer/distance/alarme) sonne plus tôt, à moins de 20 cm, et le son devient plus aigu quand l'objet s'approche.

**Voir aussi** : [Mesurer la distance](/docs/software/arduino/explorer/distance/mesurer).
