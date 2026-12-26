---
title: Sans les classes de la bibliothèque
sidebar_position: 6
description: "Lire les boutons A, B et MENU par leurs broches, et les flèches du D-PAD par le pilote de l'extenseur."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Sans les classes de la bibliothèque

La classe `SteamiButtons` suffit dans presque tous les programmes. Cette page montre comment s'en passer.

## Les boutons A, B et MENU

Chaque bouton est une broche d'entrée, lue avec `digitalRead()`, sans bibliothèque. Un bouton appuyé relie sa broche à la masse : la lecture donne `LOW`. Il faut activer la résistance de tirage interne avec `INPUT_PULLUP`, sinon la broche « flotte » quand le bouton est relâché : sa valeur change toute seule.

Ce croquis allume la LED en rouge avec A, en vert avec B et en bleu avec MENU, tant que le bouton est appuyé :

```cpp file=.external/arduino-steami-sample/examples/io/lire-boutons/lire-boutons.ino

```

<EssayerExemple id="io/lire-boutons" source="sample" />

### Essayer

[![Bouton relâché : la broche, tirée vers 3,3 V, lit 1 et la LED est éteinte. Bouton appuyé : la broche est reliée à la masse, lit 0, et la LED est allumée](/img/diagrams/commandes-pilote.svg)](pathname:///img/diagrams/commandes-pilote.svg)

1. Garder le bouton A enfoncé : la LED s'allume en rouge, et le reste tant que le doigt appuie.
2. Relâcher le bouton : la LED s'éteint aussitôt.
3. Garder A et B enfoncés ensemble : le rouge et le vert donnent du jaune. Avec MENU en plus, la LED devient blanche.

## Les flèches du D-PAD

Les quatre boutons directionnels passent par le circuit d'extension MCP23009E, présent sur toutes les releases. Driver : bibliothèque STeaMi.

```cpp file=.external/arduino-steami-sample/examples/io/driver-mcp23009e/driver-mcp23009e.ino

```

<EssayerExemple id="io/driver-mcp23009e" source="sample" />

### Essayer les flèches

1. Garder la flèche du haut enfoncée : le moniteur série écrit `HAUT` environ dix fois par seconde.
2. La relâcher : plus rien ne s'écrit.
3. Appuyer brièvement sur la flèche de droite : `DROITE` s'écrit une ou plusieurs fois, ou pas du tout si l'appui tombe entre deux lectures.

Ce programme lit le niveau des broches toutes les 100 ms environ, sans anti-rebond. Pour compter chaque appui une seule fois, utiliser `SteamiButtons`.

Quatre projets utilisent aussi le D-PAD : [Le jeu de Simon](/docs/software/arduino/projets/jeux/simon), [Le chronomètre de réaction](/docs/software/arduino/projets/jeux/reaction-timer), [Le décodeur Morse](/docs/software/arduino/projets/musique/morse-code) et [Le lecteur de musique](/docs/software/arduino/projets/musique/music-player).

Exemples à essayer sur la carte : [Exemples MCP23009E](/docs/software/arduino/reference/exemples/mcp23009e).
