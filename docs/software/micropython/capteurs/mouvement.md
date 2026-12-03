---
title: Mouvement
sidebar_position: 1
---

import TOCInline from '@theme/TOCInline';

# Mouvement : accéléromètre et gyroscope

<TOCInline toc={toc} />

## Lire l’accélération et la vitesse de rotation

```python run
from time import sleep_ms

from steami import Accelerometer, Gyroscope

accelerometre = Accelerometer()
gyroscope = Gyroscope()

if not accelerometre.begin():
    print("Pas d'accéléromètre :", accelerometre.error())

while True:
    a = accelerometre.read()
    r = gyroscope.read()
    print(
        "a = {:+.2f} {:+.2f} {:+.2f} g   rotation = {:+.0f} {:+.0f} {:+.0f} °/s".format(
            a.x, a.y, a.z, r.x, r.y, r.z
        )
    )
    if accelerometre.is_shaken():
        print("Secousse !")
    sleep_ms(200)
```

`Accelerometer` donne l'accélération en g, et `Gyroscope` la vitesse de rotation autour de chaque axe, en degrés par seconde. `read()` renvoie les trois axes dans un `Vector` (`a.x`, `a.y` et `a.z`, ou `x, y, z = a`), et `x()`, `y()`, `z()` un seul axe. Carte posée à plat, écran vers le haut, z vaut environ −1 g et la rotation reste proche de 0.

`begin()` règle l'accéléromètre sur ±8 g, sinon une secousse de plus de 2 g ne serait jamais vue. `strength()` est la norme des trois axes, environ 1 g au repos ; `is_shaken()` vaut `True` quand elle dépasse 2 g, et `is_shaken(3)` change ce seuil. Chaque appel fait sa propre mesure : dans le programme, `is_shaken()` ne relit pas les valeurs affichées juste avant. Si le capteur ne répond pas, les lectures renvoient `nan` (trois `nan` pour `read()`), et `is_shaken()` renvoie `False`.

## Orientation et chute

```python run
from time import sleep_ms

from steami import Accelerometer

accelerometre = Accelerometer()

if not accelerometre.begin():
    print("Pas d'accéléromètre :", accelerometre.error())

derniere = None
while True:
    if accelerometre.is_falling():
        print("Chute !")
    position = accelerometre.orientation()
    if position != derniere:
        print(position)
        derniere = position
    sleep_ms(10)
```

`orientation()` dit quelle face de la carte est tournée vers le sol, sous forme de texte, d'après l'axe qui mesure plus de 0,75 g :

- `SCREEN_UP` : carte à plat, écran vers le haut ;
- `SCREEN_DOWN` : écran vers le bas ;
- `TOP_EDGE_DOWN`, `BOTTOM_EDGE_DOWN`, `LEFT_EDGE_DOWN` ou `RIGHT_EDGE_DOWN` : carte dressée sur l'un de ses quatre bords ;
- `MOVING` : aucun axe ne mesure plus de 0,75 g, quand la carte est inclinée entre deux positions ou secouée.

`is_falling()` vaut `True` pendant une chute libre : la carte qui tombe ne mesure presque plus la pesanteur, et `strength()` passe sous 0,3 g. `is_falling(0.5)` change ce seuil, en g. Une chute de 10 cm ne dure qu'environ 140 ms : la boucle doit mesurer souvent, ici toutes les 10 ms. Pour essayer, laisser tomber la carte de quelques centimètres sur un coussin.

Si le capteur ne répond pas, `orientation()` renvoie un texte vide (`""`) et `is_falling()` renvoie `False`. L'exemple [`orientation.py`](../exemples/steami-board#orientation) fait la même chose que ce programme.

## Avec le pilote ISM330DL

Le programme de cette section vient des exemples de la bibliothèque (voir [Aller plus loin : les pilotes](../capteurs#aller-plus-loin--les-pilotes)).

```python file=.external/micropython-steami-lib/lib/ism330dl/examples/basic_read.py

```

Le pilote règle l'accéléromètre sur ±2 g et le gyroscope sur ±250 °/s ; `configure_accel()` et `configure_gyro()` changent ces plages. `orientation()` renvoie la position de la carte en texte, par exemple `"SCREEN_UP"` posée à plat, écran vers le haut : c'est elle que lit `Accelerometer.orientation()`. Les exemples comprennent un niveau à bulle ([`spirit_level.py`](../exemples/ism330dl#spiritlevel)) et des jeux qui se pilotent en penchant la carte, comme un labyrinthe ([`maze_game.py`](../exemples/ism330dl#mazegame)) : ils dessinent avec `steami.Screen`, sur l'écran de chaque release.

Le jeu [`falling_blocks.py`](../exemples/ism330dl#fallingblocks) fait tomber des pièces de quatre carrés dans une grille de 10 × 20 cases : pencher la carte à gauche ou à droite déplace la pièce, une secousse ou le bouton B la fait tourner, et A la lâche d'un coup. Chaque ligne complète disparaît et rapporte des points ; à droite de la grille, l'écran affiche le score, le niveau, le nombre de lignes et la pièce suivante. A lance la partie, et B en relance une quand l'écran affiche « GAME » et « OVER » en fin de partie.

Exemples à essayer sur la carte : [Exemples ISM330DL](../exemples/ism330dl).
