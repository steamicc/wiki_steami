---
title: Mesurer la température, l'humidité et la pression
sidebar_position: 1
description: "Les trois mesures et l'altitude, dans le même programme."
---

<!-- cspell:ignore activites projets -->

# Mesurer la température, l'humidité et la pression

Ce programme écrit dans la console le nom du composant qui fait chaque mesure, puis, chaque seconde, la température, l'humidité, la pression et l'altitude sur une ligne.

```python file=.external/micropython-steami-sample/examples/environnement/meteo/main.py

```

**Dossier** : <LienSample id="environnement/meteo" />.

`Temperature` donne la température en °C, `Humidity` l'humidité relative en % et `Pressure` la pression en hPa. Sur une V1c, les trois classes utilisent le BME280 et le programme affiche trois fois `Composant : BME280` ; sur une V1a ou une V1b, il affiche `WSEN-HIDS` pour la température et l'humidité, `WSEN-PADS` pour la pression. Si le capteur ne répond pas, les lectures renvoient `nan`.

`altitude()` donne l'altitude en mètres avec la pression standard au niveau de la mer, 1013,25 hPa. Pour une meilleure estimation, lui passer la pression du jour, ramenée au niveau de la mer : `pression.altitude(1020.0)`. La formule est la même sur toutes les releases.

La calibration de la température enregistrée dans la zone de configuration du DAPLink est appliquée d'elle-même (voir [Calibration](/docs/software/micropython/reference/capteurs#calibration)). `temperature.set_offset(-0.5)` ajoute en plus un décalage, en °C, à chaque `read()` de cet objet.
