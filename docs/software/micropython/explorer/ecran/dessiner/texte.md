---
title: Le texte
sidebar_position: 3
description: "Écrire du texte sur l'écran, où l'on veut et à la taille voulue."
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Le texte

```python file=.external/micropython-steami-sample/examples/ecran/texte/main.py

```

**Dossier** : <LienSample id="ecran/texte" />.

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : Nord en haut, Lundi et Ete au-dessus de 23° C en grand, Sud en bas](/img/software/micropython/jumelles/ecran-texte-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Nord en jaune en haut, Lundi, Été et 23°C en grand au centre, Sud en gris en bas](/img/software/micropython/jumelles/ecran-texte-v1c.webp)

</Release>
</ReleaseTabs>

`text(texte, at, color, scale)` écrit un texte, blanc à l'échelle 1 par défaut. `at` prend deux formes :

- un couple `(x, y)`, en pixels réels : le coin en haut à gauche du premier caractère ;
- une position cardinale de l'écran rond : `"CENTER"` (par défaut) ou `"N"`, `"NE"`, `"E"`, `"SE"`, `"S"`, `"SW"`, `"W"`, `"NW"`, le nord en haut. Le texte y a la même taille qu'avec un couple `(x, y)`. Il est centré dans la largeur pour `"CENTER"`, `"N"` et `"S"`, et placé vers le bord gauche ou droit pour les autres positions ; sur une V1c, un texte trop long pour le cercle est coupé.

La police dépend de l'écran : des caractères de 8 × 8 pixels sur une V1a ou une V1b, la police Spleen de 8 × 16 pixels sur une V1c, chacun multiplié par `scale`. Un caractère garde donc 8 pixels de large sur les deux écrans, mais pas la même hauteur :

- `screen.text_width(texte, scale)` donne la largeur d'un texte en pixels, la même sur les deux écrans : 8 pixels par caractère et par échelle, en comptant les caractères et non les octets (`é` occupe deux octets mais un seul caractère) ;
- `screen.text_height(scale)` donne la hauteur d'une ligne : 8 × `scale` sur une V1a ou une V1b, 16 × `scale` sur une V1c. Pour empiler des lignes, s'en servir plutôt que d'un pas écrit en dur, qui ne serait juste que sur un des deux écrans ;
- `screen.max_chars` donne le nombre de caractères qui tiennent dans la largeur à l'échelle 1 : 16 sur une V1a ou une V1b, 30 sur une V1c. Sur l'écran rond, seule la ligne du milieu est aussi large.

Un programme qui empile ses lignes avec un pas fixe de 8 à 15 pixels les fait se chevaucher sur la V1c. Ce programme affiche chaque seconde la température de la carte sur deux lignes centrées : la seconde ligne est placée `h` pixels sous la première, `h` étant la hauteur d'une ligne que donne `text_height()`.

```python run
from time import sleep

from steami import Screen, Temperature

screen = Screen()
temperature = Temperature()
cx, cy = screen.center  # (120, 120) sur une V1c, (64, 64) sur une V1a ou une V1b
h = screen.text_height()  # hauteur d'une ligne : 16 sur une V1c, 8 sur une V1a ou une V1b

while True:
    valeur = str(round(temperature.read(), 1)) + " °C"  # nan quand le capteur ne répond pas
    screen.clear()
    # text_width() compte 8 pixels par caractère, sur les deux écrans
    screen.text("Température", at=(cx - screen.text_width("Température") // 2, cy - h))
    screen.text(valeur, at=(cx - screen.text_width(valeur) // 2, cy))  # h pixels plus bas
    screen.show()
    sleep(1)
```

Les lettres accentuées du français et le signe `°` s'affichent sur une V1c ; sur une V1a ou une V1b, une lettre accentuée devient sa lettre de base (`Été` s'affiche `Ete`) et `°` un petit rond. Sur une V1c, tout autre caractère, comme `€`, s'affiche `?`.
