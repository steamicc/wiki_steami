---
title: Attendre un appui
sidebar_position: 1
description: "Arrêter le programme jusqu'à ce qu'un bouton soit pressé."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Attendre un appui

`waitForPress()` attend un nouvel appui sur l'un des sept boutons et renvoie son identifiant. Les appuis faits avant l'appel sont oubliés, et un bouton déjà enfoncé doit d'abord être relâché. Ce programme s'arrête après 10 secondes sans appui, ou sur MENU :

```cpp file=.external/arduino-steami-sample/examples/io/attendre-un-appui/attendre-un-appui.ino

```

<EssayerExemple id="io/attendre-un-appui" source="sample" />

Au bout du délai, `waitForPress(10000)` renvoie `SteamiButton::NONE`.
