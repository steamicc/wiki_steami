---
title: Lire la charge, la tension et le courant
sidebar_position: 1
description: "Ce qu'il reste et ce que la carte consomme."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Lire la charge, la tension et le courant

![Un personnage perché sur un escabeau regarde le niveau d'une grande batterie ; un autre le note](/img/software/explorer/batterie-charge-banniere.webp)

Ce croquis écrit dans le moniteur série, toutes les 2 secondes, la charge, la tension et le courant de la batterie, avec `(en charge)` quand elle se recharge.

```cpp file=.external/arduino-steami-sample/examples/batterie/niveau/niveau.ino

```

<EssayerExemple id="batterie/niveau" source="sample" />

## Essayer

[![Batterie en charge, le courant y entre : +120 mA. Batterie pleine, câble branché : environ 0 mA. Câble débranché, le courant sort vers la carte : −48 mA](/img/diagrams/batterie-charge.svg)](pathname:///img/diagrams/batterie-charge.svg)

1. Batterie et câble USB branchés, téléverser le croquis et ouvrir le moniteur série : une ligne s'écrit toutes les 2 secondes, par exemple `Charge : 82 %  Tension : 3.99 V  Courant : 120 mA (en charge)`.
2. Laisser la batterie se recharger : la charge monte lentement. Une fois la batterie pleine, le courant est proche de 0.
3. Débrancher le câble USB rend le courant négatif, mais coupe aussi le moniteur série. Pour le voir, prendre [le tableau de bord de charge](/docs/software/arduino/explorer/batterie/tableau-de-bord), qui l'écrit à l'écran.
4. Débrancher le câble, retirer la batterie, puis rebrancher le câble : le message `E10` s'écrit au démarrage, et les lignes donnent une charge de 0 %.

## Comment ça marche

`percent()` donne la charge en %, `voltage()` la tension en volts et `current()` le courant en mA. `isCharging()` vaut `true` quand `current()` est positif, c'est-à-dire pendant la charge.

La jauge est alimentée par la batterie : sans batterie (carte alimentée par l'USB seul), elle ne répond pas, `begin()` renvoie `false` et le message `E10` demande de brancher une batterie puis d'appuyer sur Reset. Les lectures renvoient alors `0`, `NAN`, `0` et `false` : une fonction qui a échoué n'est réessayée qu'au redémarrage de la carte. `voltage()` renvoie aussi `NAN` quand la jauge mesure 0 mV.
