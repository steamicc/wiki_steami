---
title: Boussole
sidebar_position: 2
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore minmax -->

# Boussole : magnétomètre

Sur cette page :

<TOCInline toc={toc} />

## Carte tenue à plat

```python run
import math
from time import sleep_ms, ticks_diff, ticks_ms

from steami import Buttons, Compass

boussole = Compass()
boutons = Buttons()

if boussole.begin():
    print("Boussole prête. MENU pour calibrer (12 s).")
else:
    print("Pas de boussole :", boussole.error())
boutons.begin()

dernier = ticks_ms()
while True:
    if boutons.was_pressed("MENU"):
        print("Calibration : tourner lentement la carte dans tous les sens...")
        if boussole.calibrate(12):
            print("Calibration terminée. Poser la carte à plat, écran vers le haut.")
        else:
            print("Un axe n'a pas assez tourné : MENU pour recommencer.")
        dernier = ticks_ms()
    if ticks_diff(ticks_ms(), dernier) < 500:
        sleep_ms(5)
        continue
    dernier = ticks_ms()
    cap = boussole.heading()
    if math.isnan(cap):
        print("pas de cap")
    else:
        # Arrondir puis ramener entre 0 et 359 : 359,6 s'affiche 0, jamais 360.
        print(round(cap) % 360, "°", boussole.direction())
```

Un appui sur MENU calibre la boussole pendant 12 secondes : pendant ce temps, tourner lentement la carte dans tous les sens, puis la reposer à plat. Sans appui, la calibration enregistrée dans la carte, s'il y en a une, reste appliquée.

`Compass` donne le cap de la carte tenue à plat, écran vers le haut :

- `heading()` renvoie un angle en degrés, compté dans le sens des aiguilles d'une montre à partir du nord, de 0 à moins de 360. Il vaut 0 quand le haut de l'écran (le bord de la carte qui porte, au dos, le connecteur USB) pointe vers le nord, 90 vers l'est, 180 vers le sud et 270 vers l'ouest.
- `direction()` renvoie la direction la plus proche parmi huit : `"N"`, `"NE"`, `"E"`, `"SE"`, `"S"`, `"SW"`, `"W"` ou `"NW"`. Chacune couvre 45° centrés sur elle : `"N"` va de 337,5° à 22,5°, `"NE"` de 22,5° à 67,5°, etc. `direction()` fait sa propre mesure : près de la limite entre deux secteurs, la direction affichée peut ne pas correspondre au cap affiché juste avant.

Le cap ne tient pas compte de l'inclinaison : une carte penchée donne un cap faux. Pour une carte tenue inclinée, utiliser `heading_tilt_compensated()` (voir [Carte tenue inclinée](#carte-tenue-inclinée)). Si le capteur ne répond pas, `heading()` renvoie `nan` et `direction()` un texte vide (`""`).

### Calibration

Le magnétomètre mesure aussi le champ magnétique de la carte elle-même, souvent plus fort que celui de la Terre (25 à 65 µT) : sans calibration, le cap est faux. Deux façons de calibrer :

- `boussole.calibrate(12)` mesure pendant 12 secondes, lancée par un appui sur MENU dans le programme ci-dessus. Cette calibration reste en mémoire vive : elle n'est pas enregistrée et se perd au redémarrage du programme. `calibrate(0)` ne fait rien. L'exemple [`compass.py`](../exemples/steami-board#compass) la lance par un appui sur MENU.
- une calibration `cm` enregistrée dans la zone de configuration du DAPLink est appliquée d'elle-même au premier usage (voir [Calibration](../capteurs#calibration)). Sur une carte qui en a une, ne calibrer qu'au besoin : `calibrate()` la remplace jusqu'au redémarrage. `calibrate(12, save=True)` enregistre une telle calibration (voir [Enregistrer la calibration](#enregistrer-la-calibration)).

Les objets métalliques, les aimants et les câbles proches faussent aussi la mesure : la boussole indique une direction, pas un cap précis au degré.

### Enregistrer la calibration

Cet exemple de la bibliothèque **modifie la carte** : après un appui sur A, il calibre la boussole pendant 12 secondes, puis écrit la calibration dans la zone de configuration du DAPLink, avant d'afficher le cap deux fois par seconde.

```python file=.external/micropython-steami-lib/lib/steami/examples/compass_calibration.py confirm="Écrit la calibration de la boussole (clé cm) dans la zone de configuration du DAPLink ; les autres réglages de la zone sont gardés"

```

`calibrate(12, save=True)` fait la même mesure que `calibrate(12)`, puis l'enregistre sous la clé `cm` : après un redémarrage, `Compass` et `Magnetometer` l'appliquent d'eux-mêmes, sans nouvelle calibration. La zone est relue d'abord, et ses autres réglages (nom de la carte, révision, autres calibrations) sont gardés. `calibrate()` renvoie `True` quand la mesure a réussi, chaque axe assez tourné, avec ou sans `save=True` ; avec `save=True`, il faut aussi que l'écriture dans la zone de configuration ait réussi. Il renvoie `False` pour un axe pas assez tourné, pour `calibrate(0)`, quand le capteur ne répond pas ou qu'une lecture échoue, et, avec `save=True`, sans zone de configuration, avec une zone illisible ou quand l'écriture échoue. Rien n'est écrit quand un axe n'a pas été assez tourné. Les précautions de cet enregistrement sont décrites dans [Stockage](../stockage#calibrer-la-boussole). L'exemple est présenté dans [Exemples STEAMI](../exemples/steami-board#compasscalibration).

### Nord géographique

Le cap est mesuré par rapport au nord magnétique. `boussole.set_declination(2.0)` ajoute la déclinaison magnétique du lieu, en degrés, positive vers l'est, pour viser le nord géographique ; elle ne dépasse pas quelques degrés en France métropolitaine. Cet appel peut se faire avant `begin()`.

## Carte tenue inclinée

```python run
import math
from time import sleep_ms

from steami import Buttons, Compass

boussole = Compass()
boutons = Buttons()


def degres(cap):
    return "nan" if math.isnan(cap) else "{} °".format(round(cap) % 360)


if boussole.begin():
    print("Boussole prête. MENU pour calibrer (12 s).")
else:
    print("Pas de boussole :", boussole.error())
boutons.begin()

while True:
    if boutons.was_pressed("MENU"):
        print("Calibration : tourner lentement la carte dans tous les sens...")
        if boussole.calibrate(12):
            print("Calibration terminée. Pencher la carte sans la tourner.")
        else:
            print("Un axe n'a pas assez tourné : MENU pour recommencer.")
    a_plat = boussole.heading()
    compense = boussole.heading_tilt_compensated()
    print("à plat :", degres(a_plat), "  compensé :", degres(compense))
    sleep_ms(500)
```

Comme le programme de la boussole, celui-ci calibre sur un appui sur MENU, pendant 12 secondes : tourner lentement la carte dans tous les sens. Sans appui, la calibration `cm` enregistrée, s'il y en a une, reste appliquée.

`heading_tilt_compensated()` donne le même cap que `heading()`, corrigé de l'inclinaison de la carte avec l'accéléromètre. Il suit la même convention : 0 quand le haut de l'écran (le bord de la carte qui porte, au dos, le connecteur USB) pointe vers le nord, 90 vers l'est, 180 vers le sud et 270 vers l'ouest, de 0 à moins de 360. Carte à plat, les deux caps sont égaux. Penchée, jusqu'à 60° environ, la carte garde un cap compensé à peu près stable, alors que le cap à plat s'en écarte. Sur une V1c calibrée, le cap compensé est resté à 6° près du cap mesuré à plat en penchant la carte sur le côté, et à 11° près en levant ou baissant le haut de l'écran.

**Quel cap choisir.** `heading()` suffit pour une carte posée sur une table ou tenue bien à plat. Préférer `heading_tilt_compensated()` dès que la carte est penchée : tenue à la main pour lire l'écran, fixée de biais sur un robot ou un objet. En France, où le champ terrestre plonge d'environ 60° vers le sol, une inclinaison de 20° suffit à fausser `heading()` d'une trentaine de degrés.

**Ce qu'il coûte.**

- Chaque appel lit deux capteurs, le magnétomètre et l'accéléromètre ISM330DL.
- Le premier appel démarre l'accéléromètre comme `Accelerometer.begin()` : il règle l'ISM330DL sur ±8 g à 104 Hz, puis attend 20 ms la première mesure à cette plage. Ce réglage vaut pour toute la carte : un programme qui avait choisi une autre plage avec le pilote `ism330dl` (`Steami.ism330dl()`) la perd.
- Le cap compensé demande une calibration en trois dimensions : celle de `calibrate()` ou la calibration `cm` de la zone de configuration. Après `calibrate_minmax_2d()` du pilote partagé (`Steami.lis2mdl()`), qui laisse l'axe z sans calibration, le résultat n'a pas de sens.

`heading_tilt_compensated()` renvoie `nan` si le magnétomètre ou l'accéléromètre manque. Un accéléromètre absent est signalé une fois, sous le nom `Accelerometer` et non `Compass` ; `heading()` reste alors utilisable. `set_declination()` s'applique aussi au cap compensé. `direction()`, elle, donne toujours la direction du cap à plat.

## Le champ magnétique

```python run
from time import sleep_ms

from steami import Magnetometer

champ = Magnetometer()

if not champ.begin():
    print("Pas de magnétomètre :", champ.error())

while True:
    x, y, z = champ.read()
    print("{:.1f} {:.1f} {:.1f} µT, intensité {:.1f} µT".format(x, y, z, champ.strength()))
    sleep_ms(500)
```

`Magnetometer` donne le champ magnétique sur les trois axes, en µT, et `strength()` son intensité. Avant toute calibration, ces valeurs contiennent le champ propre de la carte et peuvent dépasser de loin le champ terrestre. Après une calibration (`cm` dans la zone de configuration, ou `calibrate()` comme pour la boussole), ce décalage est retiré : loin des aimants et du métal, `strength()` vaut alors environ 25 à 65 µT. `Magnetometer` et `Compass` partagent le même LIS2MDL : une calibration faite par l'une sert à l'autre. L'exemple [`magnetometer.py`](../exemples/steami-board#magnetometer) affiche le champ et se calibre, lui aussi, par un appui sur MENU. Si le capteur ne répond pas, les lectures renvoient `nan`, et `calibrate()` ne fait rien et renvoie `False`.

## Avec le pilote LIS2MDL

Le programme de cette section vient des exemples de la bibliothèque (voir [Aller plus loin : les pilotes](../capteurs#aller-plus-loin--les-pilotes)).

```python file=.external/micropython-steami-lib/lib/lis2mdl/examples/basic_read.py

```

`magnetic_field_ut()` donne le champ en µT, sans retirer le champ propre de la carte. Pour un cap, le pilote offre `calibrate_minmax_3d()` (tourner la carte dans tous les sens pendant la mesure), puis `heading_flat_only()`, qui suit la même convention que `Compass.heading()` : 0° quand le haut de l'écran (le bord de la carte qui porte, au dos, le connecteur USB) pointe vers le nord. `direction_label(cap)` donne l'une des huit directions. `heading_with_tilt_compensation(lire_accel)` donne le même cap corrigé de l'inclinaison, avec une fonction qui renvoie l'accélération de l'ISM330DL en g ; il demande `calibrate_minmax_3d()`, pas `calibrate_minmax_2d()` (exemple [`tilt_compensated_heading.py`](../exemples/lis2mdl#tiltcompensatedheading)). Les exemples comprennent un détecteur de métal ([`metal_detector.py`](../exemples/lis2mdl#metaldetector)) et un capteur d'ouverture de porte avec un aimant ([`door_sensor.py`](../exemples/lis2mdl#doorsensor)).

Exemples à essayer sur la carte : [Exemples LIS2MDL](../exemples/lis2mdl).
