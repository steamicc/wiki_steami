---
title: Afficher une boussole
sidebar_position: 5
sidebar_label: Boussole
description: "Dessiner une rose des vents qui suit le nord, sur l'écran de la carte."
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Afficher une boussole

Ce programme dessine une rose des vents qui tourne avec la carte.

```python file=.external/micropython-steami-sample/examples/ecran/boussole/main.py

```

**Dossier** : <LienSample id="ecran/boussole" />.

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : une rose des vents à deux cercles, N en bas à gauche, E en haut à gauche, S en haut à droite et W en bas à droite, l'aiguille vers N](/img/software/micropython/jumelles/ecran-boussole-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : une rose des vents à deux cercles, N à gauche, E en haut, S à droite et W en bas, l'aiguille vers N](/img/software/micropython/jumelles/ecran-boussole-v1c.webp)

</Release>
</ReleaseTabs>

`compass(cap)` dessine une rose des vents qui remplit l'écran, avec les lettres `N`, `E`, `S` et `W` et une aiguille. Le cap est la direction vers laquelle pointe le haut de l'écran (le bord de la carte qui porte, au dos, le connecteur USB), en degrés comptés depuis le nord dans le sens des aiguilles d'une montre : 0° quand le haut de l'écran pointe vers le nord. C'est ce que donne `heading()` de `steami.Compass`. Toute la rose tourne pour que `N` et l'aiguille montrent le nord, et les lettres restent droites : à un cap de 90°, le haut de l'écran vers l'est, `N` est à gauche. `nan` dessine la rose sans aiguille.

Le cap n'est juste qu'avec une carte tenue à plat et un magnétomètre calibré. La calibration enregistrée dans la carte est appliquée d'elle-même ; sinon, `boussole.calibrate()` en fait une pendant 12 secondes, en tournant la carte dans toutes les directions. Dans ce programme, un appui sur MENU la lance : la console écrit « Calibration : tourner la carte dans tous les sens pendant 12 s », l'écran ne change plus pendant ce temps, puis « Calibration terminée ». Elle reste dans le pilote jusqu'au prochain redémarrage, sans rien écrire dans la carte. Exemple à essayer : [compass_demo.py](../../../reference/exemples/steami-board/ecran/boussole.md).
