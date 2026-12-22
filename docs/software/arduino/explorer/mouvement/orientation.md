---
title: Orientation et chute
sidebar_position: 3
description: 'Savoir comment la carte est posée, détecter une chute libre.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Orientation et chute

L'accéléromètre dit comment la carte est posée, et si elle tombe. Ces deux exemples de la bibliothèque, **Fichier → Exemples → STeaMi → STEAMI_BOARD → Orientation** et **FreeFall** dans l'Arduino IDE, écrivent leurs messages en anglais. Le premier écrit l'orientation de la carte chaque fois qu'elle change :

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Orientation/Orientation.ino

```

<EssayerExemple id="STEAMI_BOARD/Orientation" />

La page [Exemples STEAMI_BOARD](/docs/software/arduino/reference/exemples/steami-board/mouvement/orientation) présente cet exemple en détail.

`orientation()` dit quelle face de la carte est tournée vers le sol, sous forme de texte, d'après l'axe qui mesure plus de 0,75 g :

- `SCREEN_UP` : carte à plat, écran vers le haut ;
- `SCREEN_DOWN` : écran vers le bas ;
- `TOP_EDGE_DOWN`, `BOTTOM_EDGE_DOWN`, `LEFT_EDGE_DOWN` ou `RIGHT_EDGE_DOWN` : carte dressée sur l'un de ses quatre bords ;
- `MOVING` : aucun axe ne mesure plus de 0,75 g, quand la carte est inclinée entre deux positions ou secouée.

Le second bipe et compte les chutes :

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/FreeFall/FreeFall.ino

```

<EssayerExemple id="STEAMI_BOARD/FreeFall" />

La page [Exemples STEAMI_BOARD](/docs/software/arduino/reference/exemples/steami-board/mouvement/chute-libre) présente cet exemple en détail.

`isFalling()` vaut `true` pendant une chute libre : la carte qui tombe ne mesure presque plus la pesanteur, et `strength()` passe sous 0,3 g. `isFalling(0.5)` change ce seuil, en g. Une chute de 10 cm ne dure qu'environ 140 ms : la boucle doit mesurer souvent, ici toutes les 5 ms. Pour essayer, laisser tomber la carte de quelques centimètres sur un coussin.

Si le capteur ne répond pas, `orientation()` renvoie un texte vide (`""`) et `isFalling()` renvoie `false`.

Un troisième croquis, plus court, joue un la (880 Hz, 300 ms) sur le buzzer tant que l'accéléromètre détecte une chute libre. `tone()` avec une durée ne bloque pas : la boucle continue de tester.

```cpp file=.external/arduino-steami-sample/examples/mouvement/chute/chute.ino

```

<EssayerExemple id="mouvement/chute" source="sample" />
