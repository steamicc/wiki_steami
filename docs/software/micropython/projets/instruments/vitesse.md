---
title: Mesurer une vitesse sans contact
sidebar_position: 5
description: 'Deux distances et une durée donnent une vitesse.'
---

<!-- cspell:ignore activites projets -->

# Mesurer une vitesse sans contact

Poser la carte écran vers le haut et approcher la main. La carte chronomètre son passage entre deux lignes invisibles, à 60 cm puis à 20 cm. Reculer au-delà de 60 cm avant de recommencer.

![Écran rond de la carte : Vitesse, une valeur en m/s et le record](/img/software/micropython/projets/vitesse.webp)

```python file=.external/micropython-steami-sample/examples/projets/vitesse/main.py

```

La vitesse est la distance divisée par le temps : 0,4 m parcouru en 0,5 s donne 0,8 m/s. Le capteur ne fait qu'un nombre limité de mesures par seconde : plus le passage est rapide, moins le résultat est précis.

**Défi** : afficher la vitesse en km/h.

<details>
<summary>Une solution</summary>

Une heure compte 3 600 secondes et un kilomètre 1 000 mètres : il faut multiplier par 3,6. Seul l'affichage change :

```python norun
    ecran.value('{:.1f}'.format(vitesse * 3.6), unit='km/h')
    ecran.subtitle('Record {:.1f}'.format(record * 3.6), color=GREEN)
```

</details>

**Dossier** : <LienSample id="projets/vitesse" />.

**Pour comprendre** : [Mesurer la distance](/docs/software/micropython/explorer/distance/mesurer).
