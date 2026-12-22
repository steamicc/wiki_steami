---
title: Exemples WSEN-PADS
sidebar_label: WSEN-PADS (pression)
---

import TOCInline from '@theme/TOCInline';
import micropython from '@site/micropython.json';

<!-- cspell:ignore Würth WSENPADS -->

# Exemples WSEN-PADS : capteur de pression

Le WSEN-PADS, de Würth Elektronik, mesure la **pression atmosphérique absolue**, c'est-à-dire le poids de l'air au-dessus de la carte, en hectopascals (hPa). Au niveau de la mer, elle vaut environ 1013 hPa ; elle baisse quand on monte, puisqu'il reste moins d'air au-dessus, et elle varie aussi avec la météo. Le capteur mesure aussi la température : la sienne, sur la carte, qui peut différer un peu de celle de l'air de la pièce.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

Sur une **V1c**, le WSEN-PADS n'est pas monté : la pression y est mesurée par le BME280. Les dix exemples de cette page s'y arrêtent dès la création du driver, sur l'erreur `WSENPADSDeviceNotFound: WSEN-PADS not found at I2C address 0x5D`. Ce n'est pas une panne : le composant est simplement absent. Le WSEN-PADS (repère U12) équipe les **V1a et V1b** (voir [Révisions de la carte](/docs/hardware/revisions#capteurs-internes)). Ces exemples ne s'adressent donc qu'à une V1a ou une V1b. Les caractéristiques du capteur, sa fiche technique et son schéma sont sur la page [Capteur de pression WSEN-PADS](/docs/hardware/main-components/sensors/wsen-pads).

Cette page présente deux familles d'exemples :

- neuf exemples du driver `wsen_pads`, ceux de la bibliothèque micropython-steami-lib, dans le dossier <a href={`https://github.com/steamicc/micropython-steami-lib/tree/${micropython.version}/lib/wsen-pads/examples`}><code>lib/wsen-pads/examples</code></a> ; ils écrivent leurs messages en anglais ;
- un programme du dépôt d'exemples [micropython-steami-sample](https://github.com/steamicc/micropython-steami-sample), dans son dossier, que le lien **Dossier** sous son code ouvre : [`weather_station.py`](#weather_station) (le dossier porte le même nom avec un tiret, `weather-station`) ; il écrit ses messages en français.

Ils n'utilisent pas l'écran : ce qu'il affiche ne vient pas de l'exemple. Un seul, [`weather_station.py`](#weather_station), écrit sur la carte : il ajoute ses mesures au fichier du disque USB. La page [Température, humidité, pression](../../explorer/environnement.md) donne la façon la plus simple de lire la pression, avec la classe `Pressure` de la couche `steami`, qui marche aussi sur une V1c ; ici, les exemples utilisent directement le driver du composant.

Ce pilote n'est pas dans le firmware MicroPython. Sur une V1a ou une V1b, le bouton **Essayer sur la carte** l'installe la première fois, en quelques secondes, comme l'éditeur [STeaMi Python](../../outils/steami-python/index.md) ; une V1c n'en a pas besoin, puisqu'elle n'a pas ce capteur. Avec mpremote ou Thonny, l'installer à la main (voir [mpremote](../../outils/mpremote/fichiers.md#les-pilotes-des-v1a-et-v1b) ou [Thonny](../../outils/thonny/fichiers.md#les-pilotes-des-v1a-et-v1b)). Chaque exemple a un bouton **Essayer sur la carte** (voir [Premier essai pas à pas](../../demarrer/premier-essai.md)). `basic_reader.py`, `continuous_reader.py`, `one_shot_reader.py` et `altitude.py` s'arrêtent d'eux-mêmes après dix lectures ; les six autres tournent jusqu'à un clic sur **Arrêter**. `weather_station.py` demande en plus une confirmation, car il écrit dans le fichier du disque USB de la carte.

## Le driver en bref

Les exemples n'utilisent que quelques fonctions du driver `WSEN_PADS` :

- `WSEN_PADS(I2C("I2CINT"))` crée le driver sur le [bus I²C interne](../../explorer/broches/i2c.md#bus-interne-i2c1) de la carte, où le capteur répond à l'adresse `0x5D`. Le commentaire `Update the I2C bus number and pins to match your board` de `basic_reader.py` vise d'autres cartes : sur la STeaMi, `I2C("I2CINT")` est le bon bus.
- À sa création, le driver attend 5 ms, vérifie que le capteur répond sur le bus, attend qu'il ait fini de démarrer (20 ms au plus), puis contrôle son identifiant (`0xB3`). Il le configure ensuite et le laisse **en veille** : le capteur ne mesure pas encore. Il active au passage la **mise à jour par bloc** : le capteur ne remplace pas une mesure pendant que le programme est en train de la lire, ce qui évite de mélanger les octets de deux mesures. Si le capteur ne répond pas, la création lève `WSENPADSDeviceNotFound` ; s'il ne finit pas de démarrer, `WSENPADSTimeout` ; s'il répond avec un autre identifiant, `WSENPADSInvalidDevice`. Ce sont des `OSError`, et aucun exemple ne les intercepte : le programme s'arrête sur l'erreur.
- `device_id()` renvoie l'identifiant du capteur, `0xB3` pour un WSEN-PADS.
- `read()` renvoie la pression et la température d'une même mesure : `(pression, température)`, en hPa et en °C. Si le capteur est en veille, `read()` lui demande une **mesure unique** et attend qu'il la signale prête, environ 100 ms au plus ; au-delà, elle lève `WSENPADSTimeout`. Le capteur reste ensuite en veille. En mesure continue, elle lit la dernière mesure sans attendre et sans vérifier qu'elle est nouvelle, et le capteur continue de mesurer. Le capteur donne la pression comme un nombre entier sur 24 bits, par pas de 1/4096 hPa, et la température en centièmes de degré : le driver fait la division.
- `read_one_shot()` demande toujours une mesure unique, et renvoie les mêmes valeurs que `read()` : si le capteur mesurait en continu, elle le remet en veille. Une ancienne mesure pas encore lue est écartée. Avec `low_noise=True`, la mesure se fait en mode à faible bruit, un peu plus long ; sinon, en mode basse consommation. Elle lève aussi `WSENPADSTimeout` si la mesure n'arrive pas.
- `pressure_hpa()` et `temperature()` lisent une seule grandeur : la pression en hPa, ou la température en °C. Si le capteur est en veille, chacune demande sa propre mesure unique et l'attend, comme `read()`. En mesure continue, elles lisent la dernière mesure sans attendre et sans vérifier qu'elle est nouvelle.
- `set_continuous(odr=ODR_10_HZ)` lance les mesures en continu, au rythme choisi : ici dix par seconde (`ODR` pour _output data rate_, le débit de mesures). Les constantes viennent de `wsen_pads.const`, de `ODR_1_HZ`, le rythme par défaut, à `ODR_200_HZ`. Le capteur mesure ensuite tout seul, à son rythme. Comme la création du driver, `set_continuous()` active la mise à jour par bloc.

Le capteur fonctionne donc de deux façons, et les exemples se partagent entre les deux :

- **En veille, mesure à la demande** : le capteur ne mesure que quand le programme le lui demande, ce qui économise de l'énergie entre deux lectures. C'est le cas de [`basic_reader.py`](#basic_reader), [`one_shot_reader.py`](#one_shot_reader), [`temp_pressure_display.py`](#temp_pressure_display) et [`altitude.py`](#altitude), qui lisent avec `read()`, et de [`altitude_calibration.py`](#altitude_calibration), qui lit avec `pressure_hpa()`.
- **En mesure continue** : le capteur mesure à son rythme et le programme vient lire la dernière mesure. C'est le cas des cinq autres exemples, qui appellent `set_continuous()`.

Contrairement aux exemples Arduino, les exemples en mesure continue n'attendent pas explicitement la première mesure après `set_continuous()` : le driver a bien `data_ready()`, qui dit si une nouvelle mesure de pression et de température est prête, mais ils ne s'en servent pas. Or, après une mise sous tension, les registres de mesure du capteur sont vides tant qu'il n'a rien mesuré : juste après le branchement de la carte, la première lecture peut donner 0 hPa et 0 °C. Ensuite, le capteur garde sa dernière mesure tant qu'il reste alimenté : ni **Arrêter**, qui remet MicroPython à zéro, ni le bouton **Reset**, qui redémarre le microcontrôleur, ne redémarrent le capteur. Pour la même raison, un capteur mis en mesure continue continue de mesurer après l'arrêt du programme, jusqu'à ce qu'un autre programme crée le driver, qui le remet en veille.

Le driver propose d'autres fonctions que les exemples n'utilisent pas : la pression en pascals ou en kilopascals (`pressure_pa()`, `pressure_kpa()`), un mode à faible bruit et un filtre passe-bas sur la pression en mesure continue (paramètres `low_noise`, `low_pass` et `low_pass_strong` de `set_continuous()`, ou `enable_low_pass()` après lui), la mise en veille (`power_off()`) et le redémarrage du capteur (`soft_reset()`, `reboot()`).

Un driver créé dans le programme n'applique pas la calibration de température enregistrée dans la zone de configuration du DAPLink (voir [Une calibration appliquée sans rien faire](../../explorer/fichiers/calibrations.md#une-calibration-appliquée-sans-rien-faire)). Il propose `set_temp_offset()` et `calibrate_temperature()` pour corriger la température, mais les exemples ne s'en servent pas. Le driver partagé `Steami.wsen_pads()` reçoit la calibration après `Steami.calibrate(Chip.WSEN_PADS)` (voir [Aller plus loin : les drivers partagés](../../explorer/avance/carte.md#aller-plus-loin--les-drivers-partagés)).

## `basic_reader.py` {#basic_reader}

**Ce qu'on observe** : la console écrit `WSEN-PADS found`, puis `Device ID: 0xb3`, puis, toutes les demi-secondes environ, une ligne avec la pression et la température, de la forme `P: 1008.423 hPa  T: 24.31 °C`. Les valeurs s'écrivent telles que `print()` les donne, sans arrondi. Après dix lignes, environ cinq secondes, le programme s'arrête.

```python file=.external/micropython-steami-lib/lib/wsen-pads/examples/basic_reader.py

```

**Comment ça marche** : c'est la version la plus courte. La création du driver vérifie le capteur : `WSEN-PADS found` ne s'affiche que si elle a réussi. `device_id()` donne ensuite l'identifiant, écrit en hexadécimal par `hex()`. Dans la boucle, chaque `read()` demande une mesure unique au capteur, qui reste en veille entre deux lectures, et rend la pression et la température de cette même mesure.

La page Arduino n'a pas d'exemple `basic_reader` : son premier exemple, [read_pressure_temperature](../../../arduino/reference/exemples/wsen-pads.md#read_pressure_temperature), lit aussi la pression et la température, mais en mesure continue, une fois par seconde, sans jamais s'arrêter. Côté mesure, `basic_reader.py` fait exactement la même chose que [`one_shot_reader.py`](#one_shot_reader).

## `continuous_reader.py` {#continuous_reader}

**Ce qu'on observe** : la console écrit dix lignes, une par demi-seconde environ, avec la pression et la température, de la forme `P: 1008.423 hPa  T: 24.31 °C`, puis le programme s'arrête. Juste après le branchement de la carte, la première ligne peut afficher `P: 0.0 hPa  T: 0.0 °C` (voir [Le driver en bref](#le-driver-en-bref)).

```python file=.external/micropython-steami-lib/lib/wsen-pads/examples/continuous_reader.py

```

**Comment ça marche** : c'est l'équivalent du croquis Arduino [continuous_reader](../../../arduino/reference/exemples/wsen-pads.md#continuous_reader), sans l'attente de la première mesure. `set_continuous(odr=ODR_10_HZ)` met le capteur en mesure continue, dix fois par seconde. Une boucle `for` fait ensuite dix lectures, chacune avec `pressure_hpa()` puis `temperature()`, et attend une demi-seconde entre deux.

En mesure continue, ces deux fonctions ne déclenchent aucune mesure : elles lisent la dernière que le capteur a rangée dans ses registres. Pendant la demi-seconde d'attente, le capteur en fait cinq nouvelles, et le programme ne lit que la plus récente. Après la dixième ligne, le capteur continue de mesurer dix fois par seconde, même si plus aucun programme ne le lit. [`one_shot_reader.py`](#one_shot_reader) fait les mêmes dix lectures avec le capteur en veille.

## `one_shot_reader.py` {#one_shot_reader}

**Ce qu'on observe** : la même chose qu'avec [`continuous_reader.py`](#continuous_reader) : dix lignes, une par demi-seconde environ, de la forme `P: 1008.423 hPa  T: 24.31 °C`, puis le programme s'arrête. La différence ne se voit pas sur la console : elle est dans la façon dont le capteur mesure.

```python file=.external/micropython-steami-lib/lib/wsen-pads/examples/one_shot_reader.py

```

**Comment ça marche** : le programme n'appelle jamais `set_continuous()` : après la création du driver, le capteur reste en veille. À chaque tour de boucle, `read_one_shot()` lui demande une mesure unique, attend qu'elle soit prête et renvoie la pression et la température de cette même mesure. Le programme attend ensuite une demi-seconde.

Entre deux lectures, le capteur ne mesure pas, ce qui économise de l'énergie : ce mode convient à un programme qui lit rarement, sur batterie par exemple. En mesure continue, au contraire, le capteur mesure sans arrêt, même quand le programme ne lit rien, mais la lecture est immédiate. Après la dixième ligne, le capteur reste en veille.

Le croquis Arduino [one_shot_reader](../../../arduino/reference/exemples/wsen-pads.md#one_shot_reader) fait la même chose, mais écrit `WSEN-PADS read failed.` si le capteur ne répond pas à temps, puis passe à la lecture suivante. Ici, `WSENPADSTimeout` arrête le programme.

## `temp_pressure_display.py` {#temp_pressure_display}

**Ce qu'on observe** : chaque seconde, la température, la pression et une barre de 20 caractères pour chacune, par exemple :

```text
T: 24.3°C [############--------] | P:1008.4hPa [#########-----------]
```

La barre de température va de 15 °C (vide) à 30 °C (pleine) : chaque `#` vaut 0,75 °C. Celle de pression va de 960 à 1060 hPa : chaque `#` vaut 5 hPa, soit une quarantaine de mètres d'altitude, si bien qu'elle ne bouge presque pas dans une pièce.

Le programme ne termine jamais sa ligne par un saut de ligne : il commence chaque affichage par un retour chariot (`\r`), qui ramène au début de la même ligne. Dans un terminal, par exemple avec [mpremote](../../outils/mpremote/index.md), la ligne se réécrit donc sur place. La console de cette page, elle, traite le retour chariot comme un saut de ligne : chaque mesure s'y affiche sur une nouvelle ligne.

```python file=.external/micropython-steami-lib/lib/wsen-pads/examples/temp_pressure_display.py

```

**Comment ça marche** : c'est l'équivalent du croquis Arduino [temp_pressure_display](../../../arduino/reference/exemples/wsen-pads.md#temp_pressure_display). Le programme n'appelle pas `set_continuous()` : chaque seconde, `read()` demande une mesure unique au capteur.

`bar_graph()` dessine ensuite chaque barre. Elle ramène d'abord la valeur entre les deux bornes : une température sous 15 °C donne une barre vide, au-dessus de 30 °C une barre pleine. Elle calcule ensuite la part de l'intervalle que représente la valeur, puis remplit autant de cases sur 20 (`width`), en arrondissant vers le bas avec `int()` : 24,3 °C représentent 62 % de l'intervalle de 15 à 30 °C, soit 12,4 cases, donc 12 `#`.

`format()` met en forme les nombres avec une décimale, sur 5 caractères pour la température et 6 pour la pression, et `print("\r" + line, end="")` envoie la ligne sans saut de ligne. Pour changer les bornes des barres, copier le programme dans [Thonny](../../outils/thonny/index.md) et y modifier `TEMP_MIN`, `TEMP_MAX`, `PRESS_MIN` et `PRESS_MAX` : des bornes de 1000 et 1020 hPa, par exemple, rendent la barre de pression cinq fois plus sensible.

## `threshold_alert.py` {#threshold_alert}

**Ce qu'on observe** : au démarrage, la console écrit `Pressure monitor started` puis `Alert threshold: 1000 hPa`. Ensuite, elle n'écrit rien tant que la pression reste au-dessus du seuil : le programme n'affiche jamais la pression elle-même. Quand la pression passe sous 1000 hPa, la console écrit une fois `ALERT: pressure dropped below 1000 hPa` ; quand elle repasse au-dessus, une fois `INFO: pressure back above 1000 hPa`. Si la pression est déjà sous le seuil au démarrage, ce qui est courant à plus d'une centaine de mètres d'altitude, l'alerte s'affiche dès la première lecture. Juste après le branchement de la carte, la première lecture peut valoir 0 hPa (voir [Le driver en bref](#le-driver-en-bref)) : la console écrit alors une fausse alerte, suivie une seconde plus tard de la ligne `INFO` si la pression réelle est au-dessus du seuil.

Pour voir l'alerte sans attendre une tempête, copier le programme dans [Thonny](../../outils/thonny/index.md) et remplacer le seuil `PRESSURE_ALERT_HPA` par le nombre entier juste en dessous de la pression du moment, lue par exemple avec [`basic_reader.py`](#basic_reader). Avec une pression de 1008,42 hPa et un seuil de 1008, monter la carte d'environ 3,5 m, un peu plus d'un étage, suffit à passer sous le seuil (1 hPa correspond à environ 8 m d'altitude).

```python file=.external/micropython-steami-lib/lib/wsen-pads/examples/threshold_alert.py

```

**Comment ça marche** : c'est l'équivalent du croquis Arduino [threshold_alert](../../../arduino/reference/exemples/wsen-pads.md#threshold_alert), sans l'attente de la première mesure. `set_continuous(odr=ODR_10_HZ)` met le capteur en mesure continue. Ensuite, une fois par seconde (`READ_INTERVAL_S`), `pressure_hpa()` lit la dernière mesure et le programme la compare au seuil. La variable `alert_active` retient si l'alerte est en cours : le programme n'écrit une ligne que quand cet état change, pas à chaque seconde.

L'exemple n'a pas d'**hystérésis** : le même seuil sert à entrer dans l'alerte et à en sortir. Quand la pression reste tout près du seuil, les petites variations de la mesure peuvent la faire passer d'un côté à l'autre, et la console alterne alors des lignes `ALERT` et `INFO`. Deux seuils écartés, par exemple une sortie d'alerte 0,5 hPa au-dessus de l'entrée, éviteraient ces allers-retours.

Le capteur mesure la pression du lieu, pas la pression ramenée au niveau de la mer que donnent les bulletins météo : à 300 m d'altitude, elle est plus basse d'environ 35 hPa. Un seuil fixe de 1000 hPa n'a donc le sens d'un avertissement météo que près du niveau de la mer ; ailleurs, il faut l'abaisser selon l'altitude.

## `pressure_trend.py` {#pressure_trend}

**Ce qu'on observe** : toutes les 10 secondes, la console écrit la pression et une tendance, de la forme `P: 1008.423 hPa, Pressure is stable`. La première ligne se termine par `N/A` : il faut au moins deux valeurs pour comparer. Ensuite, la tendance vaut `stable`, `rising` (la pression monte, ce qui annonce plutôt du beau temps) ou `falling` (la pression baisse, ce qui annonce plutôt de la pluie ou du vent).

Avec les réglages d'origine, la tendance reste `stable` sur une carte immobile : l'exemple ne compare que des mesures prises à moins de deux minutes d'écart, trop peu pour une évolution météo (voir plus bas). Pour la voir changer, emporter la carte au moins deux étages plus haut et l'y laisser : quelques dizaines de secondes plus tard, la ligne se termine par `falling`, puis revient à `stable` quand les valeurs gardées ont surtout été mesurées à la nouvelle hauteur. En redescendant, la console écrit de même `rising`.

Juste après le branchement de la carte, si la première lecture vaut 0 hPa (voir [Le driver en bref](#le-driver-en-bref)), la tendance affiche `rising` jusqu'à ce que cette valeur sorte de l'historique, à la onzième ligne, une centaine de secondes après le lancement.

```python file=.external/micropython-steami-lib/lib/wsen-pads/examples/pressure_trend.py

```

**Comment ça marche** : c'est l'équivalent du croquis Arduino [pressure_trend](../../../arduino/reference/exemples/wsen-pads.md#pressure_trend). Le capteur mesure en continu, dix fois par seconde. Toutes les 10 secondes, le programme lit la pression avec `pressure_hpa()` et l'ajoute à la liste `pressure_history`, qui garde les 10 dernières valeurs (`MAX_VALUES`), de la plus ancienne à la plus récente : quand elle en compte une de trop, `pop(0)` retire la plus ancienne.

`get_trend()` coupe ensuite l'historique en deux moitiés, les valeurs les plus anciennes et les plus récentes (avec un nombre impair de valeurs, la moitié récente en a une de plus), et compare leurs moyennes. Si l'écart est inférieur à 0,5 hPa (`THRESHOLD`), la tendance est `stable` ; sinon, elle est `rising` si la moyenne récente est la plus haute, `falling` si elle est la plus basse. Comparer des moyennes plutôt que deux mesures isolées atténue les petites variations d'une mesure à l'autre. Un écart de 0,5 hPa correspond à environ 4 m d'altitude : un seul étage, environ 0,36 hPa, ne suffit pas à changer la tendance.

Les dix valeurs couvrent une minute et demie, et les milieux des deux moitiés sont à 50 secondes l'un de l'autre. Une évolution météo se mesure en hPa par heure, rarement plus de quelques-uns : sur 50 secondes, elle reste loin de 0,5 hPa. Pour suivre la météo, copier le programme dans [Thonny](../../outils/thonny/index.md) et remplacer `sleep(10)` par `sleep(1200)` (20 minutes), pour que les dix valeurs couvrent trois heures.

## `altitude.py` {#altitude}

**Ce qu'on observe** : toutes les demi-secondes environ, la console écrit la pression, puis l'altitude estimée, sur deux lignes suivies d'une ligne vide, de la forme `Pressure: 1000.0 hPa` et `Altitude: 110.9 m`, avec plus de décimales. Après dix lectures, environ cinq secondes, le programme s'arrête. Cette altitude peut être fausse de plusieurs dizaines de mètres selon la météo du jour, mais elle suit bien les changements de hauteur : en montant d'un étage, elle augmente d'environ 3 m.

```python file=.external/micropython-steami-lib/lib/wsen-pads/examples/altitude.py

```

**Comment ça marche** : c'est l'équivalent du croquis Arduino [altitude](../../../arduino/reference/exemples/wsen-pads.md#altitude), mais limité à dix lectures, faites chacune par une mesure unique avec `read()` ; la température lue n'est pas utilisée. Le capteur ne connaît pas l'altitude, il ne donne qu'une pression. C'est `pressure_to_altitude()` qui la convertit, avec le modèle de l'**atmosphère standard internationale** : une atmosphère de référence à 1013,25 hPa et 15 °C au niveau de la mer, dont la température baisse de 6,5 °C par kilomètre. Dans ce modèle, l'altitude correspondant à une pression _P_ est :

```text
altitude (m) = 44330 × (1 − (P / P0)^0,1903)
```

avec `P0` = 1013,25 hPa (`SEA_LEVEL_PRESSURE`) et l'exposant 0,1903 (`EXPONENT`). Par exemple, 1000 hPa donnent environ 111 m. Près du niveau de la mer, un écart de 1 hPa correspond à environ 8 m d'altitude.

La pression de référence `P0` est la vraie limite de cet exemple. La pression au niveau de la mer n'est pas toujours de 1013,25 hPa : elle change avec la météo, et chaque hPa d'écart décale l'altitude affichée de 8 m environ. L'altitude affichée est trop basse par temps anticyclonique (haute pression), trop haute par temps dépressionnaire. Pour une altitude juste un jour donné, copier le programme dans [Thonny](../../outils/thonny/index.md) et remplacer `SEA_LEVEL_PRESSURE` par la pression du jour ramenée au niveau de la mer (le **QNH**), donnée par une station météo proche. Les écarts d'altitude, eux, restent justes sans réglage, tant que la météo ne change pas entre les deux mesures.

## `altitude_calibration.py` {#altitude_calibration}

**Ce qu'on observe** : au démarrage, la console écrit un bilan de la calibration, par exemple :

```text
Calibration:
  Measured pressure: 1008.4 hPa
  Known altitude:    12.0 m
  Sea-level pressure: 1009.8 hPa
--------------------------------------------------
```

Ensuite, elle écrit chaque seconde l'altitude et la pression, par exemple `Altitude:   12.0 m | Pressure: 1008.4 hPa`. Au départ, l'altitude affichée est proche de l'altitude connue, 12 m dans l'exemple ; elle suit ensuite les changements de hauteur de la carte, d'environ 3 m par étage.

```python file=.external/micropython-steami-lib/lib/wsen-pads/examples/altitude_calibration.py

```

**Comment ça marche** : c'est l'équivalent du croquis Arduino [altitude_calibration](../../../arduino/reference/exemples/wsen-pads.md#altitude_calibration). L'exemple utilise le modèle d'atmosphère standard de [`altitude.py`](#altitude), mais commence par le prendre à l'envers. Dans `altitude.py`, la pression au niveau de la mer est fixée à 1013,25 hPa, et la météo du jour décale l'altitude affichée. Ici, c'est l'altitude du lieu de départ qui est donnée, `KNOWN_ALTITUDE`, et le programme en déduit la pression au niveau de la mer à partir d'une mesure de pression _P_ faite au démarrage :

```text
P0 = P / (1 − h / 44330)^5,255
```

avec _h_ = `KNOWN_ALTITUDE`. Avec 1008,4 hPa mesurés à 12 m, `P0` vaut environ 1009,8 hPa : c'est la pression du jour ramenée au niveau de la mer, l'équivalent du QNH dont parle [`altitude.py`](#altitude). Ensuite, chaque seconde, le programme mesure la pression et calcule l'altitude avec la formule habituelle, `44330 × (1 − (P / P0)^(1 / 5,255))`, où 1 / 5,255 vaut environ 0,1903, mais avec ce `P0` calibré au lieu de 1013,25 hPa.

Le programme n'appelle pas `set_continuous()` : le capteur reste en veille, et chaque appel de `pressure_hpa()` lui demande une mesure unique. Si le capteur ne répond pas à temps, `WSENPADSTimeout` arrête le programme. Les nombres sont mis en forme sur 6 caractères, d'où les espaces devant une altitude courte.

`KNOWN_ALTITUDE` vaut 12 m dans l'exemple : pour une altitude juste, copier le programme dans [Thonny](../../outils/thonny/index.md) et y mettre l'altitude du lieu où la carte se trouve, donnée par une carte topographique ou un GPS. Lancé depuis cette page, le programme garde 12 m : l'altitude affichée vaut alors 12 m au démarrage, quel que soit le lieu, et seuls ses écarts ont un sens.

La calibration repose sur une seule mesure, faite au démarrage, et suppose que la carte se trouve à ce moment-là à l'altitude `KNOWN_ALTITUDE`. Relancer le programme ailleurs refait la calibration avec la même altitude, donc une calibration fausse. Comme pour [`floor_detector.py`](#floor_detector), la référence ne change plus ensuite : si la météo fait varier la pression, l'altitude dérive d'environ 8 m par hPa. Pour recaler l'altitude, revenir au lieu d'altitude connue, cliquer sur **Arrêter**, puis relancer le programme.

## `floor_detector.py` {#floor_detector}

**Ce qu'on observe** : au démarrage, la console écrit `Measuring baseline pressure...`. Pendant une dizaine de secondes, garder la carte immobile, à hauteur constante : la console écrit ensuite la pression de référence, de la forme `Baseline pressure: 1008.423 hPa`. Cet endroit devient l'étage 0. Ensuite, toutes les cinq secondes environ, la console écrit `Measuring...`, puis une ligne de la forme :

```text
Avg Pressure: 1008.401 hPa  Altitude Diff: 0.1855469 m  Floor Change: 0
```

En emportant la carte un étage plus haut, par l'escalier ou l'ascenseur, `Altitude Diff` passe à environ 3 m et `Floor Change` à `1` ; en redescendant, `Floor Change` revient à `0`. `Floor Change` compte les étages depuis le point de départ, pas depuis la mesure précédente. La docstring en tête de l'exemple annonce des lignes `Floor +1` ou `Floor -1`, mais le programme écrit ces lignes `Avg Pressure`, à chaque mesure, même quand l'étage ne change pas.

```python file=.external/micropython-steami-lib/lib/wsen-pads/examples/floor_detector.py

```

**Comment ça marche** : le capteur mesure en continu, dix fois par seconde. Le programme commence par une **calibration** : il fait la moyenne de 20 lectures (`SAMPLES_FOR_BASELINE`), une par demi-seconde, et la garde comme pression de référence, `baseline_pressure`. Ensuite, chaque mesure est la moyenne de 10 lectures (`SAMPLES_PER_MEASURE`), une par demi-seconde elles aussi. Faire la moyenne de plusieurs lectures atténue leurs petites variations.

L'écart d'altitude se calcule avec la formule de [`altitude.py`](#altitude), en prenant la pression de référence à la place de la pression au niveau de la mer : `44330 × (1 − (P / Pref)^(1 / 5,255))`. Le résultat est directement la hauteur au-dessus du point de départ, positive en montant ; pas besoin du QNH ici. Le programme divise cet écart par la hauteur d'un étage, `METERS_PER_FLOOR` (3 m), et l'arrondit à l'entier le plus proche avec `round()`. Un étage de 3 m ne représente qu'environ 0,36 hPa de différence de pression.

Contrairement au croquis Arduino [floor_detector](../../../arduino/reference/exemples/wsen-pads.md#floor_detector), l'exemple n'a pas d'**hystérésis** : quand l'écart reste près de la limite entre deux étages, vers 1,5 m, les petites variations de la mesure peuvent faire alterner `Floor Change` entre deux valeurs. Le croquis Arduino compte aussi avec des étages de 2,8 m.

La référence est mesurée une seule fois, au démarrage. Si la pression extérieure change avec la météo, l'écart dérive : une baisse d'environ 0,18 hPa (1,5 m d'écart) suffit à faire « monter » la carte d'un étage sans qu'elle bouge. Le comptage reste donc fiable sur un trajet court, pas sur une journée ; pour repartir de l'étage actuel, cliquer sur **Arrêter**, puis relancer le programme. Juste après le branchement de la carte, si la première lecture vaut 0 hPa (voir [Le driver en bref](#le-driver-en-bref)), la référence est trop basse d'un vingtième, environ 50 hPa, et la console affiche des écarts de plusieurs centaines de mètres : relancer alors le programme.

## `weather_station.py` {#weather_station}

Cet exemple combine le capteur et le [fichier du disque USB](../../explorer/fichiers/disque-usb.md) de la carte, celui du lecteur **STEAMI** : il enregistre la température et la pression toutes les 5 secondes dans un fichier CSV. Il faut une V1a ou une V1b pour le WSEN-PADS. L’enregistrement demande aussi un pont DAPLink qui répond sur le bus I²C interne, dont la compatibilité avec cet exemple reste à vérifier sur ces deux révisions (voir [Exemples DAPLINK_FLASH](./daplink-flash.md)).

:::warning

Ce programme **modifie la carte** : il nomme `WSTATION.CSV` le fichier du disque USB, quel que soit son nom d'avant, et y ajoute ses lignes à la suite de celles qui existent. Il ne l'efface jamais : à chaque lancement, il ajoute des lignes, et un nouveau lancement continue le même fichier. Pour repartir d'un fichier vide, voir plus bas.

:::

**Ce qu'on observe** : sur une V1b, la console écrit, toutes les 5 secondes environ, la pression et la température, de la forme `P : 1008.423 hPa  T : 24.31 °C`. Chaque mesure est aussi ajoutée au fichier **WSTATION.CSV**, sous la forme `24.3;1008.4`, après la ligne de titres `temperature;pression`, écrite seulement si le fichier est vide. Sur une V1c, l'exemple s'arrête sur l'erreur `WSENPADSDeviceNotFound` avant de toucher au fichier : rien n'est écrit. Si le pont DAPLink ne répond pas, le programme s'arrête sur une `OSError`, là aussi avant d'écrire ; s'il se dit occupé, cet arrêt peut prendre jusqu'à 30 secondes.

```python file=.external/micropython-steami-sample/examples/wsen-pads/weather-station/main.py confirm="Renomme WSTATION.CSV le fichier du disque USB, puis y ajoute une ligne toutes les 5 secondes dans la mémoire flash externe, jusqu'à l'arrêt du programme ; les lignes déjà écrites restent. Sur une V1c, sans WSEN-PADS, le programme s'arrête avant de toucher au fichier"

```

**Dossier** : <LienSample id="wsen-pads/weather-station" />.

**Comment ça marche** : c'est l'équivalent du croquis Arduino [weather_station](../../../arduino/reference/exemples/wsen-pads.md#weather_station), qui écrit les mêmes titres, mais qui efface le fichier à chaque démarrage tant que son réglage `ERASE_ON_START` vaut `true` (sa valeur par défaut) : ici, le fichier n'est jamais effacé. Malgré le nom du fichier, le programme ne calcule pas d'altitude.

1. **Le capteur.** La création du driver vérifie le WSEN-PADS ; sur une V1c, l'exemple s'arrête là. Le programme crée ensuite le pont DAPLink (`DaplinkBridge`) et le fichier (`DaplinkFlash`), sur le bus I²C interne, `Steami.i2c()`, puis `set_continuous(odr=ODR_10_HZ)` met le capteur en mesure continue.
2. **Le nom.** `set_filename("WSTATION", "CSV")` nomme le fichier **WSTATION.CSV**, sans effacer son contenu.
3. **Le fichier vide.** `read_sector(0)` lit le premier secteur du fichier, en octets bruts : un fichier vide commence par l'octet `0xFF`. Si la lecture échoue (`OSError`), le programme prend le fichier pour vide.
4. **L'en-tête.** Seulement si le fichier est vide, `write_line("temperature;pression")` écrit les noms des deux colonnes.

Ensuite, toutes les 5 secondes, la boucle lit la pression avec `pressure_hpa()` et la température avec `temperature()`, les écrit sur la console, puis `write_line()` ajoute au fichier une ligne avec la température et la pression, arrondies à une décimale par `format()` et séparées par un point-virgule. Une écriture qui échoue lève une `OSError`, qui arrête le programme. Au moment de la première lecture, le capteur mesure déjà depuis plus d'une demi-seconde : la première ligne ne risque pas de valoir 0 hPa.

**Garder les mesures** : le programme ne s'arrête pas de lui-même. Après **Arrêter**, les lignes déjà écrites restent dans le fichier, et un nouveau lancement ajoute les siennes à la suite, sans nouvel en-tête. Pour repartir d'un fichier vide, appeler une fois `fichier.clear_flash()` dans une copie du programme, puis `fichier.read_sector(0)`, qui attend la fin de l'effacement. Le lecteur **STEAMI** montre le fichier tel qu'il était au démarrage du DAPLink : pour voir les nouvelles lignes, débrancher le câble USB, et aussi la batterie si elle est branchée, puis rebrancher ; le bouton **Reset** ne suffit pas (voir [Le fichier du disque USB](../../explorer/fichiers/disque-usb.md)). Lancé depuis cette page, le programme n'est pas enregistré sur la carte : au rebranchement, il ne repart pas.

Le fichier s'ouvre avec un éditeur de texte ou un tableur. Il contient une mesure par ligne, la température en °C puis la pression en hPa, séparées par un point-virgule :

```text
temperature;pression
24.3;1008.4
24.3;1008.5
24.4;1008.4
```

Les valeurs de cet extrait sont données pour l'exemple. Le fichier n'a pas de colonne de temps : les lignes sont espacées d'un peu plus de 5 secondes. Les nombres utilisent le point comme séparateur décimal : selon les réglages régionaux, le tableur peut demander de le préciser.
