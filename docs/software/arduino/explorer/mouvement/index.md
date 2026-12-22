---
title: 'Mouvement : accéléromètre et gyroscope'
sidebar_position: 4
sidebar_label: Mouvement et boussole
---

import TOCInline from '@theme/TOCInline';

import EssayerExemple from '@site/src/components/EssayerExemple';

# Mouvement : accéléromètre et gyroscope

Les croquis de cette page, sauf les exemples **Orientation** et **FreeFall**, viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), où chacun est compilé pour la STeaMi. Ils y sont republiés sous licence GPL-3.0. Le bouton **Essayer sur la carte** au-dessus du croquis envoie sur la carte le programme compilé. Chaque programme affiche ses mesures dans le moniteur série, à 115200 bauds.

Avant de commencer, installer la bibliothèque STeaMi : voir [Avant de commencer](/docs/software/arduino/reference/capteurs#avant-de-commencer) sur la page Les capteurs : classes et composants.

<TOCInline toc={toc} />

## Lire l’accélération et la vitesse de rotation

```cpp file=.external/arduino-steami-sample/examples/mouvement/imu/imu.ino

```

<EssayerExemple id="mouvement/imu" source="sample" />

`SteamiAccelerometer` donne l'accélération en g, et `SteamiGyroscope` la vitesse de rotation autour de chaque axe, en degrés par seconde. `read()` renvoie les trois axes dans un `SteamiVector` (`a.x`, `a.y` et `a.z`), et `x()`, `y()`, `z()` un seul axe. Carte posée à plat, écran vers le haut, z vaut environ −1 g et la rotation reste proche de 0.

`begin()` règle l'accéléromètre sur ±8 g, sinon une secousse de plus de 2 g ne serait jamais vue. `strength()` est la norme des trois axes, environ 1 g au repos ; `isShaken()` vaut `true` quand elle dépasse 2 g, et `isShaken(3.0)` change ce seuil. `SteamiAccelerometer` applique aussi la calibration `ca` de la zone de configuration du DAPLink, si elle existe (voir [Calibrations](../avance/carte.md#calibrations)). Si le capteur ne répond pas, les lectures renvoient `NAN` (affiché `nan`), et `isShaken()` renvoie `false`.

## Les axes de la carte

Au repos, l'accéléromètre ne mesure que la pesanteur, 1 g. L'axe qui la lit dépend de la position de la carte. Sous chaque valeur, le schéma donne le texte que renvoie `orientation()` :

![Six positions de la carte et ce que lit l'accéléromètre : debout, connecteur en bas, x vaut -1 g ; tête en bas, x vaut +1 g ; sur le bord droit, y vaut +1 g ; sur le bord gauche, y vaut -1 g ; à plat, écran vers le haut, z vaut -1 g ; écran vers le bas, z vaut +1 g](/img/diagrams/axes-carte.svg)

Entre deux positions, la pesanteur se partage entre les axes. Carte à plat, écran vers le haut, la pencher **vers la droite** fait monter `y`, et la pencher **vers le haut de l'écran** fait monter `x`. Un jeu qui se pilote en penchant la carte lit ces deux axes.

## Orientation et chute

Ces deux exemples de la bibliothèque, **Fichier → Exemples → STeaMi → STEAMI_BOARD → Orientation** et **FreeFall** dans l'Arduino IDE, écrivent leurs messages en anglais. Le premier écrit l'orientation de la carte chaque fois qu'elle change :

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Orientation/Orientation.ino

```

<EssayerExemple id="STEAMI_BOARD/Orientation" />

La page [Exemples STEAMI_BOARD](../../reference/exemples/steami-board/mouvement/orientation.md) présente cet exemple en détail.

`orientation()` dit quelle face de la carte est tournée vers le sol, sous forme de texte, d'après l'axe qui mesure plus de 0,75 g :

- `SCREEN_UP` : carte à plat, écran vers le haut ;
- `SCREEN_DOWN` : écran vers le bas ;
- `TOP_EDGE_DOWN`, `BOTTOM_EDGE_DOWN`, `LEFT_EDGE_DOWN` ou `RIGHT_EDGE_DOWN` : carte dressée sur l'un de ses quatre bords ;
- `MOVING` : aucun axe ne mesure plus de 0,75 g, quand la carte est inclinée entre deux positions ou secouée.

Le second bipe et compte les chutes :

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/FreeFall/FreeFall.ino

```

<EssayerExemple id="STEAMI_BOARD/FreeFall" />

La page [Exemples STEAMI_BOARD](../../reference/exemples/steami-board/mouvement/chute-libre.md) présente cet exemple en détail.

`isFalling()` vaut `true` pendant une chute libre : la carte qui tombe ne mesure presque plus la pesanteur, et `strength()` passe sous 0,3 g. `isFalling(0.5)` change ce seuil, en g. Une chute de 10 cm ne dure qu'environ 140 ms : la boucle doit mesurer souvent, ici toutes les 5 ms. Pour essayer, laisser tomber la carte de quelques centimètres sur un coussin.

Si le capteur ne répond pas, `orientation()` renvoie un texte vide (`""`) et `isFalling()` renvoie `false`.

Ce croquis, plus court, joue un la (880 Hz, 300 ms) sur le buzzer tant que l'accéléromètre détecte une chute libre. `tone()` avec une durée ne bloque pas : la boucle continue de tester. Pour l'essayer, laisser tomber la carte de quelques centimètres sur un coussin.

```cpp file=.external/arduino-steami-sample/examples/mouvement/chute/chute.ino

```

<EssayerExemple id="mouvement/chute" source="sample" />

## Avec le driver ISM330DL

Composant ISM330DL, présent sur toutes les releases. Driver : bibliothèque STeaMi.

```cpp file=.external/arduino-steami-sample/examples/mouvement/driver-ism330dl/driver-ism330dl.ino

```

<EssayerExemple id="mouvement/driver-ism330dl" source="sample" />

Carte posée à plat, écran vers le haut, l'axe z mesure environ −1 g (la pesanteur) et les axes x et y environ 0 g. `imu.gyroscopeDps(v)` donne de la même façon la vitesse de rotation en degrés par seconde.

Les méthodes de lecture de ce driver remplissent une variable passée en paramètre et renvoient `true` si la lecture a réussi.

Ce driver, créé dans le programme, ne reçoit pas la calibration `ca` : pour une accélération calibrée, utiliser `SteamiAccelerometer`.

Exemples à essayer sur la carte : [Exemples ISM330DL](../../reference/exemples/ism330dl.md).

## Voir aussi

- La même page [en MicroPython](../../../micropython/explorer/mouvement/index.md) et [en blocs](../../../blocs/explorer/mouvement/index.md).
