---
title: Une alarme de proximité
sidebar_position: 3
description: 'Le buzzer sonne à moins de 20 cm, de plus en plus aigu quand l’objet s’approche.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Une alarme de proximité

![Un personnage approche d'un bocal de biscuits à pas de loup ; un gardien siffle pour l'arrêter](/img/software/explorer/distance-alarme-banniere.webp)

Ce croquis transforme la carte en alarme : le buzzer sonne quand un objet est à moins de 20 cm du capteur de distance, et le son devient plus aigu quand l'objet s'approche.

**Matériel** : la carte seule.

```cpp file=.external/arduino-steami-sample/examples/vl53l1x/proximity-alert/proximity-alert.ino

```

<EssayerExemple id="vl53l1x/proximity-alert" source="sample" />

## Essayer

[![Main au-dessus du capteur : à plus de 20 cm, silence ; à 15 cm, un son grave de 750 Hz ; à 5 cm, un son plus aigu de 1250 Hz](/img/diagrams/distance-alarme.svg)](pathname:///img/diagrams/distance-alarme.svg)

1. Poser la carte à plat, écran vers le haut. Le capteur est juste à droite de l'écran. Sans rien à moins de 20 cm, le buzzer se tait et le moniteur série écrit les distances mesurées.
2. Placer une main à environ 15 cm : le buzzer sonne en continu, et le moniteur série écrit par exemple `Distance : 150 mm`.
3. Descendre la main jusqu'à 5 cm environ : le son devient de plus en plus aigu.
4. Remonter la main au-dessus de 20 cm : le son s'arrête.

## Comment ça marche

À chaque nouvelle mesure, le croquis compare la distance au seuil `ALARM_THRESHOLD_MM`, 200 mm. En dessous, la fréquence du son vaut `1500 - 5 × distance` hertz : 1000 Hz à 100 mm, 505 Hz à 199 mm. `tone(SPEAKER, fréquence)`, sans durée, fait sonner le buzzer jusqu'au `tone()` ou au `noTone()` suivant (voir [Jouer un son](/docs/software/arduino/apprendre/premiers-programmes/son)) : chaque mesure change la hauteur du son.

Attention aux distances très courtes : ST ne garantit ses mesures qu'à partir de 4 cm environ.

La condition `distance > 0` traite `0` comme une absence de mesure. Ici, `distanceMm()` n'est appelée qu'après `dataReady()` : l'attente du pilote ne peut pas expirer, et un `0` lu à ce moment vient d'une mesure que le capteur déclare non valable, par exemple quand rien n'est à portée.

**Voir aussi** : [Mesurer la distance](/docs/software/arduino/explorer/distance/mesurer) et le même programme [en MicroPython](/docs/software/micropython/explorer/distance/alarme).
