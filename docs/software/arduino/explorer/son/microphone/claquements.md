---
title: Compter des claquements
sidebar_position: 2
description: 'Compter les claquements de mains avec le microphone de la carte.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore clapdetector -->

# Compter des claquements

Ce croquis compte les claquements de mains. À chaque claquement, il écrit une ligne dans le moniteur série, par exemple `Claquement 3`.

**Matériel** : la carte seule.

```cpp file=.external/arduino-steami-sample/examples/microphone/claquements/claquements.ino

```

<EssayerExemple id="microphone/claquements" source="sample" />

**Comment ça marche** : un claquement est un bruit bref et fort. Le croquis mesure donc le son sur une fenêtre très courte, 20 ms, avec `setWindow(20)` (voir [La fenêtre](/docs/software/arduino/explorer/son/microphone/reglages#la-fenêtre)). `isLoud()` répond vrai quand le niveau dépasse 70 dB SPL.

Un son compte une seule fois, au moment où le niveau passe au-dessus du seuil. Si la pièce est bruyante, ou si chaque claquement compte double, monter le seuil : `isLoud(80)`. L'exemple **STeaMi → IM34DT05 → ClapDetector** fait de même avec le pilote, et allume ou éteint la LED (voir [ClapDetector](/docs/software/arduino/reference/exemples/imp34dt05#clapdetector)).

**En faire un projet** : [Interrupteur à claquement](/docs/software/arduino/projets/objets/clap-led).
