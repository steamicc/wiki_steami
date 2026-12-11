---
title: Écran
sidebar_position: 6
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import TOCInline from '@theme/TOCInline';
import micropython from '@site/micropython.json';

<!-- cspell:ignore blit framebuf viper -->

# Écran

L'écran rond de la STeaMi change avec la release (voir [Les écrans de la carte](/docs/hardware/main-components/display) et [Révisions](/docs/hardware/revisions)) : un OLED de 128 × 128 pixels en 16 niveaux de gris (contrôleur SSD1327) sur une V1a ou une V1b, un TFT couleur de 240 × 240 pixels (contrôleur GC9A01) sur une V1c. En MicroPython, la classe `Screen` du paquet [`steami`](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami) reconnaît la release et pilote l'écran de la carte : le même programme dessine la même image sur les deux écrans, mise à l'échelle.

`steami.Screen` offre toute l'interface de la bibliothèque [`steami_screen`](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami_screen) : des formes et du texte en pixels, et des widgets qui se placent seuls sur l'écran rond (titre, valeur, barre, jauge, graphe, menu, boussole, montre, visages). Les drivers `ssd1327` et `gc9a01`, présentés [en fin de page](#avec-les-drivers-ssd1327-et-gc9a01), ne servent que pour ce que la classe n'offre pas.

Si un programme s'arrête sur une fonction inconnue, par exemple `text_height()`, le firmware MicroPython de la carte est trop ancien : le bouton **Essayer sur la carte** propose au besoin d'installer la version suivie par le wiki (voir [Installer MicroPython, si la carte le demande](./premier-essai.md#3-installer-micropython-si-la-carte-le-demande)). Un programme qui utilise directement le driver `ssd1327` reste réservé aux V1a et V1b.

Les exemples de la bibliothèque `steami_screen` sont expliqués un par un sur la page [Exemples STEAMI_SCREEN](./exemples/steami-screen.md), avec un bouton pour les essayer sur la carte.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Premier programme

```python file=.external/micropython-steami-sample/examples/ecran/premier-programme/main.py

```

**Dossier** : <LienSample id="ecran/premier-programme" />.

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : STeaMi en titre, TEMP au-dessus de 21.5 °C au centre, Bonjour ! en gris en bas](/img/software/micropython/jumelles/ecran-premier-programme-v1b.png)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi en titre, TEMP en petit au-dessus de 21.5 °C au centre, Bonjour ! en gris en bas](/img/software/micropython/jumelles/ecran-premier-programme-v1c.png)

</Release>
</ReleaseTabs>

`Screen()` ne touche pas au matériel. `begin()` reconnaît la release, démarre l'écran et réserve en mémoire vive l'image dans laquelle le programme dessine ; si le programme ne l'appelle pas, le premier dessin le fait. Toutes les instances de `Screen` dessinent sur le même écran.

Le dessin se fait dans cette image, et rien n'apparaît avant l'appel à `show()`, qui l'envoie en entier à l'écran. Ce qui dépasse de l'écran est coupé, sans erreur. `clear()` remplit l'image de noir, ou d'une autre couleur passée en argument, et les fonctions dessinent dans l'ordre des appels : un dessin plus tardif passe par-dessus les précédents.

### Si l'écran ne démarre pas

`begin()` renvoie `True` quand l'écran est prêt. Sinon, la bibliothèque écrit un message codé dans la console, `error()` le résume, et les fonctions de dessin et `show()` ne font plus rien, sans erreur Python :

- `E30`, quand la release reste inconnue : `error()` vaut `"unknown board"`. Forcer alors la release au début du programme avec `Steami.begin("V1c")` (ou `"V1b"`), après `from steami import Steami`.
- `E31`, quand l'image ne trouve pas assez de mémoire vive d'un seul bloc : 28 800 octets sur une V1c, 8 192 sur une V1a ou une V1b. `error()` vaut `"no memory"`.

C'est pourquoi `begin()` s'appelle au tout début du programme, avant que la mémoire ne soit morcelée par d'autres objets. Le premier programme et ceux des formes, du texte et des couleurs testent ce retour : sans écran, ils écrivent « Pas d'écran : » suivi de la cause et ne dessinent rien.

```python run
from steami import Screen

screen = Screen()
if not screen.begin():
    print("Écran indisponible :", screen.error())
print("Écran :", screen.chip())  # GC9A01 sur une V1c, SSD1327 sur une V1a ou une V1b
```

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

L'exemple [drawing_demo.py](./exemples/steami-screen.md#drawing) dessine la même scène que l'exemple Arduino Drawing, placée à partir de `center` et de `radius` : le bord de l'écran, deux arcs de jauge (`arc()`), un texte accentué, des rectangles, un disque, un triangle plein (`triangle()`) et un segment. La console affiche toutes les deux secondes la durée de `show()`.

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

### Texte défilant

`scroll(texte, delay_ms=80, color=None)` fait défiler une ligne de texte de la droite vers la gauche, sur les lignes du milieu de l'écran, comme `display.scroll()` de la micro:bit. L'appel bloque jusqu'à ce que le dernier caractère ait quitté l'écran. Le texte avance de 2 pixels par image, une image durant `delay_ms` millisecondes, et prend le blanc par défaut. Seules les lignes de la bande du texte sont envoyées à l'écran et laissées noires à la fin, le reste de l'image est conservé : mieux vaut un fond noir. L'exemple [scroll_text.py](./exemples/steami-screen.md#screenscroll) fait défiler un texte, puis un second, plus rapide et en vert.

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

## Mettre en page avec Screen

Pour afficher une mesure sans calculer de coordonnées, `Screen` place elle-même le texte sur l'écran rond. Ce programme affiche l'humidité chaque seconde : le titre en haut, la valeur au centre avec son unité, une barre de 0 à 100, et le nom du capteur en bas.

```python file=.external/micropython-steami-sample/examples/ecran/humidite/main.py

```

**Dossier** : <LienSample id="ecran/humidite" />.

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : Humidite en titre, 30.5 % au centre, une barre remplie au quart et WSEN-HIDS en bas](/img/software/micropython/jumelles/ecran-humidite-v1b.png)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Humidité en titre, 21.8 % au centre, une barre remplie au quart et BME280 en bas](/img/software/micropython/jumelles/ecran-humidite-v1c.png)

</Release>
</ReleaseTabs>

Chaque tour refait toute l'image : `clear()` la remplit de noir, les widgets dessinent dans l'ordre des appels, puis `show()` l'envoie à l'écran. Les widgets sont détaillés [plus bas](#les-widgets). Sans mesure, `value()` écrit `--` et la barre reste vide.

## Les widgets

Les widgets calculent leur place à partir de la taille de l'écran : le même appel donne la même image sur les deux écrans. Ils se dessinent eux aussi entre `clear()` et `show()`, dans l'ordre des appels. Chacun accepte une couleur en argument facultatif `color=`.

### Titre, valeur et barre

```python file=.external/micropython-steami-lib/lib/steami_screen/examples/comfort_bar_demo.py

```

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : Temp en titre, TEMP au-dessus de 29.7 C, une barre remplie aux trois quarts](/img/software/micropython/jumelles/ecran-comfort-bar-demo-v1b.png)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Temp en titre, TEMP au-dessus de 28.8 C, une barre verte remplie aux trois quarts](/img/software/micropython/jumelles/ecran-comfort-bar-demo-v1c.png)

</Release>
</ReleaseTabs>

Ce programme affiche la température de la carte, lue par `steami.Temperature` (BME280 sur une V1c, WSEN-HIDS sur une V1a ou une V1b), avec une barre qui se remplit jusqu'à 40 °C. Il est expliqué dans [Exemples STEAMI_SCREEN](./exemples/steami-screen.md#screentemperature).

- `title(texte)` écrit une ligne en haut, en gris (`GRAY`) par défaut ;
- `subtitle(ligne1, ligne2, …)` écrit une ou plusieurs lignes en bas, en gris foncé (`DARK`) par défaut ;
- `value(v, unit=…, label=…)` écrit une valeur en grands chiffres blancs, avec son unité en dessous et une étiquette en petites lettres au-dessus. Un `float` qui vaut `nan` ou qui est trop grand s'écrit `--`. `at="W"` ou `at="E"` place la valeur à gauche ou à droite, pour en afficher deux côte à côte ; `scale` (2 par défaut) règle la taille des chiffres ; sur une V1c, elle diminue d'elle-même quand la valeur est trop large ;
- `bar(v, max_val=100)` trace une barre horizontale sous le centre, remplie de la gauche en proportion de `v / max_val`, vide pour `nan` ou une valeur négative. `y_offset`, en pixels de l'écran de 128, la déplace vers le bas, ou vers le haut s'il est négatif.

D'autres exemples utilisent ces widgets : [hello_world.py](./exemples/steami-screen.md#screenhelloworld), un compteur, [station_env.py](./exemples/steami-screen.md#station-env), une station de température, d'humidité et de pression, et [battery_demo.py](./exemples/steami-screen.md#screenbattery), la charge de la batterie en % avec une barre verte et la tension en mV, lues par `steami.Battery`.

### Jauge

```python file=.external/micropython-steami-sample/examples/ecran/jauge/main.py

```

**Dossier** : <LienSample id="ecran/jauge" />.

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : Humidite en titre, une jauge en arc gris clair remplie sur le premier tiers, de 0 à 100, et 31.2 % au centre](/img/software/micropython/jumelles/ecran-jauge-v1b.png)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Humidité en titre, une jauge en arc remplie en bleu sur le premier quart, de 0 à 100, et 21.7 % au centre](/img/software/micropython/jumelles/ecran-jauge-v1c.png)

</Release>
</ReleaseTabs>

`gauge(v, min_val=0, max_val=100)` trace un anneau de 270° près du bord, ouvert en bas, sur un fond gris foncé. Il se remplit depuis le bas à gauche, dans le sens des aiguilles d'une montre, en proportion de `v` entre `min_val` et `max_val`, et les deux bornes s'écrivent en petits chiffres à ses deux bouts. Une valeur hors des bornes est ramenée à la plus proche, et `nan` laisse l'anneau vide. `arc_width` règle l'épaisseur de l'anneau, en pixels réels.

`gauge()` n'écrit ni la valeur ni son unité : appeler `value()` et `title()` après lui, pour que le texte passe par-dessus l'anneau. L'exemple [gauge_demo.py](./exemples/steami-screen.md#screengauge) change la couleur et l'épaisseur de la jauge selon la distance. L'exemple [sound_level_demo.py](./exemples/steami-screen.md#screensoundlevel) fait de la jauge un sonomètre, avec la classe `Microphone` (voir [Microphone](./capteurs/microphone.md)) : l'anneau va de 30 à 100 dB et passe au rouge au-dessus de 85 dB.

### Graphe

```python file=.external/micropython-steami-sample/examples/ecran/graphe/main.py

```

**Dossier** : <LienSample id="ecran/graphe" />.

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : Pression en titre, 1003 au-dessus d'un graphe gradué 1050, 1k et 950 à l'intérieur du cadre, une courbe plate, WSEN-PADS en bas](/img/software/micropython/jumelles/ecran-graphe-v1b.png)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Pression en titre, 1005 au-dessus d'un graphe gradué 950, 1k et 1050 avec une courbe plate, BME280 en bas](/img/software/micropython/jumelles/ecran-graphe-v1c.png)

</Release>
</ReleaseTabs>

`graph(liste, min_val=0, max_val=100)` dessine un cadre avec ses bornes et une ligne pointillée au milieu, puis la courbe des valeurs de la liste, de la plus ancienne, à gauche, à la plus récente, à droite. Une valeur `nan` laisse un trou ; avec moins de deux valeurs, le cadre s'affiche sans courbe. Le programme garde lui-même la liste des dernières mesures : `pop(0)` fait oublier la plus ancienne.

Ce programme trace la pression des 30 dernières secondes, de 950 à 1050 hPa, avec le titre « Pression » et le nom du capteur en sous-titre.

`graph()` écrit aussi la partie entière de la dernière valeur au-dessus du cadre (`--` quand la liste est vide) : ne pas y ajouter de `value()`. Sur l'écran de 128 pixels, un titre court comme « Pression » reste au-dessus de cette valeur, mais un titre plus long descend pour tenir dans le cercle et la chevauche : mettre alors la légende en bas, avec `subtitle()`. Exemple à essayer : [graph_demo.py](./exemples/steami-screen.md#screengraph).

### Menu

```python file=.external/micropython-steami-sample/examples/ecran/menu/main.py

```

**Dossier** : <LienSample id="ecran/menu" />.

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : Menu en titre, Temp. surligné avec une flèche, puis Humidite, Pression et Boussole](/img/software/micropython/jumelles/ecran-menu-v1b.png)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Menu en titre, Température surligné en gris avec une flèche, puis Humidité, Pression et Boussole](/img/software/micropython/jumelles/ecran-menu-v1c.png)

</Release>
</ReleaseTabs>

`menu(liste, selected=i)` écrit les éléments un par ligne, en gris ; l'élément d'indice `i` s'écrit en blanc, précédé de `>`, sur une barre gris foncé. L'écran de 128 pixels montre 6 lignes, celui de 240 en montre 5 : une liste plus longue défile pour garder la sélection visible. `menu()` ne vérifie pas l'indice : le programme le garde lui-même entre 0 et `len(liste) - 1`, comme le fait ici le `%`.

Dans ce programme, les boutons UP et DOWN du D-PAD déplacent la sélection, lus par `was_pressed()` de `steami.Buttons` ; au-dessus du premier élément, elle revient au dernier. L'exemple [ddap_menu.py](./exemples/steami-screen.md#screenmenu) fait de même en lisant le D-PAD avec le driver `MCP23009E`.

### Boussole

```python file=.external/micropython-steami-sample/examples/ecran/boussole/main.py

```

**Dossier** : <LienSample id="ecran/boussole" />.

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : une rose des vents à deux cercles, N en bas à gauche, E en haut à gauche, S en haut à droite et W en bas à droite, l'aiguille vers N](/img/software/micropython/jumelles/ecran-boussole-v1b.png)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : une rose des vents à deux cercles, N à gauche, E en haut, S à droite et W en bas, l'aiguille vers N](/img/software/micropython/jumelles/ecran-boussole-v1c.png)

</Release>
</ReleaseTabs>

`compass(cap)` dessine une rose des vents qui remplit l'écran, avec les lettres `N`, `E`, `S` et `W` et une aiguille. Le cap est la direction vers laquelle pointe le haut de l'écran (le bord de la carte qui porte, au dos, le connecteur USB), en degrés comptés depuis le nord dans le sens des aiguilles d'une montre : 0° quand le haut de l'écran pointe vers le nord. C'est ce que donne `heading()` de `steami.Compass`. Toute la rose tourne pour que `N` et l'aiguille montrent le nord, et les lettres restent droites : à un cap de 90°, le haut de l'écran vers l'est, `N` est à gauche. `nan` dessine la rose sans aiguille.

Le cap n'est juste qu'avec une carte tenue à plat et un magnétomètre calibré. La calibration enregistrée dans la carte est appliquée d'elle-même ; sinon, `boussole.calibrate()` en fait une pendant 12 secondes, en tournant la carte dans toutes les directions. Dans ce programme, un appui sur MENU la lance : la console écrit « Calibration : tourner la carte dans tous les sens pendant 12 s », l'écran ne change plus pendant ce temps, puis « Calibration terminée ». Elle reste dans le driver jusqu'au prochain redémarrage, sans rien écrire dans la carte. Exemple à essayer : [compass_demo.py](./exemples/steami-screen.md#screencompass).

### Montre

```python file=.external/micropython-steami-sample/examples/ecran/montre/main.py

```

**Dossier** : <LienSample id="ecran/montre" />.

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : un cadran avec 12, 3, 6 et 9, les aiguilles grises à 14 h 30](/img/software/micropython/jumelles/ecran-montre-v1b.png)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : un cadran avec 12, 3, 6 et 9, les aiguilles à 14 h 30](/img/software/micropython/jumelles/ecran-montre-v1c.png)

</Release>
</ReleaseTabs>

`watch(heures, minutes, secondes)` dessine une montre à aiguilles : un cadran à douze graduations, les chiffres 12, 3, 6 et 9, les aiguilles des heures et des minutes et une trotteuse. Ce programme part d'une heure écrite à la main et compte les secondes depuis son démarrage. L'exemple [watch.py](./exemples/steami-screen.md#screenwatch) lit à la place l'horloge interne de la carte (`machine.RTC`), qui doit avoir été mise à l'heure.

### Visages

```python file=.external/micropython-steami-lib/lib/steami_screen/examples/face_gallery.py

```

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : un visage souriant en gros carrés presque blancs, le premier de la galerie](/img/software/micropython/jumelles/ecran-face-gallery-v1b.png)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : un visage souriant en gros carrés jaunes, le premier de la galerie](/img/software/micropython/jumelles/ecran-face-gallery-v1c.png)

</Release>
</ReleaseTabs>

`face(nom)` dessine un visage en pixel art, centré : une grille de 8 × 8 carrés pleins, jaune par défaut : `(255, 255, 0)`, le jaune des yeux affichés au démarrage. Sur l'écran couleur de la V1c, il s'affiche dans le jaune de la palette de 16 couleurs, `(255, 255, 85)` ; sur l'écran de 128 pixels des V1a et V1b, en gris presque blanc (niveau 14 sur 15). `color=` choisit une autre couleur. Sept visages sont intégrés : `"happy"`, `"sad"`, `"surprised"`, `"sleeping"`, `"angry"`, `"love"` (un cœur) et `"skull"` (une tête de mort). Avec `compact=True`, le visage est plus petit et un peu remonté, pour laisser la place à un titre et à un sous-titre. Le programme ci-dessus est expliqué dans [Exemples STEAMI_SCREEN](./exemples/steami-screen.md#screenfaces).

Un dessin personnel est une suite de 8 octets, un par ligne de haut en bas, dont chaque bit allume un carré, le bit de poids fort (`0x80`) à gauche. Ce programme fait défiler les six visages intégrés, le cœur en rouge, puis un dessin personnel, `SOURIRE` : le bouton A passe au suivant, le bouton B au précédent, et la console écrit le nom de chaque visage affiché.

```python file=.external/micropython-steami-sample/examples/ecran/visages/main.py

```

**Dossier** : <LienSample id="ecran/visages" />.

## Rafraîchir l'écran

`show()` envoie toute l'image à l'écran, même si un seul pixel a changé. Dans une boucle, le plus simple est de refaire toute l'image à chaque tour, comme les programmes ci-dessus : `clear()`, les dessins, puis `show()`. Pour ne changer qu'une zone, l'effacer d'abord avec un rectangle plein de la couleur du fond, `rect(x, y, w, h, BLACK, fill=True)`, puis la redessiner : `show()` envoie quand même toute l'image.

La durée de `show()` limite la vitesse d'une animation :

<ReleaseTabs>
<Release releases="v1a v1b">

L'image fait 8 192 octets (deux pixels par octet), envoyés sur le bus SPI à 10 MHz : le transfert seul dure environ 6,6 ms.

</Release>
<Release releases="v1c">

`show()` prend environ 74 ms, mesurées sur la carte : une animation redessinée à chaque image dépasse donc à peine 13 images par seconde, moins le temps du dessin. L'image de 28 800 octets est convertie en couleurs de l'écran 16 lignes à la fois, puis envoyée sur le bus SPI à 32 MHz, le maximum du bus sur la STeaMi.

`show()` n'est pas synchronisé avec le balayage de l'écran, dont le signal de synchronisation n'est pas câblé sur la carte : dans une animation rapide, une image peut s'afficher à moitié ancienne et à moitié nouvelle (déchirement).

</Release>
</ReleaseTabs>

## Performances

- **Mémoire vive** : l'image occupe 28 800 octets sur une V1c (plus 7 680 octets pour la conversion vers l'écran), 8 192 sur une V1a ou une V1b. `begin()` la réserve d'un seul bloc : l'appeler au début du programme évite l'erreur `E31` (voir [Si l'écran ne démarre pas](#si-lécran-ne-démarre-pas)).
- **Code natif** : les parties lentes de la bibliothèque sont écrites avec l'émetteur `@micropython.viper`, qui compile une fonction Python en code machine : la conversion de l'image de la V1c pour l'écran (3,6 ms par bande de 16 lignes, contre 7,1 ms auparavant) et l'écriture du texte Spleen. Les détails et les mesures sont dans le [README du driver gc9a01](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/gc9a01/README.md#memory) et dans celui de [`steami_screen`](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/steami_screen/README.md#gc9a01-round-colour-screen).
- **Dans un programme** : une boucle Python qui appelle `pixel()` pour chaque point est lente ; préférer `rect(…, fill=True)`, `line()` ou `circle()`, qui tracent des lignes entières. Pour un calcul de pixels vraiment lourd, la documentation MicroPython explique [comment accélérer un programme](https://docs.micropython.org/en/latest/reference/speed_python.html), avec `@micropython.native` et `@micropython.viper`.
- **Cadence** : une boucle qui redessine l'écran plus vite que `show()` ne l'envoie ne gagne rien ; une pause de 100 à 500 ms, comme dans les programmes de cette page, suffit pour afficher une mesure.

## Avec les drivers SSD1327 et GC9A01

Le driver de l'écran de chaque release offre ce que `steami.Screen` n'a pas, comme les niveaux de gris en valeurs brutes, les méthodes complètes de `framebuf` ou le réglage du contraste. Il ne marche que sur une carte qui a cet écran. Un programme utilise soit `steami.Screen`, soit le driver : les deux à la fois réserveraient deux images en mémoire pour le même écran.

<ReleaseTabs>
<Release releases="v1a v1b">

Écran OLED rond 128 × 128, 16 niveaux de gris (contrôleur SSD1327). Driver : [`ssd1327`](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/ssd1327). Ce programme ne s'adresse qu'à une V1a ou une V1b : l'écran d'une V1c a un autre contrôleur, et sur une V1c le programme s'arrête sans erreur et sans effet durable, mais n'affiche rien d'utile : cet écran est un GC9A01.

```python file=.external/micropython-steami-lib/lib/ssd1327/examples/shades.py

```

**À l'écran** :

![Écran rond de 128 pixels d'une V1a ou V1b : 16 bandes horizontales, du noir en haut au blanc en bas, une par niveau de gris](/img/software/micropython/jumelles/ecran-niveaux-gris-v1b.png)

Le programme crée l'écran, remplit 16 bandes de 8 pixels de haut, une par niveau de gris, de `0` (noir) en haut à `15` (blanc) en bas, avec `display.framebuf.fill_rect()`, puis appelle `show()`. Le dessin se fait en mémoire (`fill`, `pixel`, `line`, `fill_rect`, `text`, `scroll`, et toutes les méthodes de `display.framebuf`, comme `ellipse`) ; rien n'apparaît avant l'appel à `show()`. Les couleurs sont les niveaux de gris, de `0` (noir) à `15` (blanc). `contrast(0…255)`, `invert(True)` et `rotate(True)` règlent l'affichage, `power_off()` et `power_on()` éteignent et rallument l'écran.

Les [16 exemples du driver](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/ssd1327/examples) (texte, formes, défilement, image, cube en 3D…) ne tournent que sur une V1a ou une V1b.

Exemples à essayer sur la carte : [Exemples SSD1327](./exemples/ssd1327.md).

</Release>
<Release releases="v1c">

Écran TFT rond 240 × 240 en couleur (contrôleur GC9A01). Driver : [`gc9a01`](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/gc9a01).

```python file=.external/micropython-steami-lib/lib/gc9a01/examples/palette.py

```

**À l'écran** :

![Écran rond de 240 pixels d'une V1c : Palette en titre, une grille de 16 cases numérotées de 0 à 15, du noir et des gris aux couleurs vives](/img/software/micropython/jumelles/ecran-palette-v1c.png)

Créer l'objet ne touche ni aux broches ni au bus : `init()` démarre l'écran et l'efface. Le dessin se fait en mémoire (`fill`, `pixel`, `line`, `rect`, `fill_rect`, `text`, `blit`, et toutes les méthodes de `display.framebuf`) ; rien n'apparaît avant l'appel à `show()`. Les couleurs sont les indices de la palette, de 0 à 15, et non des triplets : ce programme les affiche toutes. `text()` écrit avec la police de 8 × 8 pixels de `framebuf`, sans accents. `power_off()` et `power_on()` éteignent et rallument l'écran ; le rétroéclairage reste toujours allumé. Ce programme est expliqué dans [Exemples GC9A01](./exemples/gc9a01.md#color_palette).

Les neuf autres <a href={`https://github.com/steamicc/micropython-steami-lib/tree/${micropython.version}/lib/gc9a01/examples`}>exemples du driver</a> ne tournent que sur une V1c. Ce sont les équivalents des [exemples Arduino du GC9A01](../arduino/exemples/gc9a01.md) :

- [framebuf_pixels.py](./exemples/gc9a01.md#framebuf_pixels) allume un pixel blanc au centre et quatre pixels de couleur ([framebuf_pixels](../arduino/exemples/gc9a01.md#framebuf_pixels) en Arduino) ;
- [framebuf_rects.py](./exemples/gc9a01.md#framebuf_rects) dessine cinq carrés de couleur emboîtés ([framebuf_rects](../arduino/exemples/gc9a01.md#framebuf_rects)) ;
- [framebuf_lines.py](./exemples/gc9a01.md#framebuf_lines) trace une étoile de segments, du rouge au bleu en passant par le magenta de la palette ([framebuf_lines](../arduino/exemples/gc9a01.md#framebuf_lines)) ;
- [framebuf_text.py](./exemples/gc9a01.md#framebuf_text) écrit cinq mots centrés, de couleurs différentes ([framebuf_text](../arduino/exemples/gc9a01.md#framebuf_text)) ;
- [invert.py](./exemples/gc9a01.md#invert) inverse les couleurs une seconde sur deux, avec `invert()` ([invert](../arduino/exemples/gc9a01.md#invert)) ;
- [rotation.py](./exemples/gc9a01.md#rotation) retourne l'image de 180° toutes les deux secondes avec `rotate()`, qui envoie lui-même l'image à l'écran ([rotation](../arduino/exemples/gc9a01.md#rotation)) ;
- [random_pixels.py](./exemples/gc9a01.md#random_pixels) ajoute à chaque image 50 pixels, de place et de couleur tirées au hasard ([random_pixels](../arduino/exemples/gc9a01.md#random_pixels)) ;
- [framebuf_scroll.py](./exemples/gc9a01.md#framebuf_scroll) fait monter des lignes de texte sans fin avec `scroll()` ([framebuf_scroll](../arduino/exemples/gc9a01.md#framebuf_scroll)) ;
- [cube-3d](./exemples/gc9a01.md#rotating_3d_cube) fait tourner un cube en 3D, en perspective, sur deux axes ([rotating_3d_cube](../arduino/exemples/gc9a01.md#rotating_3d_cube)).

Exemples à essayer sur la carte : [Exemples GC9A01](./exemples/gc9a01.md).

</Release>
</ReleaseTabs>

## Voir aussi

- La même page [en Arduino](../arduino/ecran.md) et [en blocs](../blocs/ecran.md).
- [Premier essai pas à pas](./premier-essai.md) : le bouton **Essayer sur la carte**.
- [Écran en Arduino](../arduino/ecran.md) : les mêmes widgets avec `SteamiScreen`, et la [correspondance entre MicroPython et Arduino](../arduino/ecran.md#de-micropython-à-arduino).
- [Exemples STEAMI_SCREEN](./exemples/steami-screen.md) : les exemples de `steami_screen`, expliqués un par un.
- [Les écrans de la carte](/docs/hardware/main-components/display) : le matériel des deux écrans.
- [README de `steami_screen`](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/steami_screen/README.md) : la référence complète de l'interface, en anglais.
