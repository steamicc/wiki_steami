---
title: Jauge
sidebar_position: 2
description: 'Afficher une mesure sur un anneau qui se remplit.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Jauge

```python file=.external/micropython-steami-sample/examples/ecran/jauge/main.py

```

**Dossier** : <LienSample id="ecran/jauge" />.

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : Humidite en titre, une jauge en arc gris clair remplie sur le premier tiers, de 0 à 100, et 31.2 % au centre](/img/software/micropython/jumelles/ecran-jauge-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Humidité en titre, une jauge en arc remplie en bleu sur le premier quart, de 0 à 100, et 21.7 % au centre](/img/software/micropython/jumelles/ecran-jauge-v1c.webp)

</Release>
</ReleaseTabs>

`gauge(v, min_val=0, max_val=100)` trace un anneau de 270° près du bord, ouvert en bas, sur un fond gris foncé. Il se remplit depuis le bas à gauche, dans le sens des aiguilles d'une montre, en proportion de `v` entre `min_val` et `max_val`, et les deux bornes s'écrivent en petits chiffres à ses deux bouts. Une valeur hors des bornes est ramenée à la plus proche, et `nan` laisse l'anneau vide. `arc_width` règle l'épaisseur de l'anneau, en pixels réels.

`gauge()` n'écrit ni la valeur ni son unité : appeler `value()` et `title()` après lui, pour que le texte passe par-dessus l'anneau. L'exemple [gauge_demo.py](../../../reference/exemples/steami-board/ecran/jauge.md) change la couleur et l'épaisseur de la jauge selon la distance. L'exemple [sound_level_demo.py](../../../reference/exemples/steami-board/ecran/sonometre.md) fait de la jauge un sonomètre, avec la classe `Microphone` (voir [Microphone](../../son/microphone/index.md)) : l'anneau va de 30 à 100 dB et passe au rouge au-dessus de 85 dB.
