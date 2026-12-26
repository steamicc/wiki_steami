---
title: 'Une alarme de proximité'
sidebar_position: 3
description: 'Le buzzer sonne à moins de 20 cm, de plus en plus aigu.'
---

# Une alarme de proximité

![Un personnage approche d'un bocal de biscuits à pas de loup ; un gardien siffle pour l'arrêter](/img/software/explorer/distance-alarme-banniere.webp)

Le buzzer sonne quand un objet est à moins de 20 cm du capteur de distance, et le son devient plus aigu quand il s'approche. La console écrit chaque mesure.

<Blocs sample="vl53l1x/proximity-alert" alt="Programme en blocs : au démarrage, essayer de répéter tant que vrai : affecter à distance la distance du VL53L1X en mm, l'écrire dans la console ; si distance > 0 et distance < 200 alors jouer 1500 - 5 × distance Hz pendant 0 ms, sinon arrêter le son ; attendre 50 millisecondes ; dans tous les cas arrêter le son" />

## Essayer

[![Main au-dessus du capteur : à plus de 20 cm, silence ; à 15 cm, un son grave de 750 Hz ; à 5 cm, un son plus aigu de 1250 Hz](/img/diagrams/distance-alarme.svg)](pathname:///img/diagrams/distance-alarme.svg)

1. Poser la carte à plat, écran vers le haut. Le capteur est juste à droite de l'écran. Sans rien à moins de 20 cm, le buzzer se tait et la console écrit les distances mesurées.
2. Placer une main à environ 15 cm : le buzzer sonne en continu, et la console écrit par exemple `Distance : 150 mm`.
3. Descendre la main jusqu'à 5 cm environ : le son devient de plus en plus aigu.
4. Remonter la main au-dessus de 20 cm : le son s'arrête.

## Comment ça marche

La hauteur du son vaut **1500 − 5 × distance** hertz : 1000 Hz à 100 mm, un peu plus de 500 Hz à 200 mm. Avec **pendant 0 ms**, le son dure jusqu'au bloc suivant qui le change ou l'arrête.

La distance vaut -1 quand rien n'est devant le capteur : sans la condition **distance > 0**, l'alarme sonnerait dans une pièce vide.

Le bloc **essayer … dans tous les cas** coupe le son quand le programme s'arrête.

**En faire un projet** : [Radar de recul](/docs/software/blocs/projets/instruments/parking-sensor).
