---
title: 'Un radar de recul'
sidebar_position: 11
description: 'Des bips de plus en plus rapprochés.'
---

# Un radar de recul

Comme dans une voiture qui recule, le buzzer bipe de plus en plus vite quand un obstacle s'approche. Il se tait au-delà de 20 cm.

![L'écran rond d'une jauge de distance](/img/software/micropython/projets/radar-screen.webp)

<Blocs sample="vl53l1x/parking-sensor" alt="Programme en blocs : au démarrage, essayer de répéter tant que vrai : affecter à distance la distance du VL53L1X en mm ; si distance > 0 et distance < 200, l'écrire dans la console, jouer 1600 Hz pendant 20 ms, attendre 20 + 3 × distance millisecondes ; sinon arrêter le son et attendre 50 millisecondes ; dans tous les cas arrêter le son" />

L'attente entre deux bips suit la distance : **20 + 3 × distance** millisecondes. À 19 cm, elle dépasse une demi-seconde ; à 1 cm, les bips se touchent presque.

Un obstacle à 0 mm n'existe pas : le capteur donne -1 quand il ne voit rien, d'où **distance > 0**.

**Défi** : faire démarrer le radar à 40 cm.

<details>
<summary>Une solution</summary>

Remplacer 200 par 400 dans la condition. L'attente s'allonge toute seule avec la distance.

</details>

**Différence avec MicroPython** : le programme en texte lit le capteur entre deux bips : il réagit plus vite. Voir la page [en MicroPython](/docs/software/micropython/projets/instruments/parking-sensor).

**Pour comprendre** : [Mesurer la distance](/docs/software/blocs/explorer/distance/mesurer).
