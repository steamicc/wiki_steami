---
title: "Orientation"
sidebar_position: 2
---

import EssayerExemple from '@site/src/components/EssayerExemple';


<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Orientation

<!-- ORIGINE steami-board.md#orientation : Orientation -->
**Ce qu'on observe** : une ligne chaque fois que l'orientation de la carte change. Posée à plat, écran vers le haut, la carte écrit `SCREEN_UP` ; retournée, `SCREEN_DOWN` ; dressée sur un bord, `TOP_EDGE_DOWN`, `BOTTOM_EDGE_DOWN`, `LEFT_EDGE_DOWN` ou `RIGHT_EDGE_DOWN`. Entre deux positions, ou secouée, elle écrit `MOVING`. Tourner la carte lentement.

Si l'accéléromètre ne répond pas, la console écrit `No accelerometer: no answer` après le message `E10`, et plus rien ensuite : `orientation()` renvoie alors un texte vide, égal au texte de départ.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Orientation/Orientation.ino

```

**Comment ça marche** : `orientation()` cherche un axe qui mesure plus de 0,75 g, c'est-à-dire la direction de la pesanteur, et renvoie la face ou le bord de la carte tourné vers le sol, sous forme de texte. Aucun axe ne dépasse 0,75 g quand la carte est inclinée entre deux positions ou secouée : `MOVING`. La boucle compare le texte au précédent avec `strcmp()` et n'écrit une ligne que quand il change. Garder le pointeur `last` est sûr : les textes renvoyés sont des constantes du driver. Voir aussi [Orientation et chute](../../../capteurs/mouvement.md#orientation-et-chute).

<EssayerExemple id="STEAMI_BOARD/Orientation" />
