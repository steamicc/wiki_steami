---
title: Une bougie à souffler
sidebar_position: 2
description: 'Souffler sur la carte éteint la flamme.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Une bougie à souffler

Souffler sur la carte éteint la flamme, et un filet de fumée monte. A la rallume.

![Écran rond de la carte : une bougie blanche et sa flamme rouge et jaune](/img/software/micropython/projets/bougie.webp)

```cpp file=.external/arduino-steami-sample/examples/projets/bougie/bougie.ino

```

<EssayerExemple id="projets/bougie" source="sample" />

Le microphone entend le souffle comme un bruit fort. Un claquement de mains est fort aussi, mais bref : la flamme ne s'éteint que si le bruit dépasse `SEUIL_DB` pendant quatre images de suite. Si le bruit de la pièce suffit à l'éteindre, augmenter ce seuil.

**Défi** : fabriquer une bougie farceuse, qui se rallume toute seule au bout de quelques secondes.

<details>
<summary>Une solution</summary>

`etape` compte déjà les images depuis l'extinction. Dans `loop()` :

```cpp norun
    if (appui || etape > 40) {
      rallumer();
    }
```

</details>

**En MicroPython** : [Une bougie à souffler](/docs/software/micropython/projets/objets/bougie).

**Pour comprendre** : [Le niveau sonore](/docs/software/arduino/explorer/son/microphone/niveau).
