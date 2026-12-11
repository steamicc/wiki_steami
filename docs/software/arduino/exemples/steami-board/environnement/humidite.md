---
title: "Humidité"
sidebar_position: 2
---

import EssayerExemple from '@site/src/components/EssayerExemple';


<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Humidité

<!-- ORIGINE steami-board.md#humidity : Humidity -->
**Ce qu'on observe** : `Humidity sensor: BME280` sur une V1c, puis l'humidité une fois par seconde, par exemple `45.2 %RH`.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Humidity/Humidity.ino

```

**Comment ça marche** : `SteamiHumidity` utilise le BME280 sur une V1c et le WSEN-HIDS sur une V1a ou une V1b ; il n'y a pas de second choix, le WSEN-PADS ne mesurant pas l'humidité. `read()` donne l'**humidité relative**, en % (`%RH`) : la quantité de vapeur d'eau dans l'air, rapportée au maximum que l'air peut contenir à sa température. Elle change donc avec la température, même sans apport d'eau. Comme pour la température, une lecture manquée (`NAN`) n'écrit rien.

<EssayerExemple id="STEAMI_BOARD/Humidity" />
