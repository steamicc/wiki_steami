---
title: Forcer la release
sidebar_position: 3
description: 'Imposer la release quand la détection se trompe.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Forcer la release

La bibliothèque reconnaît d'ordinaire la carte toute seule (voir [Comment la carte est reconnue](/docs/software/arduino/explorer/avance/carte#comment-la-carte-est-reconnue)). Sur une carte dont le firmware DAPLink n'a pas de zone de configuration et dont aucun capteur ne répond, la release reste inconnue et le message `E01` s'affiche. On peut alors indiquer la release au programme, avec un `#define` placé **avant** l'`#include` :

```cpp
#define STEAMI_BOARD_V1C  // ou STEAMI_BOARD_V1B, STEAMI_BOARD_V1A
#include <SteamiBoard.h>
```

ou dans `setup()`, ce qui l'emporte sur le `#define` :

```cpp
Steami.begin(SteamiRelease::V1C);
```

Une release forcée ne fait aucun échange sur le bus I²C.

Ce programme complet force la release V1c, puis affiche la carte comme `printInfo()` le fait d'habitude. Sur une V1a ou une V1b, la release forcée est fausse, puisqu'elle indique une V1c :

```cpp file=.external/arduino-steami-sample/examples/carte/forcer-release/forcer-release.ino

```

<EssayerExemple id="carte/forcer-release" source="sample" />

La première ligne affichée est alors `[STeaMi] Board V1c (forced by Steami.begin())`.

Les messages `E01` et `E03` disent de placer le `#define` avant `#include <STeaMi.h>`, l'en-tête qui inclut tous les drivers ; il fonctionne de la même façon avant `#include <SteamiBoard.h>`. Un seul `#define STEAMI_BOARD_…` par programme : deux `#define` différents placés avant l'`#include` arrêtent la compilation sur l'erreur `Define only one of STEAMI_BOARD_V1A, STEAMI_BOARD_V1B, STEAMI_BOARD_V1C.` Un `#define` placé après l'`#include` est ignoré sans message, y compris dans un second onglet `.ino`, que l'IDE ajoute après l'onglet principal.
