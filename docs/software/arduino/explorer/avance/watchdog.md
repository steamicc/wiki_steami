---
title: Chien de garde (watchdog)
sidebar_position: 6
description: 'Redémarrer la carte quand le programme ne répond plus.'
---

import outils from '@site/outils-arduino.json';
import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore delai -->

# Chien de garde (watchdog)

Le chien de garde redémarre la carte si le programme ne le recharge pas à temps : il sert à relancer un programme bloqué (bus qui ne répond plus, boucle sans fin), par exemple sur une station de mesure laissée seule. Le cœur STM32duino le fournit avec la bibliothèque `IWatchdog`, qui pilote le chien de garde indépendant (IWDG) du microcontrôleur (<a href={`https://github.com/stm32duino/Arduino_Core_STM32/blob/${outils.stm32duino}/libraries/IWatchdog/src/IWatchdog.h`}>IWatchdog.h</a>).

Ce croquis le lance pour 5 secondes et le recharge dans `loop()`. Un appui sur A arrête les recharges : la carte redémarre 5 secondes plus tard, et le croquis l'annonce au démarrage suivant.

```cpp file=.external/arduino-steami-sample/examples/avance/chien-de-garde/chien-de-garde.ino

```

<EssayerExemple id="avance/chien-de-garde" source="sample" />

Sans appui, la carte ne redémarre pas : sur une V1c, les `reload()` l'ont gardée en marche 9 secondes, au-delà du délai de 5 s. Après l'appui sur A, le croquis compte les secondes, de 0 à 4 ou 5, puis la carte redémarre : `Redémarrage par le chien de garde` s'affiche, et le croquis recommence (à confirmer sur la carte).

- `IWatchdog.begin(delai)` prend le délai en **microsecondes**, de 125 µs à 32,76 s (la bibliothèque compte l'horloge du chien de garde à 32 kHz). Hors de ces bornes, `begin()` ne fait rien et le chien de garde n'est pas lancé.
- `IWatchdog.reload()` le recharge pour un nouveau délai.
- Une fois lancé, il **ne s'arrête plus** jusqu'au redémarrage du microcontrôleur. Un téléversement redémarre le microcontrôleur, ce qui l'arrête jusqu'à ce que le nouveau croquis le relance.
- `IWatchdog.isReset()` indique si le dernier redémarrage vient du chien de garde. L'indication reste en place jusqu'à ce qu'on l'efface : `isReset(true)` l'efface après l'avoir lue, pour qu'un redémarrage suivant par le bouton Reset ne passe pas pour un redémarrage par le chien de garde.
- Ne jamais attendre plus longtemps que le délai sans recharger : un `delay(6000)` dans `loop()` redémarrerait la carte avec un délai de 5 s.
