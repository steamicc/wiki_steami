---
title: Exemples WSEN-PADS
sidebar_label: WSEN-PADS (pression)
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import TOCInline from '@theme/TOCInline';

# Exemples WSEN-PADS : capteur de pression

Le WSEN-PADS, de Wurth Elektronik, mesure la **pression atmosphérique absolue**, c'est-à-dire le poids de l'air au-dessus de la carte, en hectopascals (hPa). Au niveau de la mer, elle vaut environ 1013 hPa ; elle baisse quand on monte, puisqu'il reste moins d'air au-dessus, et elle varie aussi avec la météo. Le capteur mesure aussi la température : la sienne, sur la carte, qui peut différer un peu de celle de l'air de la pièce.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

Le WSEN-PADS (repère U12) équipe les **V1a et V1b** (voir [Révisions de la carte](/docs/hardware/revisions#capteurs-internes)). La **V1c** ne l'a plus : la pression y est mesurée par le BME280. Sur une V1c, les dix exemples de cette page ne trouvent pas le capteur : ils écrivent `WSEN-PADS not detected — check wiring.` (`WSEN-PADS non détecté : vérifier le câblage.` pour weather_station) puis s'arrêtent. Ce n'est pas un problème de câblage, le composant est simplement absent. Ses caractéristiques, sa fiche technique et son schéma sont sur la page [Capteur de pression WSEN-PADS](/docs/hardware/main-components/sensors/wsen-pads).

Neuf de ces exemples sont ceux de la bibliothèque STeaMi, dans **Fichier → Exemples → STeaMi → WSEN-PADS** de l'Arduino IDE ; ils écrivent leurs messages en anglais. [weather_station](#weather_station) est un croquis du dépôt d'exemples [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), qui écrit ses messages en français. Ils n'utilisent pas l'écran : ce qu'il affiche ne vient pas de l'exemple. Un seul, [weather_station](#weather_station), écrit sur la carte : il efface le fichier du lecteur USB **STEAMI** pour y enregistrer ses mesures. La page [Capteurs](../../explorer/environnement.md) donne la façon la plus simple de lire la pression, avec la classe `SteamiPressure`, qui marche aussi sur une V1c ; ici, les exemples utilisent directement le driver du composant. Comme ils créent eux-mêmes ce driver, une calibration de température du WSEN-PADS enregistrée sur la carte ne s'applique pas à la température qu'ils affichent (voir [Calibrations](../../explorer/avance/carte.md#calibrations)) ; `setTemperatureOffset()` ou `calibrateTemperature()` permettent de la corriger à la main.

## Le driver en bref

Les exemples n'utilisent que quelques fonctions du driver `SteamiWsenPads` :

- `SteamiWsenPads sensor(Steami.wire());` crée le driver sur le [bus I²C interne](../../demarrer/installation.md#le-bus-ic-interne) de la carte, où le capteur répond à l'adresse `0x5D`.
- `begin()` attend 5 ms, vérifie que le capteur répond sur le bus, attend qu'il ait fini de démarrer (20 ms au plus), puis contrôle son identifiant (`0xB3`). Il le configure ensuite et le laisse **en veille** : après `begin()`, le capteur ne mesure pas encore. Si l'une de ces étapes échoue, `begin()` renvoie `false`, et les exemples écrivent `WSEN-PADS not detected — check wiring.` puis s'arrêtent.
- `setContinuous(ODR_1_HZ)` lance les mesures en continu, au rythme choisi : ici une mesure par seconde, dix avec `ODR_10_HZ` (`ODR` pour _output data rate_, le débit de mesures ; le capteur va jusqu'à `ODR_200_HZ`). Le capteur mesure ensuite tout seul, à son rythme. Comme `begin()`, elle active aussi la **mise à jour par bloc** : le capteur ne remplace pas une mesure pendant que le programme est en train de la lire, ce qui évite de mélanger les octets de deux mesures.
- `dataReady()` demande au capteur si une nouvelle mesure de pression **et** une nouvelle mesure de température sont prêtes.
- `read()` lit la dernière mesure et la renvoie dans une structure à deux champs : `pressure`, en hPa, et `temperature`, en °C. Le capteur donne la pression comme un nombre entier sur 24 bits, par pas de 1/4096 hPa, et la température en centièmes de degré : le driver fait la division. En mesure continue, `read()` n'attend pas et ne vérifie pas que la mesure est nouvelle : c'est le rôle de `dataReady()`, appelé avant. Si le capteur est en veille, `read()` lui demande d'abord une mesure unique et l'attend, jusqu'à 100 ms ; s'il ne répond pas à temps, elle renvoie `NAN` dans les deux champs.
- `pressureHpa()` et `temperature()` lisent une seule grandeur : la pression en hPa, ou la température en °C. Elles se comportent comme `read()` : en mesure continue, elles renvoient la dernière mesure sans attendre ; en veille, chacune demande sa propre mesure unique et l'attend, jusqu'à 100 ms, puis renvoie `NAN` si le capteur n'a pas répondu.
- `readOneShot()` demande toujours une **mesure unique** : elle remet le capteur en veille s'il mesurait en continu, lance une mesure, l'attend jusqu'à 100 ms, puis renvoie la même structure que `read()`, avec `NAN` dans les deux champs si le capteur n'a pas répondu.

Le capteur fonctionne donc de deux façons, et les exemples se partagent entre les deux :

- **En veille, mesure à la demande** : le capteur ne mesure que quand le programme le lui demande, ce qui économise de l'énergie entre deux lectures. C'est le cas de [one_shot_reader](#one_shot_reader), [temp_pressure_display](#temp_pressure_display) et [altitude_calibration](#altitude_calibration), qui n'appellent jamais `setContinuous()`.
- **En mesure continue** : le capteur mesure à son rythme et le programme vient lire la dernière mesure. C'est le cas des sept autres exemples. Juste après `setContinuous()`, aucune mesure n'est encore faite : après une mise sous tension, les registres de mesure sont vides, et une lecture immédiate donnerait 0 hPa. Les exemples attendent donc que `dataReady()` signale la première mesure, soit avant chaque lecture, soit une seule fois dans `setup()`.

Le driver propose d'autres réglages que les exemples n'utilisent pas : un filtre passe-bas sur la pression (`enableLowPass()`), un mode à faible bruit (`enableLowNoise()`) et un ajustement de la température (`setTemperatureOffset()`, `calibrateTemperature()`). `begin()` et `setContinuous()` réécrivent tout le registre où se règle le filtre passe-bas, ce qui le désactive : pour s'en servir, appeler `enableLowPass()` après `setContinuous()`.

Le capteur peut aussi signaler chaque nouvelle mesure sur une broche d'interruption, si on le configure pour cela ; le driver ne le fait pas. Sur la carte, cette ligne (`INT_PRESSURE`) n'arrive de toute façon qu'au point de test TP30 et n'est pas reliée au microcontrôleur (voir [Signaux d'interruption des capteurs](/docs/hardware/pin-mapping/internal-bus#signaux-dinterruption-des-capteurs)) : `dataReady()` lit l'état du capteur dans son registre `STATUS`, par le bus I²C.

## read_pressure_temperature {#read_pressure_temperature}

**Ce qu'on observe** : la console écrit une ligne par seconde environ, avec la pression et la température, par exemple `P=1008.42 hPa  T=24.31 C`. La pression change peu dans une pièce : en soulevant la carte d'un mètre, elle baisse d'environ 0,12 hPa, un écart qui devrait se voir sur la deuxième décimale, en comparant quelques lignes avant et après.

```cpp file=.external/arduino-steami/examples/WSEN-PADS/read_pressure_temperature/read_pressure_temperature.ino

```

**Comment ça marche** : c'est le squelette des exemples en mesure continue. Dans `setup()`, `begin()` vérifie et configure le capteur, qui reste en veille, puis `setContinuous(ODR_1_HZ)` le met en mesure continue, une fois par seconde. Dans `loop()`, le programme vient voir toutes les 10 ms si une mesure est prête ; dès qu'elle l'est, `read()` la lit, le programme l'écrit avec deux décimales, puis attend une seconde.

Comme le capteur mesure une fois par seconde, la mesure suivante est déjà prête à la fin de cette attente : la console reçoit une ligne à peu près à chaque mesure.

<EssayerExemple id="WSEN-PADS/read_pressure_temperature" />

## continuous_reader {#continuous_reader}

**Ce qu'on observe** : la console écrit dix lignes, une par demi-seconde environ, avec la pression et la température, par exemple `P: 1008.42 hPa  T: 24.31 °C`, puis plus rien : le programme s'arrête après la dixième lecture. Pour le relancer, appuyer sur le bouton Reset de la carte.

```cpp file=.external/arduino-steami/examples/WSEN-PADS/continuous_reader/continuous_reader.ino

```

**Comment ça marche** : `setContinuous(ODR_10_HZ)` met le capteur en mesure continue, dix fois par seconde, puis le programme attend que `dataReady()` signale la première mesure. Tout le travail se fait ensuite dans `setup()` : une boucle `for` fait dix lectures (`READINGS`), chacune avec `pressureHpa()` puis `temperature()`, les écrit avec deux décimales et attend une demi-seconde. `loop()` est vide.

En mesure continue, ces deux fonctions ne déclenchent aucune mesure : elles lisent la dernière que le capteur a rangée dans ses registres. Pendant la demi-seconde d'attente, le capteur en fait cinq nouvelles, et le programme ne lit que la plus récente. Après la dixième ligne, le capteur continue de mesurer dix fois par seconde, même si le programme ne lit plus rien. [one_shot_reader](#one_shot_reader) fait les mêmes dix lectures avec le capteur en veille.

<EssayerExemple id="WSEN-PADS/continuous_reader" />

## one_shot_reader {#one_shot_reader}

**Ce qu'on observe** : la même chose qu'avec [continuous_reader](#continuous_reader) : dix lignes, une par demi-seconde environ, par exemple `P: 1008.42 hPa  T: 24.31 °C`, puis plus rien. Si le capteur ne répond pas à temps, la ligne est remplacée par `WSEN-PADS read failed.` et le programme passe à la lecture suivante. La différence ne se voit pas sur la console : elle est dans la façon dont le capteur mesure.

```cpp file=.external/arduino-steami/examples/WSEN-PADS/one_shot_reader/one_shot_reader.ino

```

**Comment ça marche** : le programme n'appelle jamais `setContinuous()` : après `begin()`, le capteur reste en veille. À chaque tour de la boucle `for`, `readOneShot()` lui demande une mesure unique, attend qu'elle soit prête (100 ms au plus) et renvoie la pression et la température de cette même mesure. Le programme vérifie la pression : `NAN` signale que le capteur n'a pas répondu à temps. Il attend ensuite une demi-seconde ; comme la mesure prend elle-même un peu de temps, deux lignes sont séparées d'un peu plus d'une demi-seconde.

Entre deux lectures, le capteur ne mesure pas, ce qui économise de l'énergie : ce mode convient à un programme qui lit rarement, sur batterie par exemple. En mesure continue, au contraire, le capteur mesure sans arrêt, même quand le programme ne lit rien, mais la lecture est immédiate. Après la dixième ligne, le capteur reste en veille.

<EssayerExemple id="WSEN-PADS/one_shot_reader" />

## temp_pressure_display {#temp_pressure_display}

**Ce qu'on observe** : dans un terminal adapté (voir ci-dessous), une seule ligne, réécrite chaque seconde, avec la température, la pression et une barre de 20 caractères pour chacune, par exemple :

```text
T: 24.3°C [############--------] | P:1008.4hPa [#########-----------]
```

La barre de température va de 15 °C (vide) à 30 °C (pleine) : chaque `#` vaut 0,75 °C. Celle de pression va de 960 à 1060 hPa : chaque `#` vaut 5 hPa, soit une quarantaine de mètres d'altitude, si bien qu'elle ne bouge presque pas dans une pièce.

**La console de cette page reste vide** avec cet exemple. Le programme ne termine jamais sa ligne par un saut de ligne : il commence chaque affichage par un retour chariot (`\r`), qui ramène au début de la même ligne. Or la console de cette page n'affiche que des lignes complètes, terminées par un saut de ligne : tant que le capteur répond, elle n'affiche rien. Seuls les messages d'erreur, terminés par un saut de ligne, y apparaissent, comme `WSEN-PADS not detected — check wiring.` sur une V1c. Pour voir la ligne se mettre à jour, utiliser un terminal qui comprend le retour chariot, comme `pio device monitor`, `screen` ou PuTTY, à 115200 bauds. Avant de l'ouvrir, quitter cette page pour une page sans exemple à essayer : la page libère alors la carte. D'après le commentaire de l'exemple, un moniteur série qui ne traite pas le retour chariot peut au contraire afficher les mesures les unes à la suite des autres.

```cpp file=.external/arduino-steami/examples/WSEN-PADS/temp_pressure_display/temp_pressure_display.ino

```

**Comment ça marche** : le programme n'appelle pas `setContinuous()` : chaque seconde, `read()` trouve le capteur en veille, lui demande une mesure unique et l'attend. Si la mesure échoue, le programme écrit `WSEN-PADS read failed.` sur une nouvelle ligne et réessaie une seconde plus tard.

Sinon, `barGraph()` dessine chaque barre. Elle ramène d'abord la valeur entre les deux bornes : une température sous 15 °C donne une barre vide, au-dessus de 30 °C une barre pleine. Elle calcule ensuite la part de l'intervalle que représente la valeur, puis remplit autant de cases sur 20 (`BAR_WIDTH`), en arrondissant vers le bas : 24,3 °C représentent 62 % de l'intervalle de 15 à 30 °C, soit 12,4 cases, donc 12 `#`.

Le programme met en forme les nombres avec `dtostrf()`, avec une décimale, sur 5 caractères pour la température et 6 pour la pression : avec la bibliothèque C par défaut (Newlib Nano), `snprintf()` n'écrit pas les nombres à virgule. Il assemble enfin la ligne avec `snprintf()` et l'envoie avec `Serial.print()`, sans saut de ligne. Pour changer les bornes des barres, modifier `TEMP_MIN`, `TEMP_MAX`, `PRESS_MIN` et `PRESS_MAX` en tête du programme, puis le recompiler, par exemple dans un [Codespace](../../outils/codespace.md) : des bornes de 1000 et 1020 hPa, par exemple, rendent la barre de pression cinq fois plus sensible.

<EssayerExemple id="WSEN-PADS/temp_pressure_display" />

## threshold_alert {#threshold_alert}

**Ce qu'on observe** : au démarrage, la console écrit `Pressure monitor started` puis `Alert threshold: 1000 hPa`. Ensuite, elle n'écrit rien tant que la pression reste au-dessus du seuil : le programme n'affiche jamais la pression elle-même. Quand la pression passe sous 1000 hPa, la console écrit une fois `ALERT: pressure dropped below 1000 hPa` ; quand elle repasse au-dessus, une fois `INFO: pressure back above 1000 hPa`. Si la pression est déjà sous le seuil au démarrage, ce qui est courant à plus d'une centaine de mètres d'altitude, l'alerte s'affiche dès la première lecture.

Pour voir l'alerte sans attendre une tempête, remplacer le seuil `PRESSURE_ALERT_HPA`, un nombre entier de hPa, par l'entier juste en dessous de la pression du moment, lue par exemple avec [read_pressure_temperature](#read_pressure_temperature), puis recompiler l'exemple, par exemple dans un [Codespace](../../outils/codespace.md). Avec une pression de 1008,42 hPa et un seuil de 1008, monter la carte d'environ 3,5 m, un peu plus d'un étage, suffit à passer sous le seuil (1 hPa correspond à environ 8 m d'altitude).

```cpp file=.external/arduino-steami/examples/WSEN-PADS/threshold_alert/threshold_alert.ino

```

**Comment ça marche** : `setContinuous(ODR_10_HZ)` met le capteur en mesure continue, puis le programme attend la première mesure : sans cette attente, les registres, vides après une mise sous tension, donneraient 0 hPa, et une fausse alerte. Ensuite, une fois par seconde (`READ_INTERVAL_MS`), `pressureHpa()` lit la dernière mesure et le programme la compare au seuil. La variable `alertActive` retient si l'alerte est en cours : le programme n'écrit une ligne que quand cet état change, pas à chaque seconde.

Contrairement à [floor_detector](#floor_detector), l'exemple n'a pas d'**hystérésis** : le même seuil sert à entrer dans l'alerte et à en sortir. Quand la pression reste tout près du seuil, les petites variations de la mesure peuvent la faire passer d'un côté à l'autre, et la console alterne alors des lignes `ALERT` et `INFO`. Deux seuils écartés, par exemple une sortie d'alerte 0,5 hPa au-dessus de l'entrée, éviteraient ces allers-retours.

Le capteur mesure la pression du lieu, pas la pression ramenée au niveau de la mer que donnent les bulletins météo : à 300 m d'altitude, elle est plus basse d'environ 35 hPa. Un seuil fixe de 1000 hPa n'a donc le sens d'un avertissement météo que près du niveau de la mer ; ailleurs, il faut l'abaisser selon l'altitude.

<EssayerExemple id="WSEN-PADS/threshold_alert" />

## pressure_trend {#pressure_trend}

**Ce qu'on observe** : toutes les 10 secondes, la console écrit la pression et une tendance, par exemple `P: 1008.42 hPa, Pressure is stable`. La première ligne se termine par `N/A` : il faut au moins deux valeurs pour comparer. Ensuite, la tendance vaut `stable`, `rising` (la pression monte : beau temps à venir, d'après le commentaire de l'exemple) ou `falling` (la pression baisse : pluie ou vent à venir).

Avec les réglages d'origine, la tendance reste `stable` sur une carte immobile : l'exemple ne compare que des mesures prises à moins de deux minutes d'écart, trop peu pour une évolution météo (voir plus bas). Pour la voir changer, emporter la carte au moins deux étages plus haut et l'y laisser : quelques dizaines de secondes plus tard, la ligne se termine par `falling`, puis revient à `stable` quand les valeurs gardées ont surtout été mesurées à la nouvelle hauteur. En montant, la pression baisse : c'est bien `falling` qui s'affiche. En redescendant, la console écrit de même `rising`.

```cpp file=.external/arduino-steami/examples/WSEN-PADS/pressure_trend/pressure_trend.ino

```

**Comment ça marche** : le capteur mesure en continu, dix fois par seconde. Toutes les 10 secondes (`READ_PERIOD_MS`), le programme lit la pression avec `pressureHpa()` et la range dans `pressureHistory`, un tableau qui garde les 10 dernières valeurs (`MAX_VALUES`), de la plus ancienne à la plus récente. Quand le tableau est plein, le programme décale toutes les valeurs d'une case : la plus ancienne disparaît et la nouvelle prend la dernière case.

`trend()` coupe ensuite l'historique en deux moitiés, les valeurs les plus anciennes et les plus récentes (avec un nombre impair de valeurs, la moitié récente en a une de plus), et compare leurs moyennes. Si l'écart est inférieur à 0,5 hPa (`THRESHOLD`), la tendance est `stable` ; sinon, elle est `rising` si la moyenne récente est la plus haute, `falling` si elle est la plus basse. Comparer des moyennes plutôt que deux mesures isolées atténue les petites variations d'une mesure à l'autre. Un écart de 0,5 hPa correspond à environ 4 m d'altitude : un seul étage, environ 0,34 hPa (voir [floor_detector](#floor_detector)), ne suffit pas à changer la tendance.

Les dix valeurs couvrent une minute et demie, et les milieux des deux moitiés sont à 50 secondes l'un de l'autre. Une évolution météo se mesure en hPa par heure, rarement plus de quelques-uns : sur 50 secondes, elle reste loin de 0,5 hPa. Pour suivre la météo, allonger `READ_PERIOD_MS`, par exemple à 1 200 000 ms (20 minutes), pour que les dix valeurs couvrent trois heures, puis recompiler l'exemple, par exemple dans un [Codespace](../../outils/codespace.md).

<EssayerExemple id="WSEN-PADS/pressure_trend" />

## altitude {#altitude}

**Ce qu'on observe** : la console écrit une ligne par seconde environ, avec la pression et l'altitude estimée, par exemple `P=1000.00 hPa  alt=110.9 m`. Cette altitude peut être fausse de plusieurs dizaines de mètres selon la météo du jour, mais elle suit bien les changements de hauteur : en montant d'un étage, elle augmente d'environ 3 m.

```cpp file=.external/arduino-steami/examples/WSEN-PADS/altitude/altitude.ino

```

**Comment ça marche** : le capteur ne connaît pas l'altitude, il ne donne qu'une pression. C'est le programme qui la convertit, avec le modèle de l'**atmosphère standard internationale** : une atmosphère de référence à 1013,25 hPa et 15 °C au niveau de la mer, dont la température baisse de 6,5 °C par kilomètre. Dans ce modèle, l'altitude _h_ correspondant à une pression _P_ est :

```text
h = (T0 / L) × (1 − (P / P0)^(R × L / g))
```

avec `P0` = 1013,25 hPa (`seaLevelPressure`), `T0` = 288,15 K, soit 15 °C (`seaLevelTemp`), `L` = 0,0065 K/m (`lapseRate`), `g` = 9,80665 m/s² (`gravity`) et `R` = 287,058 J/(kg·K), la constante de l'air sec (`dryAirGasConst`). Le programme calcule l'exposant une fois pour toutes, `exponent` ≈ 0,1903, et `T0 / L` vaut environ 44 331 m : c'est la formule `44330 × (1 − (P / 1013,25)^0,1903)` qu'utilise aussi `altitude()` de la classe `SteamiPressure`. Par exemple, 1000 hPa donnent environ 111 m. Près du niveau de la mer, un écart de 1 hPa correspond à environ 8 m d'altitude.

La température mesurée n'entre pas dans le calcul : le modèle suppose toujours 15 °C au niveau de la mer.

La pression de référence `P0` est la vraie limite de cet exemple. La pression au niveau de la mer n'est pas toujours de 1013,25 hPa : elle change avec la météo, et chaque hPa d'écart décale l'altitude affichée de 8 m environ. Le commentaire en tête de l'exemple estime ce décalage à environ 80 m : l'altitude affichée est trop basse par temps anticyclonique (haute pression), trop haute par temps dépressionnaire. Pour une altitude juste un jour donné, il faut remplacer `seaLevelPressure` par la pression du jour ramenée au niveau de la mer (le **QNH**), donnée par une station météo proche, puis recompiler l'exemple, par exemple dans un [Codespace](../../outils/codespace.md). Les écarts d'altitude, eux, restent justes sans réglage, tant que la météo ne change pas entre les deux mesures.

<EssayerExemple id="WSEN-PADS/altitude" />

## altitude_calibration {#altitude_calibration}

**Ce qu'on observe** : au démarrage, la console écrit un bilan de la calibration, par exemple :

```text
Calibration:
  Measured pressure: 1008.4 hPa
  Known altitude:    12.0 m
  Sea-level pressure: 1009.8 hPa
--------------------------------------------------
```

Ensuite, elle écrit chaque seconde l'altitude et la pression, par exemple `Altitude:   12.0 m | Pressure: 1008.4 hPa`. Au départ, l'altitude affichée est proche de l'altitude connue, 12 m dans l'exemple ; elle suit ensuite les changements de hauteur de la carte, d'environ 3 m par étage.

```cpp file=.external/arduino-steami/examples/WSEN-PADS/altitude_calibration/altitude_calibration.ino

```

**Comment ça marche** : l'exemple utilise le modèle d'atmosphère standard de [altitude](#altitude), mais commence par le prendre à l'envers. Dans altitude, la pression au niveau de la mer est fixée à 1013,25 hPa, et la météo du jour décale l'altitude affichée. Ici, c'est l'altitude du lieu de départ qui est donnée, `KNOWN_ALTITUDE`, et le programme en déduit la pression au niveau de la mer à partir d'une mesure de pression _P_ faite au démarrage :

```text
P0 = P / (1 − h / 44330)^5,255
```

avec _h_ = `KNOWN_ALTITUDE`. Avec 1008,4 hPa mesurés à 12 m, `P0` vaut environ 1009,8 hPa : c'est la pression du jour ramenée au niveau de la mer, l'équivalent du QNH dont parle [altitude](#altitude). Ensuite, chaque seconde, le programme mesure la pression et calcule l'altitude avec la formule habituelle, `44330 × (1 − (P / P0)^(1 / 5,255))`, où 1 / 5,255 vaut environ 0,1903, mais avec ce `P0` calibré au lieu de 1013,25 hPa.

Le programme n'appelle pas `setContinuous()` : le capteur reste en veille, et chaque appel de `pressureHpa()` lui demande une mesure unique. Si la première mesure échoue, la console écrit `WSEN-PADS read failed.` et le programme s'arrête ; si c'est une mesure suivante, il écrit le même message et réessaie une seconde plus tard. Les nombres sont mis en forme par `dtostrf()` sur 6 caractères, d'où les espaces devant une altitude courte.

`KNOWN_ALTITUDE` vaut 12 m dans l'exemple : le remplacer par l'altitude du lieu où la carte démarre, donnée par une carte topographique ou un GPS, puis recompiler l'exemple, par exemple dans un [Codespace](../../outils/codespace.md). Un programme téléversé depuis cette page garde 12 m : l'altitude affichée vaut alors 12 m au démarrage, quel que soit le lieu, et seuls ses écarts ont un sens.

La calibration repose sur une seule mesure, faite au démarrage, et suppose que la carte se trouve à ce moment-là à l'altitude `KNOWN_ALTITUDE`. Redémarrer la carte ailleurs, par le bouton Reset ou un rebranchement, refait la calibration avec la même altitude, donc une calibration fausse. Comme pour [floor_detector](#floor_detector), la référence ne change plus ensuite : si la météo fait varier la pression, l'altitude dérive d'environ 8 m par hPa. Pour recaler l'altitude, revenir au lieu d'altitude connue et appuyer sur Reset.

<EssayerExemple id="WSEN-PADS/altitude_calibration" />

## floor_detector {#floor_detector}

**Ce qu'on observe** : au démarrage, la console écrit `Calibrating reference altitude (floor 0)...`. Pendant une dizaine de secondes, garder la carte immobile, à hauteur constante : la console écrit ensuite l'altitude de référence, par exemple `Reference altitude: 112.3 m`. Cet endroit devient l'étage 0. En emportant la carte un étage plus haut, par l'escalier ou l'ascenseur, la console écrit par exemple `Floor: 1  (Δ=1.8 m)` ; en redescendant, `Floor: 0  (Δ=1.0 m)`. La ligne apparaît dès que l'écart franchit le seuil (voir plus bas), souvent avant d'arriver à l'étage : le Δ affiché est l'écart d'altitude à ce moment-là, pas la hauteur de l'étage. Le programme n'écrit rien tant que l'étage ne change pas.

```cpp file=.external/arduino-steami/examples/WSEN-PADS/floor_detector/floor_detector.ino

```

**Comment ça marche** : l'exemple réutilise la formule de [altitude](#altitude), mais ne s'intéresse qu'à des **écarts d'altitude**. Il commence par une **calibration** : `averageAltitude()` fait la moyenne de 10 mesures (`CALIBRATION_SAMPLES`), qui arrivent une par seconde. Faire la moyenne de plusieurs mesures atténue leurs petites variations d'une seconde à l'autre. Comme l'exemple soustrait cette altitude de référence à chaque mesure, l'erreur due à la pression de référence `P0`, la même pour toutes les mesures, disparaît presque entièrement : pas besoin du QNH ici.

L'écart à la référence, `deltaFromBase`, est ensuite divisé par la hauteur d'un étage, `floorHeight` (2,8 m), et arrondi à l'étage le plus proche. Un étage de 2,8 m ne représente qu'environ 0,34 hPa de différence de pression.

Sans précaution, une carte posée pile à mi-hauteur entre deux étages (1,4 m) changerait d'étage à chaque petite variation de la mesure. L'exemple ajoute donc une **hystérésis** de 0,3 m (`hysteresis`) : avant d'arrondir, il rapproche l'écart de l'étage actuel. Pour passer de l'étage 0 à l'étage 1, l'écart doit atteindre 1,7 m ; pour revenir à l'étage 0, il doit redescendre sous 1,1 m. Entre les deux, l'étage ne change pas. Il en va de même à chaque limite entre deux étages, et aussi en dessous de l'étage 0 : la console peut afficher `Floor: -1`.

La référence est mesurée une seule fois, au démarrage. Si la pression extérieure change avec la météo, l'écart dérive : une baisse d'environ 0,2 hPa (1,7 m d'écart) suffit à faire « monter » la carte d'un étage sans qu'elle bouge. Le comptage reste donc fiable sur un trajet court, pas sur une journée ; pour repartir de l'étage actuel, appuyer sur le bouton Reset de la carte, qui relance la calibration. La hauteur d'étage est à adapter au bâtiment : le commentaire de l'exemple donne 2,7 à 3 m pour un logement, 3,5 à 4 m pour des bureaux.

<EssayerExemple id="WSEN-PADS/floor_detector" />

## weather_station {#weather_station}

Cet exemple combine le capteur et le fichier du lecteur USB **STEAMI**, présenté sur la page [Exemples DAPLINK_FLASH](./daplink-flash.md) : il enregistre la température et la pression toutes les 5 secondes dans un fichier CSV. Il faut une V1a ou une V1b pour le WSEN-PADS. L’enregistrement demande aussi un DAPLink relié au bus I²C interne, dont la compatibilité avec cet exemple reste à vérifier sur ces deux révisions (voir [Exemples DAPLINK_FLASH](./daplink-flash.md)).

**Ce qu'on observe** : sur une V1b, la console écrit `Flash effacée.`, puis, toutes les 5 secondes environ, la pression et la température, par exemple `P : 1008.42 hPa  T : 24.31 °C`. Chaque mesure est aussi ajoutée au fichier **WSTATION.CSV** du lecteur **STEAMI**, sous la forme `24.3;1008.4`. Sur une V1c, l'exemple s'arrête sur `WSEN-PADS non détecté : vérifier le câblage.` avant de toucher au fichier : rien n'est effacé ni écrit.

Si le DAPLink ne répond pas, la console écrit `Pont DAPLink introuvable.` ; si le nommage ou l'effacement du fichier échoue, `Nommage du fichier impossible.` ou `Effacement du fichier impossible.`. Dans ces trois cas, le programme s'arrête. Si une écriture échoue ensuite, la console écrit `Écriture impossible (flash pleine ?).` et le programme continue.

:::warning Cet exemple efface le fichier du lecteur USB

Avec `ERASE_ON_START` à `true`, son réglage d'origine, l'exemple **efface tout le fichier** du lecteur **STEAMI** à chaque démarrage (téléversement, bouton Reset, rebranchement), quel que soit son nom : un relevé enregistré par un autre programme, comme [data_logger](./daplink-flash.md#data_logger), est perdu. Copier d'abord le fichier sur l'ordinateur s'il compte.

:::

```cpp file=.external/arduino-steami-sample/examples/wsen-pads/weather-station/weather-station.ino

```

**Comment ça marche** : `setup()` prépare le capteur, puis le fichier, en cinq temps.

1. **Le capteur.** `sensor.begin()` vérifie le WSEN-PADS ; sur une V1c, l'exemple s'arrête là. Après `flash.begin()`, qui vérifie que le DAPLink répond sur le bus I²C interne, `setContinuous(ODR_10_HZ)` met le capteur en mesure continue.
2. **Le nom.** `setFilename("WSTATION", "CSV")` nomme le fichier **WSTATION.CSV**, sans effacer son contenu. Contrairement à data_logger, qui garde le nom existant, l'exemple renomme le fichier à chaque démarrage.
3. **L'effacement.** Si `ERASE_ON_START` vaut `true`, `clearFlash()` efface le fichier et garde son nom, puis l'exemple écrit `Flash effacée.`. Le DAPLink efface la mémoire par blocs de 64 Ko et ne fait rien d'autre pendant ce temps : environ 0,4 s pour un petit fichier, une vingtaine de secondes pour une mémoire pleine, d'après la documentation du driver. Le driver relit ensuite le début du fichier pour vérifier qu'il est vide.
4. **L'en-tête.** L'exemple lit un seul octet du fichier : comme le fichier s'arrête au premier octet `0xFF`, 0 octet lu signifie qu'il est vide. Dans ce cas, il écrit la ligne d'en-tête `temperature;pression`, les noms des deux colonnes.
5. **La première mesure.** Le programme attend que `dataReady()` la signale.

Ensuite, `loop()` lit la pression avec `pressureHpa()` et la température avec `temperature()`, les écrit sur la console avec deux décimales, puis fabrique la ligne du fichier : `dtostrf()` met chaque valeur en forme avec une décimale, parce qu'avec la bibliothèque C par défaut (Newlib Nano) `snprintf()` n'écrit pas les nombres à virgule, et `snprintf()` les assemble, séparées par un point-virgule. `writeLine()` ajoute la ligne à la fin du fichier, et l'exemple compare le nombre d'octets écrits à la longueur de la ligne plus un (le retour à la ligne). Puis `delay(5000)` attend 5 secondes (`LOG_PERIOD_MS`) ; comme chaque écriture attend le DAPLink, deux lignes sont séparées d'un peu plus de 5 secondes.

**Garder les mesures** : le lecteur **STEAMI** montre le fichier tel qu'il était au démarrage du DAPLink. Pour voir les nouvelles lignes, il faut débrancher le câble USB, et aussi la batterie si elle est branchée, puis rebrancher ; le bouton Reset ne suffit pas (voir [data_logger](./daplink-flash.md#data_logger)). Mais ce rebranchement redémarre aussi l'exemple, qui efface aussitôt le fichier : avec `ERASE_ON_START` à `true`, ce que l'ordinateur trouve ensuite dans le fichier n'est pas garanti. Pour un relevé à récupérer, passer `ERASE_ON_START` à `false` avant de téléverser l'exemple, en le recompilant, par exemple dans un [Codespace](../../outils/codespace.md) : chaque démarrage ajoute alors ses lignes à la suite des précédentes, et l'en-tête n'est écrit que si le fichier est vide. S'il contenait déjà le relevé d'un autre programme, les mesures s'ajoutent après ce relevé.

Le fichier s'ouvre avec un éditeur de texte ou un tableur. Il contient une mesure par ligne, la température en °C puis la pression en hPa, séparées par un point-virgule :

```text
temperature;pression
24.3;1008.4
24.3;1008.5
24.4;1008.4
```

Les valeurs de cet extrait sont données pour l'exemple. Le fichier n'a pas de colonne de temps : les lignes sont espacées d'un peu plus de 5 secondes, et avec `ERASE_ON_START` à `false`, rien ne marque le début d'une nouvelle série. Les nombres utilisent le point comme séparateur décimal : selon les réglages régionaux, le tableur peut demander de le préciser. À une douzaine d'octets toutes les 5 secondes, il faudrait plus d'un mois de fonctionnement continu pour remplir la mémoire.

**Avec un ancien firmware DAPLink** : le driver vérifie l'effacement en relisant le début du fichier, une lecture que les anciens firmwares refusent (voir [data_logger](./daplink-flash.md#data_logger)). D'après le code du driver, `clearFlash()` renvoie alors `false` : l'exemple écrit `Effacement du fichier impossible.` et s'arrête, même si l'effacement a eu lieu. Avec `ERASE_ON_START` à `false`, la lecture de l'octet d'en-tête renvoie aussi 0 : l'en-tête est alors réécrit à chaque démarrage. La page [Interface USB (DAPLink)](/docs/software/preparer/mettre-a-jour-daplink#mise-à-jour-du-firmware) explique comment mettre le firmware à jour.

<EssayerExemple
  id="wsen-pads/weather-station"
  source="sample"
  confirmation="Renomme le fichier du disque USB de la carte WSTATION.CSV, efface tout son contenu à chaque démarrage du programme, quel que soit son nom, puis y ajoute une ligne toutes les 5 secondes dans la mémoire flash externe. Un relevé déjà enregistré, même par un autre programme, est perdu. Sur une V1c, sans capteur WSEN-PADS, le programme s'arrête avant de toucher au fichier."
/>
