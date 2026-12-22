---
title: Faire clignoter la LED
sidebar_position: 1
description: 'Rouge, vert, bleu : un premier programme qui se voit.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Faire clignoter la LED

Le programme allume successivement les trois couleurs et écrit la couleur courante dans le moniteur série.

```cpp file=.external/arduino-steami-sample/examples/io/clignoter-led/clignoter-led.ino

```

<EssayerExemple id="io/clignoter-led" source="sample" />

En allumant deux canaux en même temps, on obtient du jaune (rouge + vert), du cyan (vert + bleu) ou du magenta (rouge + bleu).
