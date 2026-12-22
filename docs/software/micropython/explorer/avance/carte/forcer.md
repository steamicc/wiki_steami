---
title: Forcer la release
sidebar_position: 3
description: 'Imposer la release quand la détection se trompe.'
---

<!-- cspell:ignore activites projets -->

# Forcer la release

La bibliothèque reconnaît d'ordinaire la carte toute seule (voir [Comment la carte est reconnue](/docs/software/micropython/explorer/avance/carte#comment-la-carte-est-reconnue)). Sur une carte dont le firmware DAPLink n'a pas de zone de configuration et dont aucun capteur ne répond, la release reste inconnue et le message `E01` s'affiche. Indiquer alors la release au programme, au début, avant la première classe :

```python norun
from steami import Steami

Steami.begin("V1c")  # ou "V1b", "V1a"
```

Une release forcée ne fait aucun échange sur le bus I²C, et remplace une release déjà reconnue. Une autre valeur que `"V1a"`, `"V1b"` ou `"V1c"` lève une erreur `ValueError`.

Ce programme complet force la release V1c, puis affiche la carte avec `print_info()`. Sur une V1a ou une V1b, la release forcée est fausse, puisqu'elle indique une V1c :

```python file=.external/micropython-steami-sample/examples/carte/forcer-release/main.py

```

La première ligne affichée est alors `[STeaMi] Board V1c (forced by Steami.begin())`. Les six composants de la V1c s'affichent `not tried`, puisque aucune classe ne les a encore demandés, et la dernière ligne est `GC9A01 screen not started`.

L'exemple `board_info.py` contient la même ligne, en commentaire (voir [Afficher la carte détectée](/docs/software/micropython/explorer/avance/carte/detectee)). Il n'y a pas d'équivalent au `#define STEAMI_BOARD_V1C` de l'Arduino : la release se force seulement par `Steami.begin()`.
