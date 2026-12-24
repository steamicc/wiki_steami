---
title: Mesurer une vitesse sans contact
sidebar_position: 5
description: 'Deux distances et une durée donnent une vitesse.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Mesurer une vitesse sans contact

Poser la carte écran vers le haut et approcher la main. La carte chronomètre son passage entre deux lignes invisibles, à 60 cm puis à 20 cm. Si l'écran affiche « Reculer », un objet est déjà devant le capteur : dégager la voie.

![Écran rond de la carte : Vitesse, une valeur en m/s et le record](/img/software/micropython/projets/vitesse.webp)

```cpp file=.external/arduino-steami-sample/examples/projets/vitesse/vitesse.ino

```

<EssayerExemple id="projets/vitesse" source="sample" />

La vitesse est la distance divisée par le temps : 0,4 m parcouru en 0,5 s donne 0,8 m/s. Le capteur ne fait que cinq mesures par seconde : la valeur est approchée, surtout au-delà de 0,5 m/s, et un passage en moins de 0,35 seconde est refusé, avec le message « Trop vite ».

**Défi** : afficher la vitesse en km/h.

<details>
<summary>Une solution</summary>

Une heure compte 3 600 secondes et un kilomètre 1 000 mètres : il faut multiplier par 3,6. Seul l'affichage change, dans `afficher()` :

```cpp norun
  ecran.value(vitesse * 3.6f, "km/h");
```

Et pour le record :

```cpp norun
  int centiemes = lrintf(record * 3.6f * 100);
```

</details>

**En MicroPython** : [Mesurer une vitesse sans contact](/docs/software/micropython/projets/instruments/vitesse).

**Pour comprendre** : [Mesurer la distance](/docs/software/arduino/explorer/distance/mesurer).
