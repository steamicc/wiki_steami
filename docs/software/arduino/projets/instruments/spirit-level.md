---
title: Le niveau à bulle
sidebar_position: 9
description: 'Une bulle qui se centre quand la carte est à plat.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Le niveau à bulle

Poser la carte sur un meuble pour savoir s'il est horizontal : la bulle se place au centre de l'écran quand la carte est à plat, et l'angle s'écrit en dessous. A met le niveau à zéro sur la surface où la carte est posée, B annule ce zéro.

**Ce qu'on observe** : au démarrage, la console écrit une ligne de la bibliothèque qui donne la release de la carte et la façon dont elle a été trouvée (voir [Comment la carte est reconnue](/docs/software/arduino/explorer/avance/carte#comment-la-carte-est-reconnue)), puis `Incliner la carte. A : mettre le niveau à zéro, B : annuler le zéro.` L'écran montre le titre `Niveau` en haut, un anneau gris foncé traversé d'une croix, un petit cercle gris au centre et une bulle ronde, pleine. Sous l'anneau, l'angle de la carte avec l'horizontale est écrit au dixième de degré, par exemple `2.4 deg`. Carte posée écran vers le haut, la pencher déplace la bulle vers le côté le plus haut, comme la bulle d'air d'un niveau. Quand l'angle passe sous 1°, la bulle et le texte passent au vert, le texte devient `A PLAT` et la console écrit `A plat.` ; quand il repasse au-dessus de 1,5°, la bulle redevient blanche, l'angle revient et la console écrit `Pas à plat.`

Un appui sur A fait le zéro du niveau sur la surface où la carte est posée : l'écran affiche `Mise a zero` et `ne pas bouger` pendant la mesure, moins d'une demi-seconde, puis la console écrit le décalage retenu sur x et y, en g, après `Décalages du zéro (g) :`. Tant que la carte reste à sa place, la bulle revient alors au centre. Un appui sur B oublie ce zéro, et la console écrit `Zéro annulé.`

Sur les V1a et V1b, l'écran est en niveaux de gris : le vert y devient un gris clair, le niveau 12 sur 15, un peu plus sombre que le blanc de la bulle.

```cpp file=.external/arduino-steami-sample/examples/ism330dl/spirit-level/spirit-level.ino

```

**Comment ça marche** : `screen.begin()` vient en premier dans `setup()`, tant que la mémoire est encore libre (voir [Écran](/docs/software/arduino/explorer/ecran)) : l'image de l'écran occupe 8 192 octets sur une V1a ou une V1b, et 115 200 octets d'un seul bloc sur une V1c. Pour choisir l'écran, `screen.begin()` reconnaît la release de la carte : c'est ce qui écrit la première ligne de la console. `buttons.begin()` prépare ensuite la lecture des boutons, puis le programme vérifie l'ISM330DL avec `begin()`. S'il ne répond pas, il écrit `ISM330DL absent.` dans la console, le titre `Niveau` et, en rouge, `ISM330DL` et `absent` en bas de l'écran, puis s'arrête.

Le programme ne dessine pas chaque lecture telle quelle : il la lisse. Chaque nouvelle lecture ne compte que pour 30 % (`SMOOTHING`), le reste vient des lectures précédentes. Les petites secousses sont ainsi amorties, et la bulle suit un mouvement avec un léger retard : après un changement de position, elle a fait presque tout le chemin au bout d'une dizaine d'images. Les valeurs lissées partent de la lecture faite juste après `begin()`, qui peut tomber avant une mesure stable (voir [BasicReader](/docs/software/arduino/reference/exemples/ism330dl#basicreader)) : la bulle rejoint alors sa place en quelques images.

L'angle est celui entre la verticale et l'axe z, perpendiculaire à l'écran : sa tangente vaut √(x² + y²) / |z|. Avec la valeur absolue de z, la carte posée écran contre la table donne le même angle. Deux seuils décident de l'état : sous 1° (`LEVEL_DEG`), la carte devient à niveau ; elle ne l'est plus qu'au-dessus de 1,5° (`UNLEVEL_DEG`). L'écart entre les deux évite que l'état change sans arrêt quand l'angle hésite autour de la limite. La console n'écrit une ligne qu'au changement d'état.

La bulle part du centre vers le côté le plus haut, à l'opposé du côté qui descend. Ce côté vient de x et y, avec la convention de `orientation()` (voir [Orientation](/docs/software/arduino/reference/exemples/ism330dl#orientation)) : x est positif quand le bord du haut descend, y quand le bord droit descend. La bulle s'écarte du centre en proportion de l'angle, et arrive au bord de l'anneau à 15° (`FULL_SCALE_DEG`) et au-delà. Les tailles sont écrites pour l'écran de 128 pixels et multipliées par la largeur de l'écran divisée par 128 : l'anneau mesure 34 pixels de rayon sur les V1a et V1b et 63 sur la V1c, la bulle 8 et 15, le cercle du centre 10 et 18. Chaque tour refait toute l'image (effacement, titre, anneau, croix, cercle du centre, bulle, texte), puis `show()` l'envoie d'un coup, sans scintillement. Un tour dure 50 ms (`LOOP_MS`) : le programme retire de sa pause le temps du dessin, et ne fait pas de pause si le dessin a pris plus longtemps.

Le zéro est fait par la fonction `zeroLevel()`. Elle efface d'abord le décalage du pilote, fait la moyenne de 20 lectures (`ZERO_SAMPLES`) à 20 ms d'intervalle, puis la retient avec `setAccelOffset()` pour x et y ; z garde un décalage nul, puisqu'il porte la pesanteur. Ensuite, `accelerationG()` retranche ce décalage : la position du zéro donne environ 0 sur x et y, donc un angle proche de 0°. Sur une table un peu penchée, le niveau indique `A PLAT` sur la pente de la table. Ce zéro reste dans la mémoire du programme et se perd au redémarrage ; il n'a rien à voir avec la calibration `ca` de la zone de configuration.

Les boutons sont lus par `SteamiButtons`, avec `wasPressed()` : un appui bref fait pendant le dessin d'une image n'est pas perdu, il est trouvé au tour suivant (voir [Ne perdre aucun appui](/docs/software/arduino/explorer/led-boutons/boutons/appuis-brefs)). Un tour traite A ou B, pas les deux : quand A a été appuyé, B n'est lu qu'au tour suivant.

**En MicroPython** : [Le niveau à bulle](/docs/software/micropython/projets/instruments/spirit-level) fait son zéro tout seul au démarrage, au lieu d'attendre un appui sur A, et juge la carte à plat d'après l'accélération, à moins de 0,05 g sur x et sur y, plutôt que d'après un angle.

<EssayerExemple id="ism330dl/spirit-level" source="sample" />

**Pour comprendre** : [Accélération et vitesse de rotation](/docs/software/arduino/explorer/mouvement/acceleration).
