---
title: Avec le pilote BQ27441
sidebar_position: 6
description: 'Tout ce que le composant sait faire, sans passer par la classe.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Avec le pilote BQ27441

Ce croquis lit la jauge directement avec `SteamiBQ27441`, sans passer par `SteamiBattery`, et écrit la charge et la tension toutes les 2 secondes.

Composant BQ27441, présent sur toutes les releases. Pilote : bibliothèque STeaMi.

```cpp file=.external/arduino-steami-sample/examples/batterie/driver-bq27441/driver-bq27441.ino

```

<EssayerExemple id="batterie/driver-bq27441" source="sample" />

## Essayer

[![Entre la batterie et la carte, une résistance permet à la jauge BQ27441 de mesurer le courant ; elle mesure aussi la tension, et en déduit la charge. Le pilote sait de plus noter la capacité de la batterie, lire la puissance et régler des seuils](/img/diagrams/batterie-pilote.svg)](pathname:///img/diagrams/batterie-pilote.svg)

1. Batterie et câble USB branchés, téléverser le croquis et ouvrir le moniteur série : une ligne s'écrit toutes les 2 secondes, par exemple `Charge : 82 %  Tension : 3987 mV`. Le pilote donne la tension en millivolts, la classe simple en volts.
2. Dans une copie du croquis, ajouter à `loop()` la ligne `Serial.println(batterie.currentAverage());` : le courant moyen s'écrit aussi, en mA, positif pendant la charge.
3. Lire la capacité écrite sur la batterie. Si elle n'est pas de 650 mAh, la donner au pilote dans la copie, par exemple `SteamiBQ27441 batterie(Steami.wire(), 1000);`. Téléverser le croquis d'origine remet 650 mAh.

## Comment ça marche

Sans batterie branchée, la jauge ne répond pas et ce programme affiche « BQ27441 non détecté ». Brancher la batterie, puis appuyer sur le bouton Reset de la carte.

Exemples à essayer sur la carte : [Exemples BQ27441](/docs/software/arduino/reference/exemples/bq27441).
