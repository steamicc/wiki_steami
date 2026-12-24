---
title: Titre, valeur et barre
sidebar_position: 1
description: 'Afficher une mesure avec un titre, son unité et une barre.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import EssayerExemple from '@site/src/components/EssayerExemple';

# Titre, valeur et barre

Ce croquis affiche la distance mesurée : le titre « Distance » en haut, la valeur en millimètres au centre et une barre pleine à 500 mm. Dans `setup()`, `ecran.begin()` vient avant `distance.begin()` : c'est lui qui réserve l'image de l'écran, qui prend beaucoup de mémoire.

```cpp file=.external/arduino-steami-sample/examples/ecran/titre-valeur-barre/titre-valeur-barre.ino

```

<EssayerExemple id="ecran/titre-valeur-barre" source="sample" />

**À l'écran**, avec un objet à environ 120 mm :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : Distance en titre, 123 mm au centre, une barre remplie au quart en bas](/img/software/blocs/ecran-titre-valeur-barre-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Distance en titre, 117 mm au centre, une barre remplie au quart en bas](/img/software/blocs/ecran-titre-valeur-barre-v1c.webp)

</Release>
</ReleaseTabs>

Le croquis lit le capteur une seule fois par tour de `loop()` : la valeur et la barre viennent de la même mesure.
