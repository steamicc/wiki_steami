---
title: Montre
sidebar_position: 6
description: "Dessiner une montre à aiguilles sur l'écran."
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import EssayerExemple from '@site/src/components/EssayerExemple';

# Montre

```cpp file=.external/arduino-steami-sample/examples/ecran/montre/montre.ino

```

<EssayerExemple id="ecran/montre" source="sample" />

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : un cadran avec 12, 3, 6 et 9 et ses trois aiguilles](/img/software/arduino/jumelles/ecran-montre-v1c.webp)

</Release>
</ReleaseTabs>

`watch(h, m, s)` dessine une montre à aiguilles : un cadran à douze graduations, les chiffres 12, 3, 6 et 9, les aiguilles des heures et des minutes, gris clair par défaut, et une trotteuse grise. Les heures vont de 0 à 23, les minutes et les secondes de 0 à 59. La carte n'a pas d'horloge qui garde l'heure : le programme part d'une heure écrite à la main et compte les secondes avec `millis()`, depuis le démarrage de la carte. Exemple à essayer : [ScreenWatch](../../../reference/exemples/steami-board/ecran/montre.md).
