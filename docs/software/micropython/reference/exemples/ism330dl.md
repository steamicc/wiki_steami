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

Le composant monté sur la carte est l'ISM330DLC de STMicroelectronics (référence ISM330DLCTR) ; la bibliothèque l'appelle ISM330DL. Il est monté sur les trois releases de la carte, la **V1c** comme les **V1a et V1b** (voir [Révisions de la carte](/docs/hardware/revisions)) : les trois exemples de cette page marchent sur toutes les cartes. Les caractéristiques du composant, sa fiche technique et son schéma sont sur la page [Accéléromètre / Gyroscope ISM330DLC](/docs/hardware/main-components/sensors/ism330dlc).

Ces exemples, `basic_read.py`, `static_orientation.py` et `motion_orientation.py`, sont ceux de la bibliothèque micropython-steami-lib, dans le dossier <a href={`https://github.com/steamicc/micropython-steami-lib/tree/${micropython.version}/lib/ism330dl/examples`}><code>lib/ism330dl/examples</code></a>. Ils écrivent leurs messages en anglais et n'utilisent pas l'écran : il garde l'image laissée par le programme précédent, ce n'est pas une panne.

La page [Mouvement](../../explorer/mouvement/index.md) donne la façon la plus simple de lire le mouvement, avec les classes `Accelerometer` et `Gyroscope` de la couche `steami` ; ici, les exemples utilisent directement le driver du composant.

Chaque exemple a un bouton **Essayer sur la carte** (voir [Premier essai pas à pas](../../demarrer/premier-essai.md)). Aucun ne modifie la carte de façon durable, et aucun ne s'arrête de lui-même : tous tournent jusqu'à un clic sur **Arrêter**.

## Le pilote en bref {#le-driver-en-bref}

Les trois exemples créent le driver de la même façon et utilisent ces fonctions du driver `ISM330DL` :

- `ISM330DL(I2C("I2CINT"))` crée le driver sur le [bus I²C interne](../../explorer/broches/i2c/index.md#bus-interne-i2c1) de la carte, où le composant répond à l'adresse `0x6B`.
- À sa création, le driver vérifie que le composant répond avec son identifiant (`0x6A`), le redémarre, puis règle ses deux capteurs : 104 mesures par seconde chacun, une plage de ±2 g pour l'accéléromètre et de ±250 dps pour le gyroscope. Il attend ensuite 20 ms, deux périodes de mesure, pour que les registres du composant contiennent une mesure faite avec ces réglages : la première lecture d'un exemple est donc déjà juste. Après la création, le composant mesure en continu, à son propre rythme. Si un autre composant répond à l'adresse avec un autre identifiant, la création lève `ISM330DLNotFound` ; si rien ne répond, elle lève `ISM330DLIOError` (`Read register 0x0F`). Les deux sont des `OSError`, et aucun exemple ne les intercepte : le programme s'arrête sur l'erreur.
- `acceleration_g()` renvoie l'accélération des trois axes, en g, dans un tuple `(x, y, z)`. Le composant donne pour chaque axe un nombre entier, de −32768 à 32767, que le driver multiplie par 0,061 millième de g, la sensibilité de la plage ±2 g. Cette plage est la plus fine, mais une secousse vive la dépasse : la valeur plafonne alors vers 2 g. `acceleration_ms2()`, que les exemples n'utilisent pas, donne la même accélération en m/s², multipliée par 9,80665.
- `gyroscope_dps()` renvoie de la même façon la vitesse de rotation autour des trois axes, en dps : le nombre entier est multiplié par 8,75 millièmes de dps. Un geste vif du poignet peut dépasser la plage de ±250 dps : la valeur plafonne alors. `gyroscope_rads()`, que les exemples n'utilisent pas non plus, donne la même vitesse en radians par seconde.
- `temperature()` renvoie la température de la puce, en °C, calculée par 25 + (nombre brut / 256).
- `orientation()` et `motion()` interprètent ces mesures : la première déduit de l'accélération la position de la carte, la seconde déduit du gyroscope le type de rotation en cours. Elles renvoient du texte, comme `SCREEN_UP`, et sont détaillées avec les exemples [`static_orientation.py`](#orientation) et [`motion_orientation.py`](#motion).
- `power_off()` met les deux capteurs en veille. Les exemples de cette page ne l'appellent pas. Une lecture faite ensuite rallume le composant avec ses réglages, puis attend une mesure, une demi-seconde au plus.

Une lecture qui échoue sur le bus I²C lève une `ISM330DLIOError` : sans `try`, le programme s'arrête sur l'erreur.

Deux points du driver comptent pour comprendre les exemples :

- Une lecture n'attend pas de nouvelle mesure : elle lit la dernière que le composant a rangée dans ses registres. À 104 mesures par seconde, il en arrive une nouvelle toutes les 10 ms environ : avec les pauses des exemples, de 200 à 500 ms, chaque lecture est récente. En revanche, ce qui se passe entre deux lectures n'est pas vu.
- Le driver créé dans le programme garde la plage de ±2 g et n'applique aucune calibration. La classe `Accelerometer` de la couche `steami`, elle, règle l'accéléromètre sur ±8 g et applique la calibration de l'accéléromètre enregistrée dans la zone de configuration de la carte, s'il y en a une (voir [Mouvement](../../explorer/mouvement/index.md)).

Le composant peut aussi signaler ses mesures sur une ligne d'interruption reliée au microcontrôleur (`INT_ACC`, broche PC13). Le driver ne s'en sert pas : tout passe par le bus I²C.

## `basic_read.py` {#basicreader}

**Ce qu'on observe** : la console écrit `ISM330DL example: basic read`, une ligne vide, puis, deux fois par seconde, une ligne avec l'accélération sur les trois axes, sous `A[g]`, la vitesse de rotation, sous `G[dps]`, et la température, sous `T`. Carte posée à plat, écran vers le haut, immobile, une ligne a cette forme (les valeurs varient d'une carte à l'autre) :

```text
A[g]=(-0.03,-0.01,-1.00)  G[dps]=(+1.0,-1.8,+0.2)  T=22.1°C
```

[![À plat, écran vers le haut, le troisième axe vaut environ −1 g. Debout, connecteur en bas, c'est le premier axe. Tournée à plat, la troisième vitesse de rotation s'écarte de 0.](/img/diagrams/pilote-ism330dl-lire.svg)](pathname:///img/diagrams/pilote-ism330dl-lire.svg)

Le troisième nombre de `A[g]` vaut environ −1 g, les deux premiers environ 0, et les trois vitesses de rotation restent proches de 0, à 1 ou 2 dps près. Posée sur un de ses bords, c'est le premier ou le deuxième nombre qui s'approche de +1 g ou de −1 g : c'est ainsi qu'on repère les axes x et y. Quand on fait tourner la carte, les vitesses de rotation s'écartent de 0 le temps du mouvement, puis y reviennent.

```python file=.external/micropython-steami-lib/lib/ism330dl/examples/basic_read.py

```

**Comment ça marche** : c'est l'équivalent du croquis Arduino [BasicReader](../../../arduino/reference/exemples/ism330dl.md#basicreader), sur une seule ligne par lecture. Le programme appelle les trois lectures à la suite, puis écrit les trois mesures : l'accélération au centième de g, la vitesse de rotation au dixième de dps, la température au dixième de degré. Le format `{:+.2f}` écrit toujours le signe, `+` ou `-`, pour que les colonnes restent alignées.

Au repos, quelle que soit la position de la carte, la pesanteur se répartit entre les trois axes : la longueur du vecteur, √(x² + y² + z²), reste proche de 1 g. Les valeurs ne tombent pas exactement sur 0 ou 1 g : chaque axe a un petit décalage propre à la puce, que la calibration de la zone de configuration sert à corriger. De même, le gyroscope immobile donne de petites valeurs, rarement exactement 0, à peu près les mêmes d'une ligne à l'autre.

La température est celle de la puce, pas forcément celle de l'air autour de la carte. Le driver la donne sans correction.

## `static_orientation.py` {#orientation}

**Ce qu'on observe** : la console écrit `ISM330DL orientation demo`, une ligne vide, puis, deux fois par seconde, la position de la carte. Posée à plat, écran vers le haut, la carte écrit `Orientation: SCREEN_UP` ; retournée, écran vers la table, `SCREEN_DOWN`. Posée sur un de ses bords, elle écrit `TOP_EDGE_DOWN`, `BOTTOM_EDGE_DOWN`, `RIGHT_EDGE_DOWN` ou `LEFT_EDGE_DOWN`. Penchée à mi-chemin entre deux de ces positions, elle écrit `MOVING`.

[![À plat, écran vers le haut : SCREEN_UP. Retournée, écran vers la table : SCREEN_DOWN. Debout, connecteur en bas : BOTTOM_EDGE_DOWN. Penchée : MOVING.](/img/diagrams/pilote-ism330dl-position.svg)](pathname:///img/diagrams/pilote-ism330dl-position.svg)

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

[![Tournée à plat vers la droite : Motion: TURNING RIGHT Speed: 85.3 dps. Immobile, même penchée : Motion: STABLE Speed: 0.0 dps.](/img/diagrams/pilote-ism330dl-rotation.svg)](pathname:///img/diagrams/pilote-ism330dl-rotation.svg)

```python file=.external/micropython-steami-lib/lib/ism330dl/examples/motion_orientation.py

```

**Comment ça marche** : `motion()` lit la vitesse de rotation en dps et ne retient que l'axe qui tourne le plus vite, avec un seuil de 10 dps :

- si la rotation autour de z est la plus rapide des trois et dépasse 10 dps, le résultat est `TURNING RIGHT` quand elle est positive, `TURNING LEFT` quand elle est négative ;
- sinon, si la rotation autour de x est plus rapide que celle autour de y : `TILTING LEFT` au-dessus de +10 dps, `TILTING RIGHT` en dessous de −10 dps ;
- sinon, pour la rotation autour de y : `TILTING DOWN` au-dessus de +10 dps, `TILTING UP` en dessous de −10 dps ;
- dans tous les autres cas, `STABLE`.

La fonction renvoie deux valeurs : le type, en texte, et la vitesse de l'axe retenu, sans son signe, ou 0 pour `STABLE`. Les noms s'écrivent avec une espace, `TURNING RIGHT`, là où le driver Arduino écrit `TURNING_RIGHT`. Le seuil de 10 dps écarte les rotations très lentes, moins d'un tour en 36 s, et les petites valeurs que le gyroscope donne au repos. Une rotation qui combine plusieurs axes est nommée d'après le plus rapide. Les noms des sens (droite, gauche, haut, bas) sont ceux que le driver associe au signe de chaque axe.

Le programme lit le gyroscope toutes les 200 ms et écrit une ligne à chaque lecture, même quand rien ne change ; le croquis Arduino équivalent, [Motion](../../../arduino/reference/exemples/ism330dl.md#motion), n'écrit que les changements. Chaque ligne donne la vitesse de l'instant de la lecture : un coup très bref, entre deux lectures, peut passer inaperçu.

## Pour aller plus loin

D'autres programmes, plus complets, se servent de ce composant :

- [Le niveau à bulle](/docs/software/micropython/projets/instruments/spirit-level) : l'écran montre l'inclinaison de la carte, après une mesure du zéro ;
- [Le labyrinthe à incliner](/docs/software/micropython/projets/jeux/maze-game) : pencher la carte pour mener le joueur à la sortie ;
- [Les blocs qui tombent](/docs/software/micropython/projets/jeux/falling-blocks) : pencher pour déplacer les pièces, secouer pour les tourner.
