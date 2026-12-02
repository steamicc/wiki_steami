---
title: Mouvement
sidebar_position: 1
---

import micropython from '@site/micropython.json';

# Mouvement : accéléromètre et gyroscope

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

## Avec le pilote ISM330DL

Le programme de cette section vient des exemples de la bibliothèque (voir [Aller plus loin : les pilotes](../capteurs#aller-plus-loin--les-pilotes)).

```python file=.external/micropython-steami-lib/lib/ism330dl/examples/basic_read.py

```

Le pilote règle l'accéléromètre sur ±2 g et le gyroscope sur ±250 °/s ; `configure_accel()` et `configure_gyro()` changent ces plages. `orientation()` renvoie la position de la carte en texte, par exemple `"SCREEN_UP"` posée à plat, écran vers le haut. Les exemples comprennent un niveau à bulle ([`spirit_level.py`](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/ism330dl/examples/spirit_level.py)) et des jeux qui se pilotent en penchant la carte, comme un labyrinthe ([`maze_game.py`](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/ism330dl/examples/maze_game.py)) : ils dessinent avec `steami.Screen`, sur l'écran de chaque release.

Le jeu <a href={`https://github.com/steamicc/micropython-steami-lib/blob/${micropython.version}/lib/ism330dl/examples/falling_blocks.py`}><code>falling_blocks.py</code></a> fait tomber des pièces de quatre carrés dans une grille de 10 × 20 cases : pencher la carte à gauche ou à droite déplace la pièce, une secousse ou le bouton B la fait tourner, et A la lâche d'un coup. Chaque ligne complète disparaît et rapporte des points ; à droite de la grille, l'écran affiche le score, le niveau, le nombre de lignes et la pièce suivante. A lance la partie, et B en relance une quand l'écran affiche « GAME » et « OVER » en fin de partie.
