---
title: Lire les boutons
sidebar_position: 2
description: 'Allumer une couleur par bouton.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Lire les boutons

Le bouton A allume la LED en rouge, B en vert et MENU en bleu, tant qu'il est appuyé.

Un bouton appuyé relie sa broche à la masse : la lecture donne `LOW`. Il faut donc activer la résistance de tirage interne avec `INPUT_PULLUP`, sinon la broche « flotte » quand le bouton est relâché.

```cpp file=.external/arduino-steami-sample/examples/io/lire-boutons/lire-boutons.ino

```

<EssayerExemple id="io/lire-boutons" source="sample" />
