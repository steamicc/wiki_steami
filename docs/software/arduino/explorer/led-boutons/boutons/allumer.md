---
title: Allumer une LED par bouton
sidebar_position: 7
description: 'Chaque appui sur A, B ou MENU allume ou éteint une couleur de la LED.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

# Allumer une LED par bouton

Un appui allume une couleur de la LED, le suivant l'éteint : A pour la rouge, B pour la verte, MENU pour la bleue. Le moniteur série écrit une ligne par appui, par exemple `A_BUTTON pressed`.

```cpp file=.external/arduino-steami-sample/examples/io/leds-boutons/leds-boutons.ino

```

<EssayerExemple id="io/leds-boutons" source="sample" />

Le croquis lit les broches des boutons avec `digitalRead()`, sans la classe `SteamiButtons`. Il garde l'état précédent de chaque bouton et n'agit que quand la lecture passe de `HIGH` à `LOW`, au moment de l'appui : tenir un bouton enfoncé ne change la LED qu'une fois. Il n'a pas d'anti-rebond : un contact qui rebondit peut compter deux fois. Pour l'éviter, utiliser `wasPressed()` (voir [Boutons et D-PAD](/docs/software/arduino/explorer/led-boutons/boutons)).
