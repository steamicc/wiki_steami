---
title: Montre
sidebar_position: 6
description: "Dessiner une montre à aiguilles sur l'écran."
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Montre

```python file=.external/micropython-steami-sample/examples/ecran/montre/main.py

```

**Dossier** : <LienSample id="ecran/montre" />.

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : un cadran avec 12, 3, 6 et 9, les aiguilles grises à 14 h 30](/img/software/micropython/jumelles/ecran-montre-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : un cadran avec 12, 3, 6 et 9, les aiguilles à 14 h 30](/img/software/micropython/jumelles/ecran-montre-v1c.webp)

</Release>
</ReleaseTabs>

`watch(heures, minutes, secondes)` dessine une montre à aiguilles : un cadran à douze graduations, les chiffres 12, 3, 6 et 9, les aiguilles des heures et des minutes et une trotteuse. Ce programme part d'une heure écrite à la main et compte les secondes depuis son démarrage. L'exemple [watch.py](../../../reference/exemples/steami-board/ecran/montre.md) lit à la place l'horloge interne de la carte (`machine.RTC`), qui doit avoir été mise à l'heure.
