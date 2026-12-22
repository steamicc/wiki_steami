---
title: Exemples ISM330DL
sidebar_label: ISM330DL (mouvement)
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import TOCInline from '@theme/TOCInline';

# Exemples ISM330DL : accéléromètre et gyroscope

L'ISM330DL réunit deux capteurs de mouvement dans une même puce. L'**accéléromètre** mesure l'accélération le long de trois axes, x, y et z, en **g** : 1 g vaut 9,81 m/s², l'accélération de la pesanteur. Le **gyroscope** mesure la vitesse de rotation autour de ces trois axes, en **degrés par seconde** (dps) : 360 dps, c'est un tour complet en une seconde. La puce mesure aussi sa propre température.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

Un accéléromètre immobile ne mesure pas 0 : il ressent le support qui l'empêche de tomber, et mesure 1 g dirigé vers le haut. C'est ce qui permet de savoir comment la carte est tenue : l'axe vertical mesure environ +1 g ou −1 g, selon son sens, et les deux autres environ 0. Carte posée à plat, écran vers le haut, l'axe z mesure environ −1 g : il est donc orienté vers le dos de la carte. Pour les axes x et y, le plus simple est de les repérer avec [BasicReader](#basicreader), en posant la carte sur chacun de ses bords. Le gyroscope, lui, ne mesure que la rotation en cours : carte immobile, il donne environ 0, quelle que soit sa position.

Le composant monté sur la carte est l'ISM330DLC de STMicroelectronics (référence ISM330DLCTR) ; la bibliothèque l'appelle ISM330DL. Il est monté sur les trois releases de la carte, **V1a, V1b et V1c** (voir [Révisions de la carte](/docs/hardware/revisions)) : les six exemples de cette page marchent sur toutes les cartes. Les trois derniers dessinent sur l'écran avec la classe `SteamiScreen` (voir [Écran](../../explorer/ecran/index.md)), qui choisit l'écran de la release : l'écran rond GC9A01 de 240 × 240 pixels, en couleurs, sur la V1c, l'écran SSD1327 de 128 × 128 pixels, en 16 niveaux de gris, sur les V1a et V1b. Les caractéristiques du composant, sa fiche technique et son schéma sont sur la page [Accéléromètre / Gyroscope ISM330DLC](/docs/hardware/main-components/sensors/ism330dlc).

Cette page présente deux familles d'exemples. Les trois premiers, BasicReader, Orientation et Motion, sont ceux de la bibliothèque STeaMi, dans **Fichier → Exemples → STeaMi → ISM330DL** de l'Arduino IDE ; ils écrivent leurs messages en anglais. Les trois derniers, DigitalLevel, TiltMaze et FallingBlocks, viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample) et écrivent les leurs en français. Les trois premiers n'utilisent pas l'écran : il garde l'image laissée par le programme précédent, ce n'est pas une panne. La page [Capteurs](../../explorer/mouvement/index.md) donne la façon la plus simple de lire le mouvement, avec les classes `SteamiAccelerometer` et `SteamiGyroscope` ; ici, les exemples utilisent directement le driver du composant.

## Le driver en bref

Les six exemples créent le driver de la même façon et utilisent ces fonctions du driver `SteamiISM330DL` :

- `SteamiISM330DL imu(Steami.wire());` crée le driver sur le [bus I²C interne](../../demarrer/installation.md#le-bus-ic-interne) de la carte, où le composant répond à l'adresse `0x6B`.
- `begin()` vérifie que le composant répond avec son identifiant (`0x6A`), le redémarre, puis règle ses deux capteurs : 104 mesures par seconde chacun, une plage de ±2 g pour l'accéléromètre et de ±250 dps pour le gyroscope. Après `begin()`, le composant mesure en continu, à son propre rythme. Si le composant ne répond pas, `begin()` renvoie `false` et les exemples écrivent `ISM330DL not detected.` puis s'arrêtent.
- `accelerationG(v)` range l'accélération des trois axes, en g, dans une variable `SteamiISM330DL::Vector3` (`v.x`, `v.y` et `v.z`). Le composant donne pour chaque axe un nombre entier, de −32768 à 32767, que le driver multiplie par 0,061 millième de g, la sensibilité de la plage ±2 g. Cette plage est la plus fine, mais une secousse vive la dépasse : la valeur plafonne alors vers 2 g. `accelerationMs2(v)`, que les exemples n'utilisent pas, donne la même accélération en m/s², multipliée par 9,80665.
- `gyroscopeDps(v)` range de la même façon la vitesse de rotation autour des trois axes, en dps : le nombre entier est multiplié par 8,75 millièmes de dps. Un geste vif du poignet peut dépasser la plage de ±250 dps : la valeur plafonne alors. `gyroscopeRads(v)`, que les exemples n'utilisent pas non plus, donne la même vitesse en radians par seconde.
- `temperature(t)` range la température de la puce, en °C, calculée par 25 + (nombre brut / 256).
- `orientation(o)` et `motion(m)` interprètent ces mesures : la première déduit de l'accélération la position de la carte, la seconde déduit du gyroscope le type de rotation en cours. Elles sont détaillées avec les exemples [Orientation](#orientation) et [Motion](#motion). `orientationToString()` et `motionToString()` transforment leur résultat en texte, comme `SCREEN_UP`, pour l'écrire sur la console.
- `accelerationRaw(raw)` range les trois nombres entiers de l'accéléromètre, sans conversion, dans une variable `SteamiISM330DL::RawVector`. Seul [TiltMaze](#tiltmaze) s'en sert, pour tirer ses labyrinthes au hasard.
- `setAccelOffset(x, y, z)` retient un décalage par axe, en g, que `accelerationG()` retranche ensuite de chaque lecture ; `accelOffset()` rend le décalage retenu. Ce décalage reste dans la mémoire du programme : rien n'est écrit dans le composant ni sur la carte, et il est perdu au redémarrage. [DigitalLevel](#digitallevel) s'en sert pour faire son zéro.

Toutes ces fonctions de lecture renvoient `true` si la lecture a réussi, et `false` si le composant n'a pas répondu ; dans ce cas, la variable n'est pas remplie : BasicReader, Orientation et Motion n'écrivent rien pour ce tour, et les trois autres exemples passent la lecture manquée.

Deux points du driver comptent pour comprendre les exemples :

- Une lecture n'attend pas de nouvelle mesure : elle lit la dernière que le composant a rangée dans ses registres. À 104 mesures par seconde, il en arrive une nouvelle toutes les 10 ms environ : avec les pauses des exemples, chaque lecture est récente. En revanche, ce qui se passe entre deux lectures n'est pas vu.
- Le driver créé dans le programme garde la plage de ±2 g et ne reçoit pas la calibration `ca` de la zone de configuration du DAPLink. La classe `SteamiAccelerometer`, elle, règle l'accéléromètre sur ±8 g et applique cette calibration (voir [Capteurs](../../explorer/mouvement/index.md)).

Le composant peut aussi signaler ses mesures sur une ligne d'interruption reliée au microcontrôleur (`INT_ACC`, broche PC13). Le driver ne s'en sert pas : tout passe par le bus I²C.

## BasicReader {#basicreader}

**Ce qu'on observe** : la console écrit `ISM330DL ready.`, puis, environ trois fois par seconde, un bloc en trois parties : l'accélération sur les trois axes, sous `Acceleration (g)`, la vitesse de rotation, sous `Gyroscope (dps)`, et la température. Carte posée à plat, écran vers le haut, immobile, un bloc ressemble par exemple à ceci :

```text
Acceleration (g)
X: -0.029
Y: -0.014
Z: -1.004

Gyroscope (dps)
X: 1.01
Y: -1.85
Z: 0.20

Temperature: 22.1 °C
```

Z vaut environ −1 g, X et Y environ 0, et les trois vitesses de rotation restent proches de 0, à 1 ou 2 dps près. Le tout premier bloc, écrit juste après le démarrage, peut s'écarter des suivants : sur la carte essayée, il donnait `Z: -0.252`, puis `Z: -1.004` dès le bloc suivant (voir plus bas). Posée sur un de ses bords, c'est X ou Y qui s'approche de +1 g ou de −1 g : c'est ainsi qu'on repère les axes. Quand on fait tourner la carte, les vitesses de rotation s'écartent de 0 le temps du mouvement, puis y reviennent.

```cpp file=.external/arduino-steami/examples/ISM330DL/BasicReader/BasicReader.ino

```

**Comment ça marche** : le programme appelle les trois lectures à la suite et n'écrit le bloc que si les trois ont réussi : avec `&&`, une lecture qui échoue arrête la suite, et rien n'est écrit pour ce tour. Il écrit l'accélération au millième de g et la vitesse de rotation au centième de dps.

Au repos, quelle que soit la position de la carte, la pesanteur se répartit entre les trois axes : la longueur du vecteur, √(x² + y² + z²), reste proche de 1 g. Les valeurs ne tombent pas exactement sur 0 ou 1 g : chaque axe a un petit décalage propre à la puce, que la calibration `ca` sert à corriger. De même, le gyroscope immobile donne de petites valeurs, rarement exactement 0 : sur la carte essayée, posée sur une table, environ 1 dps autour de x, −1,8 dps autour de y et 0,2 dps autour de z, à peu près les mêmes d'un bloc à l'autre.

Le premier bloc vient d'une lecture faite aussitôt après `begin()`. Comme une lecture n'attend pas de nouvelle mesure, elle peut tomber avant que le composant, qui vient d'être redémarré, ait rangé une mesure stable dans ses registres : la valeur lue est alors fausse. Dès le tour suivant, 300 ms plus tard, les mesures sont régulières.

La température est celle de la puce, pas forcément celle de l'air autour de la carte. Le driver la donne sans correction.

<EssayerExemple id="ISM330DL/BasicReader" />

## Orientation {#orientation}

**Ce qu'on observe** : la console écrit `Rotate the board...`, puis une ligne à chaque changement de position. Posée à plat, écran vers le haut, la carte écrit `Orientation: SCREEN_UP` ; retournée, écran vers la table, `SCREEN_DOWN`. Posée sur un de ses bords, elle écrit `TOP_EDGE_DOWN`, `BOTTOM_EDGE_DOWN`, `RIGHT_EDGE_DOWN` ou `LEFT_EDGE_DOWN`. Penchée à mi-chemin entre deux de ces positions, elle écrit `MOVING`.

```cpp file=.external/arduino-steami/examples/ISM330DL/Orientation/Orientation.ino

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

Au repos, un axe dépasse 0,75 g quand il est à moins de 41° environ de la verticale. Deux axes ne peuvent pas dépasser ce seuil en même temps, puisque 0,75² + 0,75² dépasse 1 : l'ordre des tests ne compte que pendant un mouvement. Les noms des bords sont ceux que le driver associe aux axes x et y ; BasicReader permet de vérifier quel axe correspond à quel bord.

Malgré son nom, `MOVING` ne détecte pas un mouvement : il veut dire qu'aucun axe n'est proche de la verticale. Une carte immobile, penchée à 45°, donne `MOVING`. À l'inverse, pendant une secousse, l'accéléromètre mesure aussi le mouvement de la main, et le résultat peut changer plusieurs fois : la position n'a de sens que carte immobile.

Le programme lit la position toutes les 300 ms et ne l'écrit que quand elle change, grâce à la variable `lastOrientation`. Elle vaut `MOVING` au départ : une position nette est donc écrite dès le début, une carte penchée n'est annoncée que quand elle prend une position nette. La toute première lecture, faite aussitôt après `begin()`, peut tomber avant que l'accéléromètre ait une mesure stable (voir [BasicReader](#basicreader)) : elle donne alors `MOVING`, qui n'est pas écrit, et la position arrive au tour suivant, 300 ms plus tard. Ces premières lignes arrivent bien dans la console : juste après le téléversement, une carte posée à plat, écran vers le haut, affiche :

```text
Rotate the board...
Orientation: SCREEN_UP
```

<EssayerExemple id="ISM330DL/Orientation" />

## Motion {#motion}

**Ce qu'on observe** : la console écrit `Move the board...`, puis rien tant que la carte ne tourne pas. Quand elle tourne, une ligne donne le type de rotation et sa vitesse, par exemple `Motion: TURNING_RIGHT (85.3 dps)` ; quand elle s'arrête, `Motion: STABLE`. Faire pivoter la carte à plat sur la table donne `TURNING_RIGHT` ou `TURNING_LEFT` selon le sens ; la pencher vers un côté ou l'autre donne `TILTING_LEFT`, `TILTING_RIGHT`, `TILTING_UP` ou `TILTING_DOWN`. Une carte qui reste penchée sans bouger donne `STABLE` : le gyroscope mesure la rotation, pas la position.

```cpp file=.external/arduino-steami/examples/ISM330DL/Motion/Motion.ino

```

**Comment ça marche** : `motion()` lit la vitesse de rotation en dps et ne retient que l'axe qui tourne le plus vite, avec un seuil de 10 dps :

- si la rotation autour de z est la plus rapide des trois et dépasse 10 dps, le résultat est `TURNING_RIGHT` quand elle est positive, `TURNING_LEFT` quand elle est négative ;
- sinon, si la rotation autour de x est plus rapide que celle autour de y : `TILTING_LEFT` au-dessus de +10 dps, `TILTING_RIGHT` en dessous de −10 dps ;
- sinon, pour la rotation autour de y : `TILTING_DOWN` au-dessus de +10 dps, `TILTING_UP` en dessous de −10 dps ;
- dans tous les autres cas, `STABLE`.

La fonction range le type dans le champ `type` de la variable `SteamiISM330DL::Motion`, et dans son champ `value` la vitesse de l'axe retenu, sans son signe. Le seuil de 10 dps écarte les rotations très lentes, moins d'un tour en 36 s, et les petites valeurs que le gyroscope donne au repos : 2 dps au plus sur la carte essayée, bien en dessous du seuil. Une rotation qui combine plusieurs axes est nommée d'après le plus rapide. Les noms des sens (droite, gauche, haut, bas) sont ceux que le driver associe au signe de chaque axe.

Le programme lit le gyroscope toutes les 100 ms et n'écrit une ligne que quand le type de rotation change, grâce à la variable `lastMotion`. Elle vaut `STABLE` au départ : carte immobile, la console n'écrit rien après `Move the board...`, et c'est bien ce qu'elle montre juste après le téléversement, carte posée sur une table. La vitesse écrite est celle de la première lecture du nouveau mouvement : elle n'est pas mise à jour tant que la carte continue de tourner dans le même sens. Comme chaque lecture ne voit que la vitesse de l'instant, un coup très bref, entre deux lectures, peut passer inaperçu.

<EssayerExemple id="ISM330DL/Motion" />

## DigitalLevel {#digitallevel}

**Ce qu'on observe** : un niveau à bulle sur l'écran. Au démarrage, la console écrit une ligne de la bibliothèque qui donne la release de la carte et la façon dont elle a été trouvée (voir [Comment la carte est reconnue](../../explorer/avance/carte.md#comment-la-carte-est-reconnue)), puis `Incliner la carte. A : mettre le niveau à zéro, B : annuler le zéro.` L'écran montre le titre `Niveau` en haut, un anneau gris foncé traversé d'une croix, un petit cercle gris au centre et une bulle ronde, pleine. Sous l'anneau, l'angle de la carte avec l'horizontale est écrit au dixième de degré, par exemple `2.4 deg`. Carte posée écran vers le haut, la pencher déplace la bulle vers le côté le plus haut, comme la bulle d'air d'un niveau. Quand l'angle passe sous 1°, la bulle et le texte passent au vert, le texte devient `A PLAT` et la console écrit `A plat.` ; quand il repasse au-dessus de 1,5°, la bulle redevient blanche, l'angle revient et la console écrit `Pas à plat.`

Un appui sur A fait le zéro du niveau sur la surface où la carte est posée : l'écran affiche `Mise a zero` et `ne pas bouger` pendant la mesure, moins d'une demi-seconde, puis la console écrit le décalage retenu sur x et y, en g, après `Décalages du zéro (g) :`. Tant que la carte reste à sa place, la bulle revient alors au centre. Un appui sur B oublie ce zéro, et la console écrit `Zéro annulé.`

Sur les V1a et V1b, l'écran est en niveaux de gris : le vert y devient un gris clair, le niveau 12 sur 15, un peu plus sombre que le blanc de la bulle.

```cpp file=.external/arduino-steami-sample/examples/ism330dl/spirit-level/spirit-level.ino

```

**Comment ça marche** : `screen.begin()` vient en premier dans `setup()`, tant que la mémoire est encore libre (voir [Écran](../../explorer/ecran/index.md)) : l'image de l'écran occupe 8 192 octets sur une V1a ou une V1b, et 115 200 octets d'un seul bloc sur une V1c. Pour choisir l'écran, `screen.begin()` reconnaît la release de la carte : c'est ce qui écrit la première ligne de la console. `buttons.begin()` prépare ensuite la lecture des boutons, puis le programme vérifie l'ISM330DL avec `begin()`. S'il ne répond pas, il écrit `ISM330DL absent.` dans la console, le titre `Niveau` et, en rouge, `ISM330DL` et `absent` en bas de l'écran, puis s'arrête.

Le programme ne dessine pas chaque lecture telle quelle : il la lisse. Chaque nouvelle lecture ne compte que pour 30 % (`SMOOTHING`), le reste vient des lectures précédentes. Les petites secousses sont ainsi amorties, et la bulle suit un mouvement avec un léger retard : après un changement de position, elle a fait presque tout le chemin au bout d'une dizaine d'images. Les valeurs lissées partent de la lecture faite juste après `begin()`, qui peut tomber avant une mesure stable (voir [BasicReader](#basicreader)) : la bulle rejoint alors sa place en quelques images.

L'angle est celui entre la verticale et l'axe z, perpendiculaire à l'écran : sa tangente vaut √(x² + y²) / |z|. Avec la valeur absolue de z, la carte posée écran contre la table donne le même angle. Deux seuils décident de l'état : sous 1° (`LEVEL_DEG`), la carte devient à niveau ; elle ne l'est plus qu'au-dessus de 1,5° (`UNLEVEL_DEG`). L'écart entre les deux évite que l'état change sans arrêt quand l'angle hésite autour de la limite. La console n'écrit une ligne qu'au changement d'état.

La bulle part du centre vers le côté le plus haut, à l'opposé du côté qui descend. Ce côté vient de x et y, avec la convention de `orientation()` (voir [Orientation](#orientation)) : x est positif quand le bord du haut descend, y quand le bord droit descend. La bulle s'écarte du centre en proportion de l'angle, et arrive au bord de l'anneau à 15° (`FULL_SCALE_DEG`) et au-delà. Les tailles sont écrites pour l'écran de 128 pixels et multipliées par la largeur de l'écran divisée par 128 : l'anneau mesure 34 pixels de rayon sur les V1a et V1b et 63 sur la V1c, la bulle 8 et 15, le cercle du centre 10 et 18. Chaque tour refait toute l'image (effacement, titre, anneau, croix, cercle du centre, bulle, texte), puis `show()` l'envoie d'un coup, sans scintillement. Un tour dure 50 ms (`LOOP_MS`) : le programme retire de sa pause le temps du dessin, et ne fait pas de pause si le dessin a pris plus longtemps.

Le zéro est fait par la fonction `zeroLevel()`. Elle efface d'abord le décalage du driver, fait la moyenne de 20 lectures (`ZERO_SAMPLES`) à 20 ms d'intervalle, puis la retient avec `setAccelOffset()` pour x et y ; z garde un décalage nul, puisqu'il porte la pesanteur. Ensuite, `accelerationG()` retranche ce décalage : la position du zéro donne environ 0 sur x et y, donc un angle proche de 0°. Sur une table un peu penchée, le niveau indique `LEVEL` sur la pente de la table. Ce zéro reste dans la mémoire du programme et se perd au redémarrage ; il n'a rien à voir avec la calibration `ca` de la zone de configuration.

Les boutons sont lus par `SteamiButtons`, avec `wasPressed()` : un appui bref fait pendant le dessin d'une image n'est pas perdu, il est trouvé au tour suivant (voir [Les appuis brefs entre deux appels](../../explorer/led-boutons/boutons.md#les-appuis-brefs-entre-deux-appels)). Un tour traite A ou B, pas les deux : quand A a été appuyé, B n'est lu qu'au tour suivant.

La page MicroPython décrit un niveau voisin, [`spirit_level.py`](../../../micropython/reference/exemples/ism330dl.md#spiritlevel) : il fait son zéro tout seul au démarrage, au lieu d'attendre un appui sur A, et juge la carte à plat d'après l'accélération, à moins de 0,05 g sur x et sur y, plutôt que d'après un angle.

<EssayerExemple id="ism330dl/spirit-level" source="sample" />

## TiltMaze {#tiltmaze}

**Ce qu'on observe** : un jeu de labyrinthe. Au démarrage, la console écrit la ligne de la bibliothèque qui donne la release de la carte, puis `Nouveau labyrinthe, chemin le plus court :` suivi de la longueur du plus court chemin, en pas, et de `pas.` Pendant deux secondes, l'écran affiche le titre `LABYRINTHE`, un visage souriant et `Incliner !`. Il montre ensuite un labyrinthe de 11 × 11 cases : les murs en bleu, la bille en disque blanc dans le coin en haut à gauche, l'arrivée en disque vert dans le coin opposé. Pencher la carte fait rouler la bille d'une case vers le côté le plus bas, puis d'une autre tant que la carte reste penchée, jusqu'à un mur.

À l'arrivée, la console écrit `Arrivée en`, le nombre de pas, puis `pas, score` et le score. Pendant quatre secondes, l'écran affiche `GAGNE !` en vert, le score en grand avec l'unité `pts`, puis `Pas :` et `Meilleur :`, suivis du nombre de pas joués et du plus court chemin. Une nouvelle partie commence ensuite, avec un autre labyrinthe, par le même écran de départ. Le jeu ne s'arrête pas de lui-même.

Sur les V1a et V1b, l'écran est en niveaux de gris : les murs y sont gris moyen (niveau 6 sur 15), l'arrivée gris clair (niveau 12) et la bille blanche.

```cpp file=.external/arduino-steami-sample/examples/ism330dl/maze-game/maze-game.ino

```

**Comment ça marche** : comme dans [DigitalLevel](#digitallevel), `screen.begin()` vient en premier dans `setup()`. La fonction `layout()` calcule ensuite la place du labyrinthe, puis le programme vérifie l'ISM330DL avec `begin()`. S'il ne répond pas, il écrit `ISM330DL absent.` dans la console, le titre `LABYRINTHE` et, en rouge, `ISM330DL` et `absent` sur l'écran, puis s'arrête.

Pour que chaque démarrage donne d'autres labyrinthes, le programme prépare le tirage au hasard avec `randomSeed()` : il mélange le compteur de microsecondes du microcontrôleur, `micros()`, avec huit lectures brutes de l'accéléromètre, à 10 ms d'intervalle, dont les plus petites variations ne se répètent pas d'un démarrage à l'autre.

Le labyrinthe est une grille de 11 × 11 cases dont le bord n'est fait que de murs. Les cases de ligne et de colonne impaires sont des salles, 5 × 5 en tout ; les autres sont des murs, tant qu'aucun passage ne les a creusées. La fonction `generateMaze()` le tire au hasard par un **parcours en profondeur** : partant de la salle du départ, elle ouvre un passage vers une salle voisine pas encore visitée, choisie au hasard, en retirant le mur qui les sépare, et revient en arrière quand il n'y en a plus. Elle garde le chemin parcouru dans un tableau, au lieu de s'appeler elle-même. Le labyrinthe obtenu est parfait : entre deux cases, il existe un seul chemin sans détour. La fonction `shortestPath()` en mesure ensuite la longueur, du départ à l'arrivée, par un **parcours en largeur** : c'est le nombre écrit après `shortest path:`. Les pas se comptent en cases : passer d'une salle à la suivante prend deux pas, et le plus court chemin ne descend jamais sous 16 pas, 8 vers le bas et 8 vers la droite.

Toutes les 180 ms (`MOVE_PERIOD_MS`), la fonction `rollBall()` lit l'accélération et cherche le côté le plus bas de l'écran : la droite quand y est positif, le haut quand x est positif (voir [Orientation](#orientation)). Elle essaie d'abord l'axe le plus penché, s'il dépasse 0,30 g (`TILT_THRESHOLD_G`), soit une pente de 17° environ. Si un mur bloque, elle essaie l'autre axe, s'il dépasse lui aussi ce seuil : en gardant la carte penchée en diagonale, la bille se glisse dans un couloir de côté dès qu'elle passe devant. Quand la bille bouge, le programme compte un pas et redessine le labyrinthe ; sinon, l'image reste à l'écran.

Chaque pas compte, retours en arrière compris. Le score vaut 1000 points si la bille n'a pas fait plus de pas que le plus court chemin, sinon 1000 × (plus court chemin / pas joués), arrondi à l'entier inférieur : deux fois plus de pas que nécessaire donnent 500 points.

Le labyrinthe tient dans le plus grand carré qui rentre dans l'écran rond, de côté rayon × √2 : 90 pixels sur les V1a et V1b, 169 sur la V1c. Une case mesure ce côté divisé par 11, soit 8 pixels sur les V1a et V1b et 15 sur la V1c, et le labyrinthe est centré. Les murs sont des carrés pleins ; la bille et l'arrivée sont des disques d'un rayon d'une demi-case moins un pixel. L'écran de départ utilise `title()`, `face()` et `subtitle()`, celui de la victoire `title()`, `value()` et `subtitle()` (voir [Écran](../../explorer/ecran/index.md)).

La page MicroPython décrit le même jeu, [`maze_game.py`](../../../micropython/reference/exemples/ism330dl.md#mazegame) : même labyrinthe de 11 × 11 cases, même seuil de 0,3 g et même score sur 1000 points ; le joueur y avance toutes les 200 ms.

<EssayerExemple id="ism330dl/maze-game" source="sample" />

## FallingBlocks {#fallingblocks}

<!-- cspell:disable-next-line -->

**Ce qu'on observe** : un jeu de pièces qui tombent. L'écran affiche `BLOCS TOMBANTS` et les commandes : `Pencher=bouger`, `Secouer=tourner`, `B=tourner`, `A=lacher` (lâcher), puis `A pour jouer`. Un appui sur le bouton A lance la partie. Des pièces de quatre carrés tombent dans une grille de 10 × 20 cases ; pencher la carte à gauche ou à droite déplace la pièce, une secousse ou le bouton B la fait tourner, et A la lâche d'un coup. Une silhouette gris foncé montre où la pièce va se poser. Chaque ligne complète disparaît et rapporte des points ; à droite de la grille, l'écran affiche le score (`PTS`), le niveau (`NIV`), le nombre de lignes (`LIG`) et la pièce suivante (`SUI`). Quand une nouvelle pièce n'a plus la place d'entrer, l'écran affiche `FIN DE`, `PARTIE`, le score après `PTS:` et `B=rejouer` : B relance une partie.

Après la ligne de la bibliothèque qui donne la release de la carte, le programme n'écrit rien dans la console, sauf si l'ISM330DL ne répond pas.

```cpp file=.external/arduino-steami-sample/examples/ism330dl/falling-blocks/falling-blocks.ino

```

**Comment ça marche** : comme dans [DigitalLevel](#digitallevel), `screen.begin()` vient en premier dans `setup()`. Si l'ISM330DL ne répond pas, le programme écrit `ISM330DL absent.` dans la console, le titre `Blocs tombants` et, en rouge, `ISM330DL` et `absent` sur l'écran, puis s'arrête.

Les boutons A et B sont lus directement sur leurs broches, `A_BUTTON` et `B_BUTTON`, avec `digitalRead()` : ils sont actifs à l'état bas, avec la résistance de tirage interne (`INPUT_PULLUP`). Sans `SteamiButtons`, un appui ne compte que si le bouton est encore enfoncé au moment de la lecture. Sur l'écran de départ, le programme lit A toutes les 50 ms, puis attend encore 200 ms après l'appui, pour ne pas le compter deux fois. Il prépare le tirage des pièces avec `randomSeed(micros())` à l'instant de cet appui, qui change à chaque fois : les pièces ne sont pas les mêmes d'une partie à l'autre.

À chaque tour de boucle, toutes les 30 ms (`LOOP_MS`) plus le temps du dessin, le programme lit l'accélération une fois et s'en sert de deux façons :

- **Pencher** : si l'axe y dépasse +0,35 g (`TILT_THRESHOLD_G`), soit une pente de 20° environ, la pièce va d'une colonne vers la droite, et en dessous de −0,35 g d'une colonne vers la gauche : elle va vers le bord qui descend. Un déplacement au plus toutes les 180 ms : en gardant la carte penchée, la pièce avance de colonne en colonne.
- **Secouer** : si la longueur du vecteur accélération, √(x² + y² + z²), dépasse 1,8 g (`SHAKE_THRESHOLD_G`), la pièce tourne d'un quart de tour. Au repos, cette longueur vaut environ 1 g : seule une secousse franche la fait monter au-dessus de 1,8 g, sous le plafond de 2 g par axe de la plage du driver. Une rotation au plus toutes les 400 ms, et le bouton B partage ce délai.

Le bouton A, s'il est enfoncé, pose aussitôt la pièce là où se trouve sa silhouette, puis le programme fait une pause de 150 ms. Garder A enfoncé lâche donc aussi les pièces suivantes, l'une après l'autre. Le bouton B tourne la pièce, puis le programme fait la même pause. Une rotation qui ferait sortir la pièce de la grille ou chevaucher une case occupée est refusée : la pièce garde sa position.

Les pièces sont les sept formes de quatre carrés : la barre, le carré, la bosse, les deux marches et les deux crochets. Chacune apparaît en haut, au milieu de la grille. Elle descend d'une case toutes les 600 ms ; quand elle ne peut plus descendre, elle se fixe, les lignes complètes disparaissent, les lignes du dessus descendent, et la pièce suivante, tirée au hasard, apparaît en haut. Une ligne rapporte 100 points, deux lignes d'un coup 300, trois 500 et quatre 800, multipliés par le niveau. Le niveau monte de 1 toutes les 10 lignes, et chaque niveau accélère la chute de 50 ms, jusqu'à une case toutes les 100 ms à partir du niveau 11. Le panneau n'affiche que les cinq premiers chiffres du score.

Chaque tour refait toute l'image, puis `show()` l'envoie d'un coup. Les dimensions sont écrites pour l'écran de 128 pixels et mises à l'échelle par `screen.u()` : une case mesure 5 pixels sur les V1a et V1b, 9 pixels sur la V1c, et chaque carré est dessiné un pixel plus petit que sa case. Les pièces sont en orange (barre), vert (carré), jaune (bosse), rouge et bleu (marches), blanc et magenta (crochets) ; l'écran des V1a et V1b les montre en gris des niveaux 10, 12, 14, 8, 6, 15 et 9 sur 15, et la silhouette au niveau 3.

Le jumeau MicroPython de ce croquis, [`falling_blocks.py`](../../../micropython/reference/exemples/ism330dl.md#fallingblocks), a la même grille, les mêmes seuils et les mêmes couleurs.

<EssayerExemple id="ism330dl/falling-blocks" source="sample" />
