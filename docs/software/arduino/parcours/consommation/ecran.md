---
title: La consommation de l'écran
sidebar_position: 4
description: 'Un écran noir, un texte, puis un écran blanc.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# La consommation de l'écran

Le croquis mesure le courant moyen avec l'écran vide (noir), avec un texte centré, puis tout blanc (10 mesures chacune, une par seconde, après 2 s de stabilisation). L'écran reste allumé dans les trois cas.

La mesure ne vaut que sur batterie, **câble USB débranché**. Envoyer le croquis, débrancher le câble, puis lire l'écran (voir [Consommation électrique](/docs/software/arduino/parcours/consommation)).

![Le programme mesure le courant avec un écran vide, tout noir, puis avec un texte, puis tout blanc. Sur les cartes V1a et V1b, un pixel noir est éteint. Sur la V1c, un rétroéclairage éclaire tout l’écran : la couleur change peu la consommation.](/img/diagrams/parcours-consommation-ecran.svg)

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c. Sur l'écran OLED de la V1a et de la V1b, un pixel noir est éteint : l'écart entre vide et blanc est net. Sur l'écran rétroéclairé de la V1c, la couleur change peu la consommation.

**Ce qu'on observe** : l'écran passe par les trois états, affiche les trois moyennes, puis le croquis recommence 15 s plus tard.

**En MicroPython** : [La consommation de l'écran](/docs/software/micropython/parcours/consommation/ecran).

```cpp file=.external/arduino-steami-sample/examples/activites/battery-screen/battery-screen.ino

```

<EssayerExemple id="activites/battery-screen" source="sample" />
