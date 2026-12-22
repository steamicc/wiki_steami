---
title: Lire la charge, la tension et le courant
sidebar_position: 1
description: "Ce qu'il reste et ce que la carte consomme."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Lire la charge, la tension et le courant

Ce croquis écrit dans le moniteur série, toutes les 2 secondes, la charge, la tension et le courant de la batterie, avec `(en charge)` quand elle se recharge.

```cpp file=.external/arduino-steami-sample/examples/batterie/niveau/niveau.ino

```

<EssayerExemple id="batterie/niveau" source="sample" />

`percent()` donne la charge en %, `voltage()` la tension en volts et `current()` le courant en mA. `isCharging()` vaut `true` quand `current()` est positif, c'est-à-dire pendant la charge.

La jauge est alimentée par la batterie : sans batterie (carte alimentée par l'USB seul), elle ne répond pas, `begin()` renvoie `false` et le message `E10` demande de brancher une batterie puis d'appuyer sur Reset. Les lectures renvoient alors `0`, `NAN`, `0` et `false` : une fonction qui a échoué n'est réessayée qu'au redémarrage de la carte. `voltage()` renvoie aussi `NAN` quand la jauge mesure 0 mV.
