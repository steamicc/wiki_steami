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

Sans batterie branchée, la jauge ne répond pas et ce programme affiche « BQ27441 non détecté ». Brancher la batterie, puis appuyer sur le bouton Reset de la carte.

Exemples à essayer sur la carte : [Exemples BQ27441](/docs/software/arduino/reference/exemples/bq27441).
