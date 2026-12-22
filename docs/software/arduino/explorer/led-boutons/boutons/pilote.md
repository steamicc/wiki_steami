---
title: Sans les classes de la bibliothèque
sidebar_position: 6
description: "Lire les flèches du D-PAD par le driver de l'extenseur."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Sans les classes de la bibliothèque

Les boutons A, B et MENU se lisent aussi avec `digitalRead()`, sans bibliothèque (voir [Premiers programmes](/docs/software/arduino/apprendre/premiers-programmes)). Les quatre boutons directionnels passent par le circuit d'extension MCP23009E, présent sur toutes les releases. Driver : bibliothèque STeaMi.

```cpp file=.external/arduino-steami-sample/examples/io/driver-mcp23009e/driver-mcp23009e.ino

```

<EssayerExemple id="io/driver-mcp23009e" source="sample" />

Ce programme lit le niveau des broches : il affiche le nom d'un bouton tant qu'il reste enfoncé, sans anti-rebond. Pour compter chaque appui une seule fois, utiliser `SteamiButtons`.

Quatre projets utilisent aussi le D-PAD : [Le jeu de Simon](/docs/software/arduino/projets/jeux/simon), [Le chronomètre de réaction](/docs/software/arduino/projets/jeux/reaction-timer), [Le décodeur Morse](/docs/software/arduino/projets/musique/morse-code) et [Le lecteur de musique](/docs/software/arduino/projets/musique/music-player).

Exemples à essayer sur la carte : [Exemples MCP23009E](/docs/software/arduino/reference/exemples/mcp23009e).
