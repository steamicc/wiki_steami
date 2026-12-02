---
title: Exemples LIS2MDL
sidebar_label: LIS2MDL (magnétomètre)
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore Minmax dtostrf -->

# Exemples LIS2MDL : magnétomètre et boussole

Le LIS2MDL est un **magnétomètre** : il mesure le champ magnétique qui le traverse, sur trois axes perpendiculaires x, y et z, et le driver donne chaque composante en microteslas (µT). Loin des aimants et du métal, ce champ est celui de la Terre, qui vaut de 25 à 65 µT selon le lieu. Il est dirigé vers le nord magnétique et, en France, il plonge vers le sol : sa composante verticale y est même plus forte que sa composante horizontale. Une boussole électronique se sert de la composante horizontale pour trouver le nord.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

Le LIS2MDL est monté sur les trois releases de la carte, **V1a, V1b et V1c** (voir [Révisions de la carte](/docs/hardware/revisions)) : les onze exemples de cette page mesurent sur toutes les cartes. TiltCompensatedHeading lit aussi l'accéléromètre ISM330DL, monté lui aussi sur les trois releases (voir [Exemples ISM330DL](./ism330dl)). FieldLogger enregistre en plus ses mesures dans le fichier du disque USB, par l'intermédiaire du DAPLink : l'exemple [data_logger](./daplink-flash#data_logger), qui écrit dans ce même fichier, a été essayé sur une V1c, mais le raccordement du DAPLink au bus I²C n'est pas établi sur la V1a (voir [Exemples DAPLINK_FLASH](./daplink-flash)). Seul DigitalCompass se sert aussi de l'écran, et seulement de celui des V1a et V1b. Les dix autres exemples n'y touchent pas : l'écran garde l'image du programme précédent, ce qui n'est pas une panne. Les caractéristiques du capteur, sa fiche technique et son schéma sont sur la page [Magnétomètre — LIS2MDL](/docs/hardware/main-components/sensors/lis2mdl).

Le capteur mesure tout le champ qui le traverse, pas seulement celui de la Terre : celui des pièces aimantées de la carte elle-même, des aimants, des objets en fer ou en acier et des câbles proches s'y ajoute. Sans calibration, une V1c posée à plat sur une table a ainsi lu environ 182 µT au total. C'est pourquoi les quatre exemples qui calculent un cap, DigitalCompass, MagneticCalibration, MagnetCompass et TiltCompensatedHeading, commencent par une **calibration**, qui mesure ce champ propre à la carte pour le retirer. Les autres exemples affichent ou enregistrent le champ sans calibration.

Ces exemples sont ceux de la bibliothèque STeaMi, dans **Fichier → Exemples → STeaMi → LIS2MDL** de l'Arduino IDE. Ils écrivent leurs messages en anglais. La page [Capteurs](../capteurs/boussole) donne la façon la plus simple de lire le cap et le champ, avec les classes `SteamiCompass` et `SteamiMagnetometer`, qui appliquent d'elles-mêmes une calibration enregistrée sur la carte ; ici, les exemples créent leur propre driver, `SteamiLIS2MDL magnetometer(Steami.wire())`, qui ne la reçoit pas.

## Le driver en bref

Les exemples créent tous le driver de la même façon et vérifient qu'il répond :

- `SteamiLIS2MDL magnetometer(Steami.wire());` crée le driver sur le [bus I²C interne](../installation#le-bus-ic-interne) de la carte, où le capteur répond à l'adresse `0x1E`.
- `begin()` lit l'identifiant du capteur (`0x40`) et renvoie `false` s'il ne le trouve pas : les exemples écrivent alors `LIS2MDL not detected. Check the internal I2C bus.` et s'arrêtent. Sinon, il redémarre le capteur et le règle en **mode continu** à 10 mesures par seconde, avec la compensation en température du capteur activée. Après `begin()`, le capteur mesure déjà, tout seul.
- `setContinuous(hz)` choisit le nombre de mesures par seconde (10, 20, 50 ou 100 ; toute autre valeur donne 10) et laisse le capteur en mode continu.

Pour lire les mesures :

- `dataReady()` demande au capteur si une nouvelle mesure est arrivée.
- `magneticFieldUt()` lit les trois composantes x, y et z et les convertit en µT : chaque unité brute du capteur vaut 0,15 µT. Ces valeurs ne sont pas calibrées : elles contiennent le champ propre de la carte.
- `magnitudeUt()` fait sa propre lecture et renvoie l'intensité du champ, la longueur du vecteur : √(x² + y² + z²), en µT, sans calibration non plus.
- `temperature()` lit le thermomètre interne du capteur, qui lui sert à compenser ses mesures. Le driver compte 8 unités brutes par degré et fait correspondre la valeur brute 0 à 25 °C, un choix tiré de l'observation : la fiche technique ne garantit pas ce point de départ, et la température lue est indicative.

Si le capteur ne répond pas, `magneticFieldUt()`, `magnitudeUt()` et `temperature()` renvoient `NAN`, que la console écrit `nan`.

En mode continu, ces lectures n'attendent pas de nouvelle mesure : elles renvoient la dernière que le capteur a rangée dans ses registres. Un programme qui lit plus vite que le capteur ne mesure obtient donc plusieurs fois la même valeur. C'est pourquoi MetalDetector, DigitalCompass et MagneticCalibration, qui lisent toutes les 20 ms, règlent le capteur à 50 mesures par seconde. MagnetCompass et TiltCompensatedHeading calibrent eux aussi avec une lecture toutes les 20 ms, mais gardent les 10 mesures par seconde de `begin()` : chaque mesure y est lue plusieurs fois, ce qui ne change ni le minimum ni le maximum relevés, seulement le nombre de mesures différentes.

Pour mesurer seulement de temps en temps :

- `powerOff()` met le capteur au repos (mode _idle_) : il ne mesure plus, et consomme moins.
- `readOneShot()` lui fait faire une seule mesure (mode _single_), attend qu'elle soit prête, un peu plus de 100 ms au plus, et renvoie les trois composantes en unités brutes, sans conversion en µT. Si la mesure n'arrive pas à temps, elle renvoie 0, 0 et 0. Après une mesure unique, le capteur revient de lui-même au repos.
- `magneticFieldUt()`, `magnitudeUt()` et `temperature()` font de même quand elles trouvent le capteur au repos : elles lui font d'abord faire une mesure unique, puis la lisent.

Pour la boussole :

- `calibrateMinmax2d(mesures, pauseMs)` et `calibrateMinmax3d(mesures, pauseMs)` calibrent le capteur pendant que la carte tourne, en relevant le minimum et le maximum de chaque axe. Ils rangent le résultat dans des variables du driver, `xOff`, `yOff`, `zOff` (le décalage de chaque axe, en unités brutes) et `xScale`, `yScale`, `zScale` (l'échelle de chaque axe) ; la version 2D ne touche pas à celles de z. La calibration reste en mémoire vive : elle se perd au redémarrage de la carte. Sans paramètres, `calibrateMinmax2d()` lit 300 mesures et `calibrateMinmax3d()` 600, une toutes les 20 ms. Les deux renvoient `true` quand la calibration a été remplacée, et `false` quand une lecture a échoué : la calibration précédente est alors gardée. [DigitalCompass](#digitalcompass) et [MagneticCalibration](#magneticcalibration) détaillent ce que chacune corrige.
- `headingFlatOnly()` lit le champ, lui applique la calibration et renvoie le **cap** de la carte posée à plat, en degrés : 0 quand le haut de l'écran (le bord de la carte qui porte, au dos, le connecteur USB) pointe vers le nord magnétique, puis 90 à l'est, 180 au sud et 270 à l'ouest, jamais 360. Cette convention a été mesurée sur une V1c ; elle n'a pas été vérifiée sur une V1a ou une V1b.
- `directionLabel(cap)` renvoie la direction la plus proche parmi huit, `N`, `NE`, `E`, `SE`, `S`, `SW`, `W` et `NW` (W pour _west_, l'ouest). Chacune couvre 45° centrés sur elle : `N` va de 337,5° à 22,5°.
- `setHeadingFilter(alpha)` lisse le cap renvoyé par `headingFlatOnly()` : voir [DigitalCompass](#digitalcompass).
- `headingWithTiltCompensation(Vec3f{ax, ay, az})` donne le même cap, corrigé de l'inclinaison de la carte, à partir de l'accélération mesurée par l'ISM330DL, en g : voir [TiltCompensatedHeading](#tiltcompensatedheading).

Le capteur peut signaler chaque nouvelle mesure sur une ligne d'interruption reliée au microcontrôleur (`INT_MAG`, broche PD1). Par défaut, le driver ne l'active pas, et les exemples ne s'en servent pas : `dataReady()` lit l'état du capteur dans un de ses registres, par le bus I²C.

## BasicReader {#basicreader}

**Ce qu'on observe** : la console écrit `LIS2MDL Basic Reader`, une ligne de titres, puis environ dix lignes par seconde, chacune avec cinq nombres séparés par des virgules : le champ sur x, y et z en µT, la température du capteur en °C et l'intensité du champ en µT, par exemple `-103.20,20.25,-148.65,20.87,182.09`, relevé sur une V1c posée à plat. Carte immobile, les valeurs varient d'environ 1 µT d'une ligne à l'autre. Quand on tourne la carte, les trois composantes changent ; quand on approche un aimant, elles bondissent.

```cpp file=.external/arduino-steami/examples/LIS2MDL/BasicReader/BasicReader.ino

```

**Comment ça marche** : `setContinuous(10)` reprend le réglage de `begin()`, 10 mesures par seconde, et le rend visible dans le programme. Dans `loop()`, le programme attend par pas de 10 ms que `dataReady()` annonce une nouvelle mesure, puis lit le champ, la température et l'intensité, et écrit une ligne. Le format, des nombres séparés par des virgules avec une ligne de titres, se colle tel quel dans un tableur.

Ces valeurs ne sont pas calibrées : l'intensité affichée contient le champ propre de la carte, et peut dépasser de loin les 25 à 65 µT du champ terrestre. Ce champ propre tourne avec la carte, alors que le champ terrestre garde sa direction : selon l'orientation, les deux s'ajoutent plus ou moins, et l'intensité change elle aussi quand on tourne la carte. Aucune fonction de ce driver ne renvoie une intensité calibrée en µT. Une fois le champ propre retiré, par exemple avec `strength()` de `SteamiMagnetometer` (voir [Capteurs](../capteurs/boussole)), l'intensité resterait à peu près constante, autour de 25 à 65 µT.

`magnitudeUt()` ne reprend pas les trois composantes déjà lues : elle fait sa propre lecture du capteur. Au rythme de 10 mesures par seconde, cette lecture tombe presque toujours sur la même mesure.

<EssayerExemple id="LIS2MDL/BasicReader" />

## MagnetFieldForce {#magnetfieldforce}

**Ce qu'on observe** : sans message de départ, la console écrit environ dix lignes par seconde, chacune avec l'intensité du champ en µT et deux décimales, sous la forme `Magnetic field: … uT`. Quand on approche un aimant tout près de la carte, l'intensité change nettement ; quand on l'éloigne, elle revient à sa valeur de départ.

**Matériel** : un aimant.

```cpp file=.external/arduino-steami/examples/LIS2MDL/MagnetFieldForce/MagnetFieldForce.ino

```

**Comment ça marche** : c'est la version la plus courte de [BasicReader](#basicreader). Le programme garde le réglage de `begin()`, 10 mesures par seconde, et lit toutes les 100 ms l'intensité du champ avec `magnitudeUt()`. Il n'attend pas `dataReady()` : la lecture renvoie la dernière mesure du capteur.

Le commentaire de l'exemple annonce 25 à 65 µT pour le champ terrestre seul. La valeur affichée n'est pourtant pas calibrée : elle contient aussi le champ propre de la carte, et peut dépasser de loin ces valeurs, comme les 182 µT relevés sur une V1c avec [BasicReader](#basicreader). Pour la même raison, elle change quand on tourne la carte. Le champ d'un aimant s'ajoute à celui que le capteur mesure déjà, en tenant compte des directions : selon le sens de l'aimant, l'intensité peut d'abord baisser avant de monter quand il arrive tout près.

<EssayerExemple id="LIS2MDL/MagnetFieldForce" />

## FieldMap {#fieldmap}

**Ce qu'on observe** : la console écrit `Field map example` et `Move the board around and watch how the field changes.`, puis une ligne de titres soulignée de tirets, et deux lignes par seconde. Chaque ligne donne, en µT, le champ sur x, y et z, son intensité (colonne `|B|(uT)`), puis pour chaque axe l'intervalle `[min, max]` des valeurs vues depuis le démarrage (colonnes `X range`, `Y range` et `Z range`). Carte immobile, les intervalles restent étroits. En tournant la carte lentement dans tous les sens, ils s'élargissent, puis cessent de grandir quand chaque axe a vu son minimum et son maximum.

```cpp file=.external/arduino-steami/examples/LIS2MDL/FieldMap/FieldMap.ino

```

**Comment ça marche** : toutes les 500 ms, le programme lit le champ avec `magneticFieldUt()` et calcule lui-même l'intensité, √(x² + y² + z²), à partir de ces trois valeurs : contrairement à `magnitudeUt()` dans [BasicReader](#basicreader), il ne refait pas de lecture. `updateMinmax()` met à jour le minimum et le maximum de chaque axe. Si la lecture échoue, le programme écrit `Read error.` et passe la ligne.

Les nombres sont alignés en colonnes par `dtostrf()`, qui écrit un nombre décimal sur une largeur fixe. Le commentaire de l'exemple en donne la raison : avec la bibliothèque C utilisée par défaut (Newlib Nano), `snprintf()` n'écrit pas les nombres décimaux.

Ces minimums et maximums sont ceux que relève `calibrateMinmax3d()` (voir [MagneticCalibration](#magneticcalibration)), ici en µT. Une fois la carte tournée dans tous les sens, le milieu de chaque intervalle est le décalage dû au champ propre de la carte sur cet axe, et la moitié de sa largeur est à peu près l'intensité du champ terrestre. Les valeurs n'étant pas calibrées, les intervalles ne sont donc pas centrés sur 0. Pour repartir d'intervalles vides, appuyer sur le bouton Reset de la carte.

<EssayerExemple id="LIS2MDL/FieldMap" />

## FieldLogger {#fieldlogger}

**Ce qu'on observe** : la console écrit la ligne de titres `timestamp_s,x_ut,y_ut,z_ut,magnitude_ut,temperature_c`, puis une ligne par seconde environ avec six nombres séparés par des virgules : les secondes depuis le démarrage de l'enregistrement, le champ sur x, y et z en µT, son intensité en µT et la température du capteur en °C. Chaque ligne est aussi ajoutée au fichier **LIS2MDL.CSV** du lecteur **STEAMI**. Après 60 secondes, la console écrit `Logging complete.` et `The CSV file is available from the DAPLink USB mass storage.`, puis plus rien.

```cpp file=.external/arduino-steami/examples/LIS2MDL/FieldLogger/FieldLogger.ino

```

**Comment ça marche** : le programme crée trois drivers sur le [bus I²C interne](../installation#le-bus-ic-interne) : celui du LIS2MDL, le pont vers le DAPLink, `SteamiDaplinkBridge`, et le driver du fichier, `SteamiDaplinkFlash`, qui passe par ce pont (voir [Exemples DAPLINK_FLASH](./daplink-flash)). Si le DAPLink ne répond pas, il écrit `DAPLink bridge not found.` et s'arrête.

Dans `setup()`, `setFilename("LIS2MDL", "CSV")` nomme le fichier **LIS2MDL.CSV**, à chaque démarrage. Le disque USB n'a qu'un fichier : contrairement à [data_logger](./daplink-flash#data_logger), qui garde un nom déjà donné, cet exemple renomme le fichier, sans effacer les lignes qu'il contient. Si le nommage échoue, le programme écrit `Could not name the file.` et s'arrête. Il ajoute ensuite la ligne de titres au fichier, elle aussi à chaque démarrage : dans le fichier, chaque série commence par elle.

Dans `loop()`, le programme lit le champ, l'intensité (par une seconde lecture, avec `magnitudeUt()`) et la température, les écrit avec `dtostrf()` (voir [FieldMap](#fieldmap)), puis assemble la ligne avec `snprintf()`. `logLine()` l'écrit sur la console et l'ajoute à la fin du fichier avec `writeLine()`. Si le nombre d'octets écrits ne vaut pas la longueur de la ligne plus un (le retour à la ligne), il écrit `Write failed (flash full?).`. Le programme attend ensuite une seconde. Comme chaque écriture attend que le DAPLink ait fini, l'intervalle entre deux lignes est un peu plus long qu'une seconde, et la première colonne, le nombre entier de secondes écoulées, peut sauter une valeur de temps en temps. Quand ce nombre atteint 60, le programme arrête l'enregistrement : `loop()` ne fait plus rien jusqu'au prochain démarrage.

Les valeurs ne sont pas calibrées, comme dans [BasicReader](#basicreader).

Le fichier se lit comme celui de [data_logger](./daplink-flash#data_logger) : le lecteur **STEAMI** le montre tel qu'il était au démarrage du DAPLink. Pour voir les nouvelles lignes, débrancher le câble USB, et aussi la batterie si elle est branchée, puis rebrancher ; le bouton Reset ne suffit pas. Le rebranchement redémarre aussi l'exemple, qui ajoute une nouvelle série. Le fichier s'ouvre ensuite avec un tableur, où chaque série commence par sa ligne de titres et repart de 0 seconde.

La constante `ERASE_FLASH_ON_START` vaut `false`. En la passant à `true`, le programme efface tout le fichier avec `clearFlash()` à chaque démarrage, avant de le nommer, et écrit `Flash erased.` : l'effacement prend jusqu'à une vingtaine de secondes selon la taille du fichier, et les mesures précédentes sont perdues. La section [Fichier sur le disque USB](../stockage#fichier-sur-le-disque-usb) de la page Stockage donne les règles de ce fichier.

<EssayerExemple
  id="LIS2MDL/FieldLogger"
  confirmation="Renomme le fichier du disque USB de la carte en LIS2MDL.CSV, puis y ajoute une ligne de titres et une ligne par seconde pendant 60 secondes dans la mémoire flash externe, à chaque démarrage du programme. Les lignes déjà écrites restent."
/>

## LowPowerOneShot {#lowpoweroneshot}

**Ce qu'on observe** : la console écrit `Low-power one-shot example`, `The sensor stays in idle mode between readings.` et `One sample every 10 seconds.`. Dix secondes plus tard, puis toutes les dix secondes environ, elle écrit une ligne `One-shot read:` avec le champ sur x, y et z (`X=`, `Y=`, `Z=`) et son intensité (`|B|=`) en µT, puis la température du capteur (`Temp=`) en °C, chaque nombre avec deux décimales.

```cpp file=.external/arduino-steami/examples/LIS2MDL/LowPowerOneShot/LowPowerOneShot.ino

```

**Comment ça marche** : au début de chaque tour de `loop()`, `powerOff()` met le capteur au repos, puis le programme attend 10 secondes. `readOneShot()` fait alors faire une seule mesure au capteur et renvoie les trois composantes en unités brutes : le programme les convertit lui-même en µT, en les multipliant par 0,15, puis calcule l'intensité, √(x² + y² + z²). Après la mesure, le capteur est revenu au repos : `temperature()` lui fait faire sa propre mesure unique pour lire la température. Si la mesure n'arrive pas à temps, `readOneShot()` renvoie 0, 0 et 0, et la ligne affiche un champ nul.

Entre deux lectures, le capteur ne mesure pas : c'est l'intérêt de ce mode pour une carte alimentée par sa batterie. L'économie ne porte toutefois que sur le capteur : pendant `delay()`, le microcontrôleur reste éveillé, comme le reste de la carte. Les valeurs ne sont pas calibrées, comme dans [BasicReader](#basicreader).

<EssayerExemple id="LIS2MDL/LowPowerOneShot" />

## MetalDetector {#metaldetector}

**Ce qu'on observe** : la console écrit `Keep the board away from metal while baseline is calibrated...` ; pendant un peu plus de deux secondes, la carte doit rester immobile, loin de tout objet métallique. Elle écrit ensuite le champ de référence et le seuil, par exemple `Baseline: 181.95 uT, trigger delta: 36.39 uT`, puis une ligne par mesure, environ dix fois par seconde, avec l'intensité du champ, l'écart à la référence et `clear` ou `METAL NEARBY`, par exemple `Magnitude: 182.16 uT | delta: 0.21 uT | clear`. Sur une V1c posée à plat et immobile, l'écart n'a pas dépassé 1,2 µT sur les mesures relevées, loin du seuil. Quand on approche un aimant ou un objet en fer ou en acier (ciseaux, tournevis) tout près de la carte, l'écart grandit ; au-delà du seuil, la console écrit `METAL NEARBY` et le buzzer bipe, d'autant plus aigu que l'écart est grand.

**Matériel** : un aimant, ou un objet en fer ou en acier (ciseaux, tournevis).

```cpp file=.external/arduino-steami/examples/LIS2MDL/MetalDetector/MetalDetector.ino

```

**Comment ça marche** : ce détecteur ne cherche pas le métal lui-même : il guette une **variation de l'intensité du champ magnétique**. Un aimant ajoute son propre champ ; un objet en fer ou en acier concentre et dévie le champ terrestre autour de lui. L'aluminium, le cuivre, l'or ou l'acier inoxydable de certains couverts ne modifient pratiquement pas un champ qui ne varie pas : ce détecteur ne les voit pas.

Au démarrage, `averageMagnitude()` fait la moyenne de 100 intensités lues avec `magnitudeUt()`, une toutes les 20 ms, d'où le réglage à 50 mesures par seconde : c'est la référence, le champ sans objet. Le seuil vaut 20 % de cette référence, avec un minimum de 15 µT : `max(15.0f, baselineUt * 0.20f)`. Dans `loop()`, le programme compare chaque intensité à la référence ; si l'écart, en valeur absolue, dépasse le seuil, il joue un bip de 80 ms avec `tone(SPEAKER, …)` sur le buzzer (voir [Jouer un son](../premiers-programmes#jouer-un-son)). La fréquence du bip vaut 1000 Hz plus 15 Hz par µT d'écart, sans dépasser 3500 Hz. Comme `loop()` recommence toutes les 100 ms environ, les bips se suivent presque sans interruption tant que l'objet reste là.

Le champ n'est pas calibré : la référence contient le champ propre de la carte. Comme dans [BasicReader](#basicreader), l'intensité mesurée change avec l'orientation de la carte, puisque ce champ propre n'est pas retiré. Pencher ou retourner la carte, surtout, fait bouger par rapport à elle la forte composante verticale du champ terrestre, et peut suffire à déclencher l'alerte sans aucun objet. Pour que la détection ait un sens, garder la carte dans l'orientation qu'elle avait pendant la mesure de la référence et approcher l'objet d'elle. L'effet d'un objet en fer diminue très vite avec la distance : l'approcher tout près de la carte, en cherchant l'endroit où la réaction est la plus forte.

<EssayerExemple id="LIS2MDL/MetalDetector" />

## DoorSensor {#doorsensor}

**Ce qu'on observe** : la console écrit `Door sensor example`, demande de placer la carte porte fermée, avec l'aimant à sa place (`Place the board with the door closed and the magnet in its normal closed position.`), puis `Measuring closed-door baseline...`. Six secondes plus tard, elle écrit le champ de référence, `Closed baseline: … uT`, puis `Monitoring door state changes...`. Ensuite, elle n'écrit plus rien tant que l'état de la porte ne change pas. À l'ouverture, elle écrit une ligne `Door opened`, à la fermeture une ligne `Door closed`, chacune précédée du temps écoulé depuis la mesure de référence, par exemple `[t+12.4s]`, et suivie de l'intensité du champ (`|B|=`) et de sa baisse par rapport à la référence (`drop=`), en µT.

**Matériel** : un aimant, fixé sur la partie qui bouge (une porte, un tiroir, le couvercle d'une boîte), et la carte fixée sur la partie fixe, aussi près que possible de l'aimant quand la porte est fermée.

```cpp file=.external/arduino-steami/examples/LIS2MDL/DoorSensor/DoorSensor.ino

```

**Comment ça marche** : au démarrage, le programme fait la moyenne de 60 intensités lues avec `magnitudeUt()`, une toutes les 100 ms : c'est la référence, le champ porte fermée, aimant compris. Si une lecture échoue, il écrit `Read error: no baseline.` et s'arrête. Dans `loop()`, toutes les 200 ms, il calcule la **baisse** de l'intensité par rapport à cette référence. Tant que la porte est tenue pour fermée, le programme la déclare ouverte dès que la baisse atteint 10 µT (`OPEN_DROP_UT`) ; une fois ouverte, il la déclare fermée quand la baisse redescend à 6 µT ou moins (`CLOSE_RECOVER_UT`). Entre les deux seuils, l'état ne change pas : quand l'aimant s'arrête près d'une limite, la petite variation des mesures ne fait pas alterner les messages. Un seuil d'entrée différent du seuil de sortie s'appelle une **hystérésis**. Le programme n'écrit une ligne qu'à chaque changement d'état.

Le programme ne guette qu'une baisse : il suppose qu'en s'éloignant, l'aimant fait diminuer l'intensité mesurée. Le champ de l'aimant s'ajoute pourtant à celui que le capteur mesure déjà, en tenant compte des directions : selon le sens de l'aimant, il peut au contraire faire baisser l'intensité quand il est proche. L'ouverture fait alors monter l'intensité, et la console n'écrit rien. Dans ce cas, retourner l'aimant, porte fermée, puis appuyer sur le bouton Reset pour refaire la mesure de référence.

Le champ n'est pas calibré : comme pour [MetalDetector](#metaldetector), la référence n'a de sens que si la carte ne bouge pas. Fixée sur la partie fixe, elle garde son orientation.

<EssayerExemple id="LIS2MDL/DoorSensor" />

## DigitalCompass {#digitalcompass}

**Ce qu'on observe** : au démarrage, la console demande `Rotate the board flat in a full circle for calibration for 30 seconds...`. Il faut alors faire tourner la carte posée à plat, écran vers le haut, sur plusieurs tours complets, jusqu'au message `Calibration done.` (20 secondes de pauses, plus le temps des lectures, sans doute près de 25 secondes ; le message en annonce 30). Pendant la calibration, la console n'écrit rien d'autre. Après `Calibration done.`, elle rappelle `Rotate the board flat in a full circle for best results.`, écrit la ligne de titres `heading_deg,direction`, puis environ quatre lignes par seconde avec le cap en degrés et la direction, par exemple `92.4,E`. Sur une V1c, le premier message est bien la demande de calibration : `SSD1327 display not found, serial output only.` n'apparaît pas (voir plus bas).

Sur une V1a ou une V1b, l'écran OLED affiche aussi le démarrage et la calibration (`Calibrating`, `rotate flat`), puis `Compass`, le cap (par exemple `92.4 deg`) et la direction. Sur une V1c, l'écran n'est pas le même : lire le cap dans la console.

```cpp file=.external/arduino-steami/examples/LIS2MDL/DigitalCompass/DigitalCompass.ino

```

**Comment ça marche** : quand la carte tourne à plat, seules les composantes x et y du champ terrestre changent : le point (x, y) décrit un cercle. Le champ propre de la carte, lui, tourne avec elle : il s'ajoute toujours de la même façon à x et à y, et déplace tout le cercle loin de l'origine. C'est ce qu'on appelle l'effet **fer dur**. Sans correction, le cap calculé est faux.

`calibrateMinmax2d(1000, 20)` lit le champ 1000 fois, une fois toutes les 20 ms (d'où le réglage à 50 mesures par seconde), en notant le minimum et le maximum de x et de y. Le milieu de chaque intervalle donne le centre du cercle : ce sont les décalages `xOff` et `yOff`, que le driver retire ensuite de chaque mesure. Le driver calcule aussi une échelle, la moitié de l'étendue de chaque axe, mais il donne aux deux axes la moyenne des deux : x et y sont divisés par le même nombre, ce qui ne change pas l'angle. Cette calibration ne corrige donc que le décalage. Il faut des tours complets : sans eux, le minimum ou le maximum manque, et le centre est mal placé.

Ensuite, `headingFlatOnly()` retire le décalage, puis calcule l'angle entre le haut de l'écran et la composante horizontale du champ à partir de x et de y, avec la fonction `atan2()`. `directionLabel()` traduit ce cap en direction. Le cap n'est juste que carte à plat : une carte penchée mélange au calcul une part de la composante verticale du champ, qui est forte en France. Il est compté par rapport au nord magnétique, pas au nord géographique (voir [Capteurs](../capteurs/boussole)).

`setHeadingFilter(0.2f)` lisse le cap : chaque nouvel angle ne compte que pour 20 % dans le cap renvoyé, le reste vient des précédents. Le cap affiché tremble moins, mais il met quelques secondes à rattraper un changement d'orientation. Le driver ne fait pas la moyenne des angles eux-mêmes, mais des directions qu'ils représentent : une moyenne de 359° et de 1° donnerait 180°, le sud, alors que le filtre donne un cap proche de 0°, autour du nord.

L'écran OLED rond des V1a et V1b est un SSD1327, piloté par le driver `SteamiSSD1327`. La V1c a un écran couleur GC9A01, que cet exemple ne pilote pas. Le driver SSD1327 ne vérifie pas la présence de son écran : `begin()` renvoie toujours `true`, et le message `SSD1327 display not found, serial output only.` ne s'affiche jamais. Sur une V1c, le programme envoie donc quand même ses commandes, prévues pour un SSD1327 ; ce que montre alors l'écran couleur n'a pas été vérifié.

<EssayerExemple id="LIS2MDL/DigitalCompass" />

## MagneticCalibration {#magneticcalibration}

**Ce qu'on observe** : la console écrit `Hard-iron calibration`, demande de tourner la carte dans tous les sens, puis compte de 5 à 1 (`Starting in 5`…). Commencer à tourner la carte lentement dans toutes les directions pendant ce compte à rebours, et continuer pendant la mesure, `Calibrating for about 12 seconds...`, jusqu'à `Done.` : faces vers le haut et vers le bas, bords dressés, tours à plat. Le message de départ dit de tourner jusqu'à la fin du compte à rebours, mais c'est après lui que la mesure commence. La console écrit alors les six valeurs de calibration, puis, un peu plus de quatre secondes plus tard, les indicateurs de qualité (`Calibration quality:`). Ensuite, deux fois par seconde, elle écrit le cap, la direction et le champ, par exemple `heading=271.3 deg direction=W field_uT=(-12.6, 37.1, -158.9)`.

Pour recommencer la calibration, appuyer sur le bouton Reset de la carte.

```cpp file=.external/arduino-steami/examples/LIS2MDL/MagneticCalibration/MagneticCalibration.ino

```

**Comment ça marche** : quand la carte tourne dans tous les sens, le point (x, y, z) parcourt une sphère, dont le rayon est l'intensité du champ terrestre. Le champ propre de la carte, l'effet fer dur, déplace le centre de cette sphère. `calibrateMinmax3d(600, 20)` lit le champ 600 fois, une fois toutes les 20 ms, soit 12 secondes de pauses plus le temps des lectures sur le bus I²C, sans doute près de 14 secondes, et note le minimum et le maximum de chaque axe :

- le **décalage** d'un axe (`xOff`, `yOff`, `zOff`) est le milieu entre son minimum et son maximum : c'est le centre de la sphère, retiré ensuite de chaque mesure ;
- l'**échelle** d'un axe (`xScale`, `yScale`, `zScale`) est la moitié de son étendue, et les mesures calibrées sont divisées par elle. Ici, chaque axe garde sa propre échelle : si un axe réagit plus fort que les autres, la sphère est étirée le long de cet axe, et cette division la ramène à une sphère de rayon 1.

Ces échelles corrigent une partie de l'effet **fer doux** : des pièces de la carte qui ne sont pas aimantées, mais qui dévient le champ terrestre et changent la sphère en ellipsoïde. La correction ne vaut que pour un ellipsoïde allongé le long des axes x, y et z : le driver n'a pas de correction pour un ellipsoïde penché, qui demanderait un calcul plus complet. Si la carte n'a pas été tournée dans tous les sens, un axe n'atteint pas son vrai minimum ou maximum, et son décalage et son échelle sont faux.

Après la calibration, `calibrateQuality(200, 20)` relit le champ calibré 200 fois, une fois toutes les 20 ms, pendant un peu plus de 4 secondes. L'exemple ne dit pas quoi faire pendant ce temps ; ces indicateurs n'ont de sens que si la carte tourne à plat pendant la mesure, comme l'indique un commentaire du driver :

- `center` : la moyenne des valeurs calibrées sur x, y et z. Après des tours complets à plat, les deux premiers nombres sont proches de 0 si le décalage est bien corrigé ; le troisième ne l'est pas forcément, puisque z mesure alors la composante verticale du champ, qui ne change pas.
- `XY radius mean` et `std` : dans le plan x, y, la distance moyenne à l'origine (0, 0), c'est-à-dire au centre trouvé par la calibration (pas à `center`), et sa dispersion. Une dispersion faible devant la moyenne, avec les deux premiers nombres de `center` proches de 0, veut dire que les points forment un cercle bien centré. Si la calibration a vu tout le champ, ce rayon est nettement inférieur à 1 carte à plat, car il ne contient que la composante horizontale du champ.
- `anisotropy` : le rapport entre la plus grande et la plus petite variation de x et de y. Proche de 1, le cercle est rond ; nettement plus grand, il est aplati, ou la carte n'a pas tourné régulièrement.

Dans `loop()`, `headingFlatOnly()` calcule le cap avec cette calibration, les échelles de x et de y comprises. Le champ écrit à côté vient de `magneticFieldUt()`, qui n'applique pas la calibration : ce sont les valeurs brutes, en µT.

Les six valeurs écrites sont celles que prend `setCalibrateStep(xOff, yOff, zOff, xScale, yScale, zScale)` : un programme peut les recopier et les passer à cette fonction après `begin()`, pour réutiliser la calibration sans la refaire. Ce sont aussi les six valeurs de la calibration `cm` de la zone de configuration (voir [Calibrations](../carte#calibrations)), que `SteamiCompass` et `SteamiMagnetometer` appliquent d'elles-mêmes au démarrage. Le message `TODO steami_config` de la fin parle d'une fonction à venir pour les y enregistrer ; dans cette version de la bibliothèque, la zone de configuration le permet déjà, avec `config->setMagnetometerCalibration(…)` puis `config->save()`. Il faut pour cela que `Steami.begin()` ait d'abord chargé la configuration : sans lui, `Steami.config()` renvoie `nullptr`. Le programme complet, avec le test de `nullptr` et la précaution à prendre avant `save()`, est celui de [Corriger le code de révision](../carte#corriger-le-code-de-révision), et la section [Calibrations](../carte#calibrations) décrit la calibration `cm`. L'exemple, lui, n'appelle pas `Steami.begin()` et n'enregistre rien.

<EssayerExemple id="LIS2MDL/MagneticCalibration" />

## MagnetCompass {#magnetcompass}

**Ce qu'on observe** : au démarrage, la console demande `Calibrate the magnetometer by moving it in a figure-eight pattern.`. Décrire alors dans l'air des huit avec la carte, en la tournant dans tous les sens, jusqu'au message `Calibration complete.`, qui arrive au bout de 12 secondes de pauses, plus le temps des lectures. Le programme n'annonce pas cette durée. Poser ensuite la carte à plat, écran vers le haut : environ dix fois par seconde, la console écrit le cap en degrés et la direction, sous la forme `Heading: … deg - …`, par exemple avec `E` pour un cap proche de 90°.

```cpp file=.external/arduino-steami/examples/LIS2MDL/MagnetCompass/MagnetCompass.ino

```

**Comment ça marche** : c'est la boussole la plus courte de la page, sans écran. `calibrateMinmax3d()`, sans paramètres, lit le champ 600 fois, une fois toutes les 20 ms : c'est la calibration en trois dimensions de [MagneticCalibration](#magneticcalibration), avec un décalage et une échelle pour chaque axe. Le capteur reste à 10 mesures par seconde : chaque mesure est lue plusieurs fois, ce qui ne gêne pas la calibration (voir [Le driver en bref](#le-driver-en-bref)). Si une lecture échoue, le programme écrit `Read error: calibration not changed.` : le cap est alors calculé sans calibration, et il est faux.

Dans `loop()`, toutes les 100 ms, `headingFlatOnly()` calcule le cap à partir de x et de y, avec leur décalage et chacun sa propre échelle, et `directionLabel()` le traduit en direction. Le programme ne règle pas de filtre : le cap affiché suit tout de suite la carte, mais tremble un peu plus que celui de [DigitalCompass](#digitalcompass). Comme pour DigitalCompass, il n'est juste que carte à plat ; [TiltCompensatedHeading](#tiltcompensatedheading) corrige l'inclinaison.

Le mouvement en huit fait passer la carte par beaucoup d'orientations différentes, pour que chaque axe atteigne son minimum et son maximum. Une calibration faite seulement à plat laisse l'axe z mal calibré, ce qui ne gêne pas `headingFlatOnly()`, qui ne s'en sert pas.

<EssayerExemple id="LIS2MDL/MagnetCompass" />

## TiltCompensatedHeading {#tiltcompensatedheading}

**Ce qu'on observe** : la console écrit `Tilt-compensated heading example`, `This example uses LIS2MDL + ISM330DL.` et `Rotate the board in all directions for 3D magnetometer calibration.`. Tourner alors la carte lentement dans tous les sens, comme pour [MagneticCalibration](#magneticcalibration), jusqu'au message `Calibration done.`, qui arrive au bout de 8 secondes de pauses, plus le temps des lectures. Ensuite, environ cinq fois par seconde, la console écrit le cap (`Heading=`), la direction (`Dir=`), puis le **tangage** (`Pitch=`) et le **roulis** (`Roll=`) de la carte, en degrés avec deux décimales. Carte à plat, le tangage et le roulis restent proches de 0. En penchant la carte, le cap reste à peu près le même, alors que celui de [MagnetCompass](#magnetcompass) s'en écarte.

```cpp file=.external/arduino-steami/examples/LIS2MDL/TiltCompensatedHeading/TiltCompensatedHeading.ino

```

**Comment ça marche** : le programme crée deux drivers sur le bus I²C interne, celui du LIS2MDL et celui de l'accéléromètre ISM330DL (voir [Exemples ISM330DL](./ism330dl)). Si l'un des deux ne répond pas, il écrit `LIS2MDL not detected. Check the internal I2C bus.` ou `ISM330DL not detected. Check the internal I2C bus.` et s'arrête. `calibrateMinmax3d(400, 20)` lit le champ 400 fois, une fois toutes les 20 ms, avec le capteur à 10 mesures par seconde. La calibration doit couvrir les trois axes : sur une carte penchée, l'axe z participe au cap. Si une lecture échoue, le programme écrit `Read error: calibration not changed.`, puis quand même `Calibration done.`. `setHeadingFilter(0.2f)` lisse ensuite le cap, comme dans [DigitalCompass](#digitalcompass).

Dans `loop()`, toutes les 200 ms, le programme lit l'accélération en g avec `accelerationG()`. Carte immobile, l'accéléromètre mesure 1 g dirigé vers le haut : il donne la direction de la verticale, quelle que soit l'inclinaison de la carte. `headingWithTiltCompensation()` lit le champ, lui applique la calibration, puis le projette sur le plan horizontal, perpendiculaire à cette verticale : la direction de l'est est perpendiculaire au champ et à la verticale, celle du nord perpendiculaire à l'est et à la verticale, et le cap est l'angle, dans ce plan, entre ce nord et la projection du haut de l'écran. Il suit la même convention que `headingFlatOnly()`, et lui est égal carte à plat. Le driver tient compte de l'orientation des axes des deux capteurs, qui ne sont pas les mêmes sur la carte ; le sens de l'axe z du LIS2MDL a été mesuré sur une V1c, et n'a pas été vérifié sur une V1a ou une V1b. Le commentaire du driver annonce un cap valable jusqu'à environ 60° d'inclinaison. Si la lecture de l'accélération échoue, le programme écrit `ISM330DL read error.` et passe la ligne.

Le tangage et le roulis ne servent qu'à l'affichage : `pitchRollFromAccel()` les calcule à partir de la même accélération. Le tangage est positif quand le haut de l'écran (le bord du connecteur USB) monte, le roulis quand le bord droit de l'écran monte.

Quand la carte bouge, l'accéléromètre mesure aussi l'accélération du mouvement, qui fausse la verticale : lire le cap carte immobile, ou déplacée lentement. La page [Capteurs](../capteurs/boussole#carte-tenue-inclinée) donne la même correction avec la classe `SteamiCompass`, et les écarts mesurés sur une V1c.

<EssayerExemple id="LIS2MDL/TiltCompensatedHeading" />
