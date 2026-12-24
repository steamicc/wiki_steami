---
title: 'Un radar de recul'
sidebar_position: 11
description: 'Des bips de plus en plus rapprochés.'
---

# Un radar de recul

Entendre un obstacle approcher, comme avec le radar de recul d'une voiture : les bips se rapprochent en même temps que lui.

**Matériel** : la carte seule.

## Essayer

[![Au-delà de 20 cm, silence. À 15 cm, des bips espacés. À 5 cm, des bips très rapprochés](/img/diagrams/projet-radar-recul.svg)](pathname:///img/diagrams/projet-radar-recul.svg)

1. Poser la carte écran vers le haut, sans rien au-dessus.
2. Descendre lentement la main vers la carte.
3. À 20 cm, les bips commencent. Ils accélèrent quand la main s'approche.
4. Remonter la main : ils ralentissent, puis s'arrêtent.

## À l'écran

![L'écran rond d'une jauge de distance](/img/software/micropython/projets/radar-screen.webp)

La distance de l'obstacle, sur une jauge.

## Le programme

<Blocs sample="vl53l1x/parking-sensor" alt="Programme en blocs : au démarrage, essayer de répéter tant que vrai : affecter à distance la distance du VL53L1X en mm ; si distance > 0 et distance < 200, l'écrire dans la console, jouer 1600 Hz pendant 20 ms, attendre 20 + 3 × distance millisecondes ; sinon arrêter le son et attendre 50 millisecondes ; dans tous les cas arrêter le son" />

## Comprendre le programme

- **Comment la distance devient-elle un rythme ?** L'attente entre deux bips vaut **20 + 3 × distance** millisecondes. À 19 cm, soit 190 mm, elle dépasse une demi-seconde ; à 1 cm, les bips se touchent presque.
- **Pourquoi vérifier que la distance est plus grande que 0 ?** Le capteur donne -1 quand il ne voit rien. Sans cette vérification, la carte biperait dans le vide.

**Défi** : faire démarrer le radar à 40 cm.

<details>
<summary>Une solution</summary>

Remplacer 200 par 400 dans la condition. L'attente s'allonge toute seule avec la distance.

</details>

**Différence avec MicroPython** : le programme en texte continue à mesurer entre deux bips : il réagit plus vite. Voir la page [en MicroPython](/docs/software/micropython/projets/instruments/parking-sensor).

**Pour comprendre** : [Mesurer la distance](/docs/software/blocs/explorer/distance/mesurer).
