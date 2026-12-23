---
title: 'Une alarme de proximité'
sidebar_position: 3
description: 'Le buzzer sonne à moins de 20 cm, de plus en plus aigu.'
---

# Une alarme de proximité

Le buzzer sonne quand un objet est à moins de 20 cm du capteur de distance, et le son devient plus aigu quand il s'approche. La console écrit chaque mesure.

<Blocs sample="vl53l1x/proximity-alert" alt="Programme en blocs : au démarrage, essayer de répéter tant que vrai : affecter à distance la distance du VL53L1X en mm, l'écrire dans la console ; si distance > 0 et distance < 200 alors jouer 1500 - 5 × distance Hz pendant 0 ms, sinon arrêter le son ; attendre 50 millisecondes ; dans tous les cas arrêter le son" />

La hauteur du son vaut **1500 − 5 × distance** hertz : 1000 Hz à 100 mm, un peu plus de 500 Hz à 200 mm. Avec **pendant 0 ms**, le son dure jusqu'au bloc suivant qui le change ou l'arrête.

La distance vaut -1 quand rien n'est devant le capteur : sans la condition **distance > 0**, l'alarme sonnerait dans une pièce vide.

Le bloc **essayer … dans tous les cas** coupe le son quand le programme s'arrête.

**En faire un projet** : [Radar de recul](/docs/software/blocs/projets/instruments/parking-sensor).
