---
title: Exemples ISM330DL
sidebar_label: ISM330DL (mouvement)
---

import TOCInline from '@theme/TOCInline';
import micropython from '@site/micropython.json';

# Exemples ISM330DL : accéléromètre et gyroscope

L'ISM330DL réunit deux capteurs de mouvement dans une même puce. L'**accéléromètre** mesure l'accélération le long de trois axes, x, y et z, en **g** : 1 g vaut 9,81 m/s², l'accélération de la pesanteur. Le **gyroscope** mesure la vitesse de rotation autour de ces trois axes, en **degrés par seconde** (dps) : 360 dps, c'est un tour complet en une seconde. La puce mesure aussi sa propre température.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

Un accéléromètre immobile ne mesure pas 0 : il ressent le support qui l'empêche de tomber, et mesure 1 g dirigé vers le haut. C'est ce qui permet de savoir comment la carte est tenue : l'axe vertical mesure environ +1 g ou −1 g, selon son sens, et les deux autres environ 0. Carte posée à plat, écran vers le haut, l'axe z mesure environ −1 g : il est donc orienté vers le dos de la carte. Pour les axes x et y, le plus simple est de les repérer avec [`basic_read.py`](#basicreader), en posant la carte sur chacun de ses bords. Le gyroscope, lui, ne mesure que la rotation en cours : carte immobile, il donne environ 0, quelle que soit sa position.

Le composant monté sur la carte est l'ISM330DLC de STMicroelectronics (référence ISM330DLCTR) ; la bibliothèque l'appelle ISM330DL. Il est monté sur les trois releases de la carte, la **V1c** comme les **V1a et V1b** (voir [Révisions de la carte](/docs/hardware/revisions)) : les six exemples de cette page marchent sur toutes les cartes. Trois d'entre eux dessinent sur l'écran avec `steami.Screen`, qui choisit l'écran de la release : l'écran rond GC9A01 de 240 × 240 pixels, en couleurs, sur la V1c, l'écran SSD1327 de 128 × 128 pixels, en niveaux de gris, sur les V1a et V1b. Les caractéristiques du composant, sa fiche technique et son schéma sont sur la page [Accéléromètre / Gyroscope ISM330DLC](/docs/hardware/main-components/sensors/ism330dlc).

Cette page présente deux familles d'exemples :

- les trois premiers, `basic_read.py`, `static_orientation.py` et `motion_orientation.py`, sont ceux de la bibliothèque micropython-steami-lib, dans le dossier <a href={`https://github.com/steamicc/micropython-steami-lib/tree/${micropython.version}/lib/ism330dl/examples`}><code>lib/ism330dl/examples</code></a>. Ils écrivent leurs messages en anglais et n'utilisent pas l'écran : il garde l'image laissée par le programme précédent, ce n'est pas une panne ;
- les trois jeux et le niveau à bulle, `spirit_level.py`, `maze_game.py` et `falling_blocks.py`, sont des programmes du dépôt d'exemples [micropython-steami-sample](https://github.com/steamicc/micropython-steami-sample), chacun dans son dossier, que le lien **Dossier** sous son code ouvre. Ils sont écrits en français, avec la couche `steami` pour l'écran et les boutons.

La page [Mouvement](../../explorer/mouvement/index.md) donne la façon la plus simple de lire le mouvement, avec les classes `Accelerometer` et `Gyroscope` de la couche `steami` ; ici, les exemples utilisent directement le driver du composant.

Chaque exemple a un bouton **Essayer sur la carte** (voir [Premier essai pas à pas](../../demarrer/premier-essai.md)). Aucun ne modifie la carte de façon durable, et aucun ne s'arrête de lui-même : tous tournent jusqu'à un clic sur **Arrêter**.

## Le driver en bref

Les six exemples créent le driver de la même façon et utilisent ces fonctions du driver `ISM330DL` :

- `ISM330DL(I2C("I2CINT"))` crée le driver sur le [bus I²C interne](../../explorer/broches/i2c.md#bus-interne-i2c1) de la carte, où le composant répond à l'adresse `0x6B`.
- À sa création, le driver vérifie que le composant répond avec son identifiant (`0x6A`), le redémarre, puis règle ses deux capteurs : 104 mesures par seconde chacun, une plage de ±2 g pour l'accéléromètre et de ±250 dps pour le gyroscope. Il attend ensuite 20 ms, deux périodes de mesure, pour que les registres du composant contiennent une mesure faite avec ces réglages : la première lecture d'un exemple est donc déjà juste. Après la création, le composant mesure en continu, à son propre rythme. Si un autre composant répond à l'adresse avec un autre identifiant, la création lève `ISM330DLNotFound` ; si rien ne répond, elle lève `ISM330DLIOError` (`Read register 0x0F`). Les deux sont des `OSError`, et aucun exemple ne les intercepte : le programme s'arrête sur l'erreur.
- `acceleration_g()` renvoie l'accélération des trois axes, en g, dans un tuple `(x, y, z)`. Le composant donne pour chaque axe un nombre entier, de −32768 à 32767, que le driver multiplie par 0,061 millième de g, la sensibilité de la plage ±2 g. Cette plage est la plus fine, mais une secousse vive la dépasse : la valeur plafonne alors vers 2 g. `acceleration_ms2()`, que les exemples n'utilisent pas, donne la même accélération en m/s², multipliée par 9,80665.
- `gyroscope_dps()` renvoie de la même façon la vitesse de rotation autour des trois axes, en dps : le nombre entier est multiplié par 8,75 millièmes de dps. Un geste vif du poignet peut dépasser la plage de ±250 dps : la valeur plafonne alors. `gyroscope_rads()`, que les exemples n'utilisent pas non plus, donne la même vitesse en radians par seconde.
- `temperature()` renvoie la température de la puce, en °C, calculée par 25 + (nombre brut / 256).
- `orientation()` et `motion()` interprètent ces mesures : la première déduit de l'accélération la position de la carte, la seconde déduit du gyroscope le type de rotation en cours. Elles renvoient du texte, comme `SCREEN_UP`, et sont détaillées avec les exemples [`static_orientation.py`](#orientation) et [`motion_orientation.py`](#motion).
- `power_off()` met les deux capteurs en veille. Les exemples du niveau à bulle et du labyrinthe l'appellent en s'arrêtant. Une lecture faite ensuite rallume le composant avec ses réglages, puis attend une mesure, une demi-seconde au plus.

Une lecture qui échoue sur le bus I²C lève une `ISM330DLIOError` : sans `try`, le programme s'arrête sur l'erreur.

Deux points du driver comptent pour comprendre les exemples :

- Une lecture n'attend pas de nouvelle mesure : elle lit la dernière que le composant a rangée dans ses registres. À 104 mesures par seconde, il en arrive une nouvelle toutes les 10 ms environ : avec les pauses des exemples, de 20 à 500 ms, chaque lecture est récente. En revanche, ce qui se passe entre deux lectures n'est pas vu.
- Le driver créé dans le programme garde la plage de ±2 g et n'applique aucune calibration. La classe `Accelerometer` de la couche `steami`, elle, règle l'accéléromètre sur ±8 g et applique la calibration de l'accéléromètre enregistrée dans la zone de configuration de la carte, s'il y en a une (voir [Mouvement](../../explorer/mouvement/index.md)).

Le composant peut aussi signaler ses mesures sur une ligne d'interruption reliée au microcontrôleur (`INT_ACC`, broche PC13). Le driver ne s'en sert pas : tout passe par le bus I²C.

## `basic_read.py` {#basicreader}

**Ce qu'on observe** : la console écrit `ISM330DL example: basic read`, une ligne vide, puis, deux fois par seconde, une ligne avec l'accélération sur les trois axes, sous `A[g]`, la vitesse de rotation, sous `G[dps]`, et la température, sous `T`. Carte posée à plat, écran vers le haut, immobile, une ligne a cette forme (les valeurs varient d'une carte à l'autre) :

```text
A[g]=(-0.03,-0.01,-1.00)  G[dps]=(+1.0,-1.8,+0.2)  T=22.1°C
```

Le troisième nombre de `A[g]` vaut environ −1 g, les deux premiers environ 0, et les trois vitesses de rotation restent proches de 0, à 1 ou 2 dps près. Posée sur un de ses bords, c'est le premier ou le deuxième nombre qui s'approche de +1 g ou de −1 g : c'est ainsi qu'on repère les axes x et y. Quand on fait tourner la carte, les vitesses de rotation s'écartent de 0 le temps du mouvement, puis y reviennent.

```python file=.external/micropython-steami-lib/lib/ism330dl/examples/basic_read.py

```

**Comment ça marche** : c'est l'équivalent du croquis Arduino [BasicReader](../../../arduino/reference/exemples/ism330dl.md#basicreader), sur une seule ligne par lecture. Le programme appelle les trois lectures à la suite, puis écrit les trois mesures : l'accélération au centième de g, la vitesse de rotation au dixième de dps, la température au dixième de degré. Le format `{:+.2f}` écrit toujours le signe, `+` ou `-`, pour que les colonnes restent alignées.

Au repos, quelle que soit la position de la carte, la pesanteur se répartit entre les trois axes : la longueur du vecteur, √(x² + y² + z²), reste proche de 1 g. Les valeurs ne tombent pas exactement sur 0 ou 1 g : chaque axe a un petit décalage propre à la puce, que la calibration de la zone de configuration sert à corriger. De même, le gyroscope immobile donne de petites valeurs, rarement exactement 0, à peu près les mêmes d'une ligne à l'autre.

La température est celle de la puce, pas forcément celle de l'air autour de la carte. Le driver la donne sans correction.

## `static_orientation.py` {#orientation}

**Ce qu'on observe** : la console écrit `ISM330DL orientation demo`, une ligne vide, puis, deux fois par seconde, la position de la carte. Posée à plat, écran vers le haut, la carte écrit `Orientation: SCREEN_UP` ; retournée, écran vers la table, `SCREEN_DOWN`. Posée sur un de ses bords, elle écrit `TOP_EDGE_DOWN`, `BOTTOM_EDGE_DOWN`, `RIGHT_EDGE_DOWN` ou `LEFT_EDGE_DOWN`. Penchée à mi-chemin entre deux de ces positions, elle écrit `MOVING`.

```python file=.external/micropython-steami-lib/lib/ism330dl/examples/static_orientation.py

```

**Comment ça marche** : `orientation()` lit l'accélération en g et compare chaque axe à un seuil de 0,75 g, dans cet ordre :

| Condition                              | Résultat           |
| -------------------------------------- | ------------------ |
| z > 0,75 g                             | `SCREEN_DOWN`      |
| z < −0,75 g                            | `SCREEN_UP`        |
| x > 0,75 g                             | `TOP_EDGE_DOWN`    |
| x < −0,75 g                            | `BOTTOM_EDGE_DOWN` |
| y > 0,75 g                             | `RIGHT_EDGE_DOWN`  |
| y < −0,75 g                            | `LEFT_EDGE_DOWN`   |
| tous les axes entre −0,75 g et +0,75 g | `MOVING`           |

Au repos, un axe dépasse 0,75 g quand il est à moins de 41° environ de la verticale. Deux axes ne peuvent pas dépasser ce seuil en même temps, puisque 0,75² + 0,75² dépasse 1 : l'ordre des tests ne compte que pendant un mouvement. Les noms des bords sont ceux que le driver associe aux axes x et y ; `basic_read.py` permet de vérifier quel axe correspond à quel bord.

Malgré son nom, `MOVING` ne détecte pas un mouvement : il veut dire qu'aucun axe n'est proche de la verticale. Une carte immobile, penchée à 45°, donne `MOVING`. À l'inverse, pendant une secousse, l'accéléromètre mesure aussi le mouvement de la main, et le résultat peut changer d'une ligne à l'autre : la position n'a de sens que carte immobile.

Le croquis Arduino équivalent, [Orientation](../../../arduino/reference/exemples/ism330dl.md#orientation), n'écrit une ligne que quand la position change. Ce programme-ci en écrit une toutes les 500 ms, même si la position ne change pas : carte immobile, la console répète la même ligne.

## `motion_orientation.py` {#motion}

**Ce qu'on observe** : la console écrit `ISM330DL gyroscope direction demo`, une ligne vide, puis, cinq fois par seconde, le type de rotation et sa vitesse. Carte immobile, la ligne est `Motion: STABLE  Speed: 0.0 dps`. Quand elle tourne, la ligne donne le type de rotation, par exemple `Motion: TURNING RIGHT  Speed: 85.3 dps`. Faire pivoter la carte à plat sur la table donne `TURNING RIGHT` ou `TURNING LEFT` selon le sens ; la pencher vers un côté ou l'autre donne `TILTING LEFT`, `TILTING RIGHT`, `TILTING UP` ou `TILTING DOWN`. Une carte qui reste penchée sans bouger donne `STABLE` : le gyroscope mesure la rotation, pas la position.

```python file=.external/micropython-steami-lib/lib/ism330dl/examples/motion_orientation.py

```

**Comment ça marche** : `motion()` lit la vitesse de rotation en dps et ne retient que l'axe qui tourne le plus vite, avec un seuil de 10 dps :

- si la rotation autour de z est la plus rapide des trois et dépasse 10 dps, le résultat est `TURNING RIGHT` quand elle est positive, `TURNING LEFT` quand elle est négative ;
- sinon, si la rotation autour de x est plus rapide que celle autour de y : `TILTING LEFT` au-dessus de +10 dps, `TILTING RIGHT` en dessous de −10 dps ;
- sinon, pour la rotation autour de y : `TILTING DOWN` au-dessus de +10 dps, `TILTING UP` en dessous de −10 dps ;
- dans tous les autres cas, `STABLE`.

La fonction renvoie deux valeurs : le type, en texte, et la vitesse de l'axe retenu, sans son signe, ou 0 pour `STABLE`. Les noms s'écrivent avec une espace, `TURNING RIGHT`, là où le driver Arduino écrit `TURNING_RIGHT`. Le seuil de 10 dps écarte les rotations très lentes, moins d'un tour en 36 s, et les petites valeurs que le gyroscope donne au repos. Une rotation qui combine plusieurs axes est nommée d'après le plus rapide. Les noms des sens (droite, gauche, haut, bas) sont ceux que le driver associe au signe de chaque axe.

Le programme lit le gyroscope toutes les 200 ms et écrit une ligne à chaque lecture, même quand rien ne change ; le croquis Arduino équivalent, [Motion](../../../arduino/reference/exemples/ism330dl.md#motion), n'écrit que les changements. Chaque ligne donne la vitesse de l'instant de la lecture : un coup très bref, entre deux lectures, peut passer inaperçu.

## `spirit_level.py` {#spiritlevel}

**Ce qu'on observe** : un niveau à bulle numérique. La console écrit un titre, `Niveau à bulle`, puis `Calibration... garder la carte à plat et immobile.` : pendant une seconde, la carte doit rester posée à plat, immobile. La console écrit ensuite le décalage mesuré, sous la forme `Décalage : ax=-0.031 g, ay=-0.012 g`, puis les deux lignes `Incliner la carte pour déplacer la bulle.` et `Ctrl-C pour arrêter.` L'écran montre une croix au centre, un carré autour du centre et une bulle ronde. Pencher la carte déplace la bulle ; d'après le commentaire de l'exemple, elle va vers le côté le plus haut, comme la bulle d'air d'un niveau. Quand la carte revient à plat, la bulle se place dans le carré et le fond passe du noir au gris foncé.

```python file=.external/micropython-steami-sample/examples/ism330dl/spirit-level/main.py

```

**Dossier** : <LienSample id="ism330dl/spirit-level" />.

**Comment ça marche** : au démarrage, le programme fait la moyenne de 20 lectures de l'accélération, à 50 ms d'intervalle, sur les axes x et y. Cette moyenne est le décalage de la carte au repos ; chaque lecture suivante le retranche. Le « à plat » du niveau est donc la position de la carte au démarrage : sur une table penchée, la bulle se centre sur la pente de la table. C'est une calibration propre au programme, oubliée à son arrêt ; elle n'a rien à voir avec celle de la zone de configuration.

<!-- cspell:disable-next-line -->

La carte est jugée à plat quand x et y restent tous deux à moins de 0,05 g, soit une pente de 3° environ. La bulle s'écarte du centre en proportion de l'accélération, limitée à ±1 g : 1 g la porte à 50 pixels du centre sur l'écran de 128 pixels. Le programme échange les axes x et y et change le signe de y pour que la bulle suive l'orientation de l'écran. Toutes les distances sont écrites pour un écran de 128 pixels et mises à l'échelle par `ecran.u()` : sur l'écran de 240 pixels de la V1c, la bulle mesure 15 pixels de rayon et s'écarte de 93 pixels au plus, et `ecran.k` double l'épaisseur des traits. Le gris du fond est `(68, 68, 68)`, le niveau 4 sur 15 de l'écran SSD1327 des V1a et V1b.

<!-- cspell:disable-next-line -->

L'écran est redessiné en entier toutes les 20 ms environ, plus le temps du dessin : effacé, puis la croix, le carré et la bulle. `ecran.begin()`, appelé tout au début, réserve la mémoire de l'image avant que le reste du programme n'en occupe.

À l'arrêt, par **Arrêter** ou par Ctrl-C, le programme écrit `Niveau à bulle arrêté.` ; son bloc `finally` efface l'écran et met l'ISM330DL en veille avec `power_off()`.

## `maze_game.py` {#mazegame}

**Ce qu'on observe** : un jeu de labyrinthe. La console écrit `Le labyrinthe démarre...`. L'écran affiche `LABYRINTHE`, un visage souriant et `Incliner !` pendant deux secondes, puis un labyrinthe de 11 × 11 cases : les murs en gris clair, le joueur en cercle blanc dans le coin en haut à gauche, l'arrivée en cercle gris dans le coin opposé. Pencher la carte déplace le joueur d'une case à la fois, tant qu'aucun mur ne bloque. Le titre en haut de l'écran compte les pas, `P:` suivi du nombre de pas joués, et donne le plus court chemin, `M:` suivi de sa longueur. À l'arrivée, l'écran affiche `GAGNE !`, le score en points, `Pas :` suivi du nombre de pas et `Meilleur :` suivi du meilleur nombre possible, pendant cinq secondes ; un nouveau labyrinthe commence ensuite.

```python file=.external/micropython-steami-sample/examples/ism330dl/maze-game/main.py

```

**Dossier** : <LienSample id="ism330dl/maze-game" />.

**Comment ça marche** : le labyrinthe est tiré au hasard à chaque partie par un **parcours en profondeur** (_recursive backtracker_) : partant d'une case, le programme creuse un passage vers une case voisine pas encore visitée, choisie au hasard, et revient en arrière quand il n'y en a plus. Le labyrinthe obtenu est parfait : entre deux cases, il existe un seul chemin sans détour. L'algorithme de **Dijkstra** en calcule ensuite la longueur, du départ à l'arrivée : c'est le nombre affiché après `M:`.

Toutes les 200 ms, `read_direction()` lit l'accélération et retient l'axe le plus penché, x ou y, s'il dépasse 0,3 g, soit une pente de 17° environ ; en dessous, le joueur ne bouge pas. Le signe de x est inversé, pour que pencher la carte vers le bord que le driver appelle haut (`TOP_EDGE_DOWN`) fasse monter le joueur. Chaque pas réussi compte, retours en arrière compris. Le score vaut 1000 points si le joueur n'a pas fait plus de pas que le plus court chemin, sinon 1000 × (plus court chemin / pas joués) : deux fois plus de pas que nécessaire donnent 500 points.

<!-- cspell:disable-next-line -->

La taille des cases est calculée pour que les quatre coins du labyrinthe restent dans l'écran rond : 7 pixels sur l'écran de 128 pixels, 14 pixels sur celui de la V1c. Le titre est écrit par `ecran.title()`, l'écran de départ et celui de la victoire par `ecran.face()`, `ecran.value()` et `ecran.subtitle()` (voir [Écran](../../explorer/ecran/index.md)).

À l'arrêt, par **Arrêter** ou par Ctrl-C, le programme écrit `Labyrinthe arrêté.` ; son bloc `finally` efface l'écran et met l'ISM330DL en veille.

## `falling_blocks.py` {#fallingblocks}

<!-- cspell:disable-next-line -->

**Ce qu'on observe** : un jeu de pièces qui tombent. L'écran affiche `BLOCS TOMBANTS` et les commandes : `Pencher=bouger` (pencher pour déplacer), `Secouer=tourner` (secouer pour tourner), `B=tourner`, `A=lacher`, puis `A pour jouer`. Un appui sur le bouton A lance la partie. Des pièces de quatre carrés tombent dans une grille de 10 × 20 cases ; pencher la carte à gauche ou à droite déplace la pièce, une secousse ou le bouton B la fait tourner, et A la lâche d'un coup. Une silhouette grise montre où la pièce va se poser. Chaque ligne complète disparaît et rapporte des points ; à droite de la grille, l'écran affiche le score (`PTS`), le niveau (`NIV`), le nombre de lignes (`LIG`) et la pièce suivante (`SUI`). Quand une nouvelle pièce n'a plus la place d'entrer, l'écran affiche `FIN DE`, `PARTIE`, le score (`PTS:`) et `B=rejouer` : B relance une partie. Ce programme n'écrit rien dans la console.

```python file=.external/micropython-steami-sample/examples/ism330dl/falling-blocks/main.py

```

**Dossier** : <LienSample id="ism330dl/falling-blocks" />.

**Comment ça marche** : à chaque tour de boucle, environ toutes les 30 ms plus le temps du dessin, le programme lit l'accélération une fois et s'en sert de deux façons :

- **Pencher** : si l'axe y dépasse +0,35 g, soit une pente de 20° environ, la pièce va d'une colonne à droite, et en dessous de −0,35 g d'une colonne à gauche. Un déplacement au plus toutes les 180 ms : en gardant la carte penchée, la pièce avance de colonne en colonne.
- **Secouer** : si la longueur du vecteur accélération, √(x² + y² + z²), dépasse 1,8 g, la pièce tourne d'un quart de tour. Au repos, cette longueur vaut environ 1 g : seule une secousse franche la fait monter au-dessus de 1,8 g, sous le plafond de 2 g par axe de la plage du driver. Une rotation au plus toutes les 400 ms, et le bouton B partage ce délai.

Les boutons A et B sont lus avec `Buttons.is_pressed()`, de la couche `steami`. Une rotation qui ferait sortir la pièce de la grille ou chevaucher une case occupée est refusée : la pièce garde sa position.

La pièce descend d'une case toutes les 600 ms. Quand elle ne peut plus descendre, elle se fixe, les lignes complètes disparaissent, et une nouvelle pièce, tirée au hasard, apparaît en haut. Une ligne rapporte 100 points, deux lignes d'un coup 300, trois 500 et quatre 800, multipliés par le niveau. Le niveau monte de 1 toutes les 10 lignes, et chaque niveau accélère la chute de 50 ms, jusqu'à une case toutes les 100 ms. Le panneau n'affiche que les cinq premiers chiffres du score.

<!-- cspell:disable-next-line -->

Les couleurs des pièces sont celles de la palette de 16 couleurs de la V1c, comme dans le croquis Arduino du même jeu ; l'écran SSD1327 des V1a et V1b les montre en niveaux de gris. Les dimensions sont écrites pour l'écran de 128 pixels et mises à l'échelle par `ecran.u()` : une case mesure 5 pixels sur les V1a et V1b, 9 pixels sur la V1c.

Ce programme n'a pas de bloc `finally` : après **Arrêter**, l'écran garde la dernière image du jeu.
