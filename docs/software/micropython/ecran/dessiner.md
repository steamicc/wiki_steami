---
title: Dessiner
sidebar_position: 1
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import TOCInline from '@theme/TOCInline';

# Dessiner

Les fonctions de dessin de `Screen` placent des formes et du texte en pixels, dans l'image que `show()` envoie à l'écran (voir [Premier programme](./index.md#premier-programme)). Pour afficher une mesure sans calculer de coordonnées, les [widgets](./widgets/index.md) se placent seuls sur l'écran rond.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Coordonnées et mise à l'échelle

`(0, 0)` est le coin en haut à gauche de l'image, `x` va vers la droite et `y` vers le bas. Les propriétés de `Screen` donnent la géométrie de l'écran de la carte :

| Propriété                       | V1a, V1b (128 px) | V1c (240 px) |
| ------------------------------- | :---------------: | :----------: |
| `screen.width`, `screen.height` |        128        |     240      |
| `screen.center`                 |     (64, 64)      |  (120, 120)  |
| `screen.radius`                 |        64         |     120      |
| `screen.k`                      |         1         |      2       |
| `screen.u(56)`                  |        56         |     105      |

Les widgets et le texte placé à une position cardinale sont conçus pour l'écran de 128 pixels et agrandis sur celui de 240 : leurs traits et leurs caractères le sont par le facteur `screen.k`, leurs positions dans le rapport 240/128. Les formes et le texte placé en `(x, y)` prennent, eux, des pixels réels. Pour qu'un dessin garde les mêmes proportions sur les deux écrans, placer les formes à partir de `center` et de `radius`, ou convertir une longueur donnée pour l'écran de 128 pixels avec `screen.u(v)` (`v × largeur / 128`, arrondi vers zéro).

### Les formes

```python file=.external/micropython-steami-sample/examples/ecran/formes/main.py

```

**Dossier** : <LienSample id="ecran/formes" />.

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : un cercle le long du bord, deux lignes en croix, un carré gris autour d'un disque plein et un petit carré blanc plein en bas à droite, en niveaux de gris](/img/software/micropython/jumelles/ecran-formes-v1b.png)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : un cercle blanc le long du bord, deux lignes vertes en croix, un carré bleu autour d'un disque jaune plein et un petit carré blanc plein en bas à droite](/img/software/micropython/jumelles/ecran-formes-v1c.png)

</Release>
</ReleaseTabs>

Les fonctions de dessin, en pixels réels :

- `pixel(x, y, couleur)` allume un pixel ;
- `line(x1, y1, x2, y2, couleur)` trace un segment ;
- `rect(x, y, w, h, couleur)` trace le contour d'un rectangle de `w` × `h` pixels, et un rectangle plein avec `fill=True` ;
- `circle(cx, cy, r, couleur)` trace un cercle, et un disque avec `fill=True` ;
- `text(texte, at=(x, y))` écrit un texte (voir [Le texte](#le-texte)).

La couleur est facultative : blanc par défaut. L'écran est rond : les coins de l'image ne s'affichent pas.

L'exemple [drawing_demo.py](../exemples/steami-board/ecran/formes.md) dessine la même scène que l'exemple Arduino Drawing, placée à partir de `center` et de `radius` : le bord de l'écran, deux arcs de jauge (`arc()`), un texte accentué, des rectangles, un disque, un triangle plein (`triangle()`) et un segment. La console affiche toutes les deux secondes la durée de `show()`.

## Le texte

```python file=.external/micropython-steami-sample/examples/ecran/texte/main.py

```

**Dossier** : <LienSample id="ecran/texte" />.

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : Nord en haut, Lundi et Ete au-dessus de 23° C en grand, Sud en bas](/img/software/micropython/jumelles/ecran-texte-v1b.png)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Nord en jaune en haut, Lundi, Été et 23°C en grand au centre, Sud en gris en bas](/img/software/micropython/jumelles/ecran-texte-v1c.png)

</Release>
</ReleaseTabs>

`text(texte, at, color, scale)` écrit un texte, blanc à l'échelle 1 par défaut. `at` prend deux formes :

- un couple `(x, y)`, en pixels réels : le coin en haut à gauche du premier caractère ;
- une position cardinale de l'écran rond : `"CENTER"` (par défaut) ou `"N"`, `"NE"`, `"E"`, `"SE"`, `"S"`, `"SW"`, `"W"`, `"NW"`, le nord en haut. Le texte y est agrandi par `screen.k` et centré ; sur une V1c, un texte trop long pour le cercle est coupé.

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

## Les couleurs

```python file=.external/micropython-steami-sample/examples/ecran/couleurs/main.py

```

**Dossier** : <LienSample id="ecran/couleurs" />.

Une couleur est un triplet `(rouge, vert, bleu)` de valeurs de 0 à 255. `steami_screen` en nomme neuf :

| Constante | Rouge, vert, bleu | Niveau de gris (V1a, V1b) |
| --------- | ----------------- | :-----------------------: |
| `BLACK`   | 0, 0, 0           |             0             |
| `DARK`    | 102, 102, 102     |             6             |
| `BLUE`    | 85, 85, 255       |             6             |
| `RED`     | 255, 85, 85       |             8             |
| `GRAY`    | 153, 153, 153     |             9             |
| `LIGHT`   | 187, 187, 187     |            11             |
| `GREEN`   | 119, 255, 119     |            12             |
| `YELLOW`  | 255, 255, 85      |            14             |
| `WHITE`   | 255, 255, 255     |            15             |

L'écran ne les affiche pas de la même façon selon la release :

<ReleaseTabs>
<Release releases="v1a v1b">

Chaque couleur devient l'un des 16 niveaux de gris de l'écran, de 0 (noir) à 15 (blanc), d'après sa luminosité. Deux couleurs peuvent donner le même niveau : `BLUE` sur `DARK` est invisible, puisque les deux donnent le niveau 6.

</Release>
<Release releases="v1c">

L'image de l'écran couleur tient en 28 800 octets parce que chaque pixel y est l'une des 16 couleurs d'une palette fixe : une image de 115 200 octets en couleurs complètes ne tiendrait pas en mémoire à côté du Bluetooth. Les neuf constantes sont dans cette palette, avec `(51, 51, 51)`, un gris très sombre, et six autres couleurs : cyan `(85, 255, 255)`, magenta `(255, 85, 255)`, orange `(255, 165, 0)`, vert foncé `(0, 128, 0)`, rouge foncé `(128, 0, 0)` et bleu foncé `(0, 0, 128)`.

Une autre couleur s'affiche comme la couleur la plus proche de la palette, ce qui peut surprendre : `(0, 255, 0)` est plus proche du vert foncé `(0, 128, 0)` que de `GREEN`, et s'affiche donc en vert foncé. Pour une couleur exacte, utiliser les constantes ou les triplets de la palette.

</Release>
</ReleaseTabs>

Les fonctions de dessin ne corrigent jamais une couleur. Les widgets, eux, éclaircissent au besoin la partie remplie d'une barre ou d'une jauge et l'élément sélectionné d'un menu, pour qu'ils restent visibles sur leur fond en niveaux de gris.
