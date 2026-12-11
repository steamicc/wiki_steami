---
title: Exemples STEAMI_BOARD
sidebar_label: STEAMI_BOARD (classes par fonction)
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemples STEAMI_BOARD : classes par fonction

Les exemples STEAMI_BOARD ne portent pas sur un composant : ils montrent les **classes par fonction** de la bibliothèque STeaMi, comme `SteamiTemperature` ou `SteamiCompass`. Chaque classe mesure une grandeur (température, distance, cap…), ou dessine sur l'écran pour `SteamiDisplay` et `SteamiScreen`, et choisit elle-même le composant qui la sert sur la carte : le même programme tourne sur une V1a, une V1b ou une V1c.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

Les composants changent d'une release à l'autre (voir [Révisions de la carte](/docs/hardware/revisions)). Sur la V1c, le BME280 mesure à lui seul la température, l'humidité et la pression, que se partagent le WSEN-HIDS et le WSEN-PADS sur la V1a et la V1b. Les autres composants de ces exemples sont sur les trois releases : l'ISM330DLC (mouvement), que la bibliothèque et la console appellent `ISM330DL`, le LIS2MDL (champ magnétique), le VL53L1X (distance), la jauge de batterie BQ27441, l'extenseur MCP23009E du D-PAD et des pads, le microphone IMP34DT05, la LED RGB et le pont I²C du DAPLink, qui garde le fichier du disque USB. L'écran change lui aussi : un OLED de 128 × 128 pixels en niveaux de gris (SSD1327) sur la V1a et la V1b, un TFT couleur de 240 × 240 pixels (GC9A01) sur la V1c. Seuls **Light**, **Color** et **Gesture** demandent l'APDS-9960, prévu sur la V1a et la V1b et absent de la V1c : sur une V1c, ils montrent comment une classe signale une fonction absente. Les trente-quatre autres exemples marchent sur toutes les cartes : **ScreenGraph** et **WeatherStation** se servent de l'APDS-9960 quand la carte en a un, et s'en passent sur une V1c.

Ces exemples sont ceux de la bibliothèque STeaMi, dans **Fichier → Exemples → STeaMi → STEAMI_BOARD** de l'Arduino IDE. Ils écrivent leurs messages en anglais, sauf **WeatherStation** et **station-env**, deux croquis du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample) qui écrivent les leurs en français. Tous, sauf **Drawing**, **WeatherStation**, **station-env** et ceux dont le nom commence par **Screen**, laissent l'écran de côté : il garde l'image laissée par le programme précédent, ce n'est pas une panne. Les exemples **Screen…**, **WeatherStation** et **station-env** utilisent la classe `SteamiScreen`, **Drawing** la classe `SteamiDisplay`. Si la compilation s'arrête sur une fonction inconnue, par exemple `has no member named 'textHeight'`, la bibliothèque STeaMi installée est trop ancienne : la mettre à jour (voir [Bibliothèques STeaMi](../installation.md)). Sur la V1c, le texte de l'écran s'écrit dans la police Spleen, plus haute et avec les accents : les photos de cette page la montrent. Les pages [Capteurs](../capteurs/index.md) et [Écran](../ecran/index.md) détaillent chaque classe et [Reconnaître la carte](../carte.md) ce qu'elles ont en commun ; cette page-ci explique ce que montre chaque exemple. Les pages d'exemples par composant, comme [VL53L1X](./vl53l1x.md), utilisent au contraire directement le driver du composant.

Deux exemples **modifient la carte** : **CompassCalibration** écrit la calibration de la boussole dans la zone de configuration du DAPLink, et **UsbFile** efface puis réécrit le fichier du disque USB. Leur bouton **Essayer sur la carte** demande d'abord une confirmation.

## Le driver en bref

Ces exemples n'appellent pas le driver d'un composant : ils passent par une classe par fonction, qui utilise le driver partagé de l'objet `Steami` (voir [Un programme pour toutes les cartes](../carte.md#un-programme-pour-toutes-les-cartes)). Ils suivent tous le même schéma :

- `SteamiTemperature temperature;` crée la classe en variable globale, sans toucher au matériel.
- `begin()`, dans `setup()`, reconnaît d'abord la release de la carte, une seule fois pour tout le programme : par le code de révision de la zone de configuration du DAPLink, sinon en interrogeant les capteurs (voir [Comment la carte est reconnue](../carte.md#comment-la-carte-est-reconnue)). La bibliothèque écrit alors la première ligne de la console, par exemple `[STeaMi] Board V1c (read from the board config, revision 131)` ou `[STeaMi] Board V1c (detected: BME280 at 0x76)`. `begin()` essaie ensuite le ou les composants qui servent la fonction sur cette release, garde le premier qui répond, lui applique la calibration de la zone de configuration s'il y en a une, et renvoie `true`.
- `chip()` donne le nom du composant retenu : chaque exemple l'écrit, par exemple `Temperature sensor: BME280`.
- Si `begin()` renvoie `false`, la bibliothèque écrit un message codé (voir [Les messages](../carte.md#les-messages)), puis l'exemple écrit le texte de `error()` : `no answer` quand le composant ne répond pas, `not on this board` quand la release n'a pas la fonction.
- Les lectures (`read()`, `heading()`, `percent()`…) renvoient alors une valeur d'absence : `NAN` (affiché `nan`), `-1`, `0` ou `false` selon la classe (voir [Quand une fonction manque](../carte.md#quand-une-fonction-manque)). Une fonction qui a échoué n'est pas réessayée avant le redémarrage de la carte.

Chaque appel de lecture interroge le composant : deux appels à la suite, comme `read()` puis `strength()`, font deux mesures distinctes. Les lignes de démarrage ne s'écrivent qu'une fois : pour les relire, appuyer sur le bouton Reset de la carte.

`SteamiDisplay`, la classe de l'écran, suit le même schéma avec deux différences. Elle n'a pas de `chip()`. Et son `error()` vaut `unknown board` quand la release reste inconnue, `no memory` quand l'image de l'écran ne tient pas en mémoire ; après un échec, ses fonctions de dessin et `show()` ne font rien. L'exemple [Drawing](#drawing) la détaille. `SteamiScreen` est une `SteamiDisplay` qui place elle-même titres, valeurs, barres et widgets ronds sur l'écran rond : les exemples [ScreenTemperature](#screentemperature), [ScreenHelloWorld](#screenhelloworld), [ScreenBattery](#screenbattery), [ScreenComfort](#screencomfort), [ScreenGauge](#screengauge), [ScreenCompass](#screencompass), [ScreenWatch](#screenwatch), [ScreenFaces](#screenfaces), [ScreenScroll](#screenscroll), [ScreenGraph](#screengraph), [ScreenMenu](#screenmenu), [ScreenSoundLevel](#screensoundlevel) et [WeatherStation](#weatherstation) s'en servent.

## Temperature {#temperature}

**Ce qu'on observe** : la console écrit le capteur utilisé, `Temperature sensor: BME280` sur une V1c, puis la température une fois par seconde, par exemple `23.4 C`.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Temperature/Temperature.ino

```

**Comment ça marche** : sur une V1c, `SteamiTemperature` utilise le [BME280](/docs/hardware/main-components/sensors/bme280). Sur une V1a ou une V1b, elle essaie le [WSEN-HIDS](/docs/hardware/main-components/sensors/wsen-hids), puis le [WSEN-PADS](/docs/hardware/main-components/sensors/wsen-pads) si le premier ne répond pas : les deux mesurent aussi la température. Le reste du programme est le même sur toutes les cartes ; seul `chip()` dit quel composant a répondu.

`read()` renvoie des degrés Celsius, avec la calibration `tc` de la zone de configuration quand elle existe (voir [Calibrations](../carte.md#calibrations)), ou `NAN` quand la mesure manque : l'exemple n'écrit alors rien. Le détail de la classe est dans [Pression, humidité et température](../capteurs/environnement.md).

<EssayerExemple id="STEAMI_BOARD/Temperature" />

## Humidity {#humidity}

**Ce qu'on observe** : `Humidity sensor: BME280` sur une V1c, puis l'humidité une fois par seconde, par exemple `45.2 %RH`.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Humidity/Humidity.ino

```

**Comment ça marche** : `SteamiHumidity` utilise le BME280 sur une V1c et le WSEN-HIDS sur une V1a ou une V1b ; il n'y a pas de second choix, le WSEN-PADS ne mesurant pas l'humidité. `read()` donne l'**humidité relative**, en % (`%RH`) : la quantité de vapeur d'eau dans l'air, rapportée au maximum que l'air peut contenir à sa température. Elle change donc avec la température, même sans apport d'eau. Comme pour la température, une lecture manquée (`NAN`) n'écrit rien.

<EssayerExemple id="STEAMI_BOARD/Humidity" />

## DewPoint {#dewpoint}

**Ce qu'on observe** : `Humidity sensor: BME280` sur une V1c, puis chaque seconde l'humidité et le point de rosée, par exemple `45.2 %RH, dew point 10.8 C`.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/DewPoint/DewPoint.ino

```

**Comment ça marche** : le **point de rosée** est la température à laquelle la vapeur d'eau de l'air commencerait à se déposer, comme la buée sur une vitre froide. Plus il est proche de la température de l'air, plus l'air paraît humide. `dewPoint()` de `SteamiHumidity` le calcule en degrés Celsius, avec la formule de Magnus, la même sur les trois releases, à partir d'un nouveau `read()` et de la température de `SteamiTemperature`, calibration `tc` comprise.

`read()` et `dewPoint()` font chacun leur mesure. La boucle teste `isAvailable()` avant d'écrire : sans capteur, elle n'écrit rien ; une lecture manquée s'écrit `nan`. Voir aussi [Le point de rosée](../capteurs/environnement.md#le-point-de-rosée).

<EssayerExemple id="STEAMI_BOARD/DewPoint" />

## Pressure {#pressure}

**Ce qu'on observe** : `Pressure sensor: BME280` sur une V1c, puis chaque seconde la pression et l'altitude qu'on en déduit, par exemple `1008.4 hPa, 41 m`.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Pressure/Pressure.ino

```

**Comment ça marche** : `SteamiPressure` utilise le BME280 sur une V1c et le WSEN-PADS sur une V1a ou une V1b. `read()` donne la pression de l'air en hectopascals. `altitude()` refait une mesure et la convertit en mètres, avec la même formule sur toutes les releases : `44330 × (1 − (P / 1013,25)^0,1903)`, où 1013,25 hPa est la pression standard au niveau de la mer.

Cette altitude n'est qu'une estimation : la pression au niveau de la mer change avec la météo, de plusieurs hectopascals d'un jour à l'autre, et près du niveau de la mer 1 hPa correspond à environ 8 m. L'altitude affichée peut donc être fausse de plusieurs dizaines de mètres et varier dans la journée sans que la carte bouge. `altitude(1020.0)`, avec la pression du jour ramenée au niveau de la mer, donne une meilleure estimation (voir [Pression, humidité et température](../capteurs/environnement.md)).

<EssayerExemple id="STEAMI_BOARD/Pressure" />

## Distance {#distance}

**Ce qu'on observe** : `Distance sensor: VL53L1X`, puis une distance chaque seconde, par exemple `182 mm (18.2 cm)`. La main qui s'approche du capteur, sur le bord de la partie ronde à droite de l'écran, fait baisser la valeur. `no result` s'affiche quand le capteur ne donne pas de mesure à temps.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Distance/Distance.ino

```

**Comment ça marche** : `SteamiDistance` utilise le VL53L1X, présent sur les trois releases. `read()` appelle `distanceMm()` du driver (voir [le driver VL53L1X](./vl53l1x.md#le-driver-en-bref)) et renvoie des millimètres, ou `-1` quand le capteur ne répond pas ou que l'attente du driver expire. `cm()` divise par 10 le résultat d'un nouveau `read()` : les deux nombres d'une ligne viennent de deux mesures successives et peuvent différer de quelques millimètres.

Quand rien n'est à portée, le capteur déclare la mesure non valable et `read()` renvoie `-1`. Les exemples de la page [VL53L1X](./vl53l1x.md) vont plus loin avec ce capteur (alarme, radar de recul, compteur de passages).

<EssayerExemple id="STEAMI_BOARD/Distance" />

## Proximity {#proximity}

**Ce qu'on observe** : `Proximity sensor: VL53L1X`, puis cinq fois par seconde la proximité, de 0 à 254, par exemple `proximity 180 near`. La valeur augmente quand la main s'approche du capteur ; `near` s'ajoute sous 100 mm. Sans cible, ou au-delà de 255 mm, la ligne est `proximity 0`.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Proximity/Proximity.ino

```

**Comment ça marche** : `SteamiProximity` utilise le même VL53L1X que `SteamiDistance`, avec le même driver partagé, sur les trois releases. `read()` renvoie 255 moins la distance en millimètres, et 0 à 255 mm et au-delà. Une distance de 0 mm comptant comme une absence de mesure, comme pour `SteamiDistance`, la plus grande valeur lue est 254. `read()` renvoie aussi 0 quand le capteur ne voit pas de cible ou ne répond pas.

`isNear()` refait une mesure et vaut `true` sous 100 mm ; `isNear(50)` change ce seuil. Voir aussi [Mesurer la proximité](../capteurs/distance.md#mesurer-la-proximité).

<EssayerExemple id="STEAMI_BOARD/Proximity" />

## Battery {#battery}

**Ce qu'on observe** : `Battery gauge: BQ27441`, puis chaque seconde une ligne avec la charge, la tension, le courant, la capacité restante sur la capacité de la batterie pleine, la santé de la batterie, sa température et le temps restant, par exemple `87 %, 3.95 V, 120 mA (charging), 560 / 640 mAh, health 98 %, 24.5 C, -1 min left`. Le courant est positif pendant la charge, avec `(charging)` après lui ; le temps restant vaut alors `-1`.

Sans batterie, la console écrit `[STeaMi] SteamiBattery: the BQ27441 battery gauge (I2C 0x55) did not answer. Plug in a battery, then reset the board. (E10)`, puis `No battery gauge: no answer`, et plus rien ensuite. Brancher la batterie, puis appuyer sur le bouton Reset.

**Matériel** : une batterie branchée sur la carte.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Battery/Battery.ino

```

**Comment ça marche** : `SteamiBattery` utilise la [jauge BQ27441](/docs/hardware/main-components/power/bq27441), présente sur les trois releases. La jauge est alimentée par la batterie : sans elle, elle ne répond pas. C'est pourquoi la boucle teste `isAvailable()` avant d'écrire : sans jauge, elle n'écrit rien.

La jauge mesure elle-même la tension et le courant de la batterie, et en déduit la charge restante. `percent()` lit cette charge estimée, en % ; `voltage()` la tension, en volts ; `current()` le courant moyen, en milliampères. `isCharging()` refait une lecture du courant et renvoie `true` quand il est positif.

`capacity()` donne la capacité restante, en mAh, et `fullCapacity()` celle de la batterie pleine, telle que la jauge l'a apprise. `health()` compare `fullCapacity()` à la capacité d'une batterie neuve, en %, et `temperature()` donne la température mesurée par la jauge, en degrés Celsius. `minutesLeft()` estime les minutes avant que la batterie soit vide, au courant moyen du moment, et renvoie `-1` quand elle ne se décharge pas : en charge, ou pleine sur l'USB. Voir aussi [Batterie](../capteurs/batterie.md).

<EssayerExemple id="STEAMI_BOARD/Battery" />

## Accelerometer {#accelerometer}

**Ce qu'on observe** : `Accelerometer: ISM330DL`, puis cinq fois par seconde l'accélération sur les trois axes et sa norme, par exemple `x=0.01 y=-0.02 z=-1.00 g, strength 1.00`. Carte posée à plat, écran vers le haut, z vaut environ −1 g ; en penchant la carte, cette valeur passe sur x ou y, mais la norme reste proche de 1 g. Une secousse franche ajoute `SHAKEN` en fin de ligne.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Accelerometer/Accelerometer.ino

```

**Comment ça marche** : `SteamiAccelerometer` utilise l'[ISM330DLC](/docs/hardware/main-components/sensors/ism330dlc), présent sur les trois releases. Un accéléromètre mesure aussi la pesanteur : au repos, il ne mesure qu'elle, 1 g, dans la direction du sol. C'est ce qui permet de connaître l'inclinaison de la carte.

`begin()` règle le capteur sur ±8 g, à 104 mesures par seconde. Sur la plage de ±2 g que le driver choisit seul, chaque axe plafonnerait à 2 g et une forte secousse serait en grande partie masquée : ±8 g laisse la place de la mesurer. `read()` renvoie les trois axes dans un `SteamiVector`, avec la calibration `ca` de la zone de configuration si elle existe. `strength()` refait une mesure et en calcule la norme, `√(x² + y² + z²)` ; `isShaken()` en refait une troisième et vaut `true` au-dessus de 2 g. `SHAKEN` peut donc apparaître sur une ligne dont la norme affichée est inférieure à 2. Voir aussi [Mouvement](../capteurs/mouvement.md).

<EssayerExemple id="STEAMI_BOARD/Accelerometer" />

## Orientation {#orientation}

**Ce qu'on observe** : une ligne chaque fois que l'orientation de la carte change. Posée à plat, écran vers le haut, la carte écrit `SCREEN_UP` ; retournée, `SCREEN_DOWN` ; dressée sur un bord, `TOP_EDGE_DOWN`, `BOTTOM_EDGE_DOWN`, `LEFT_EDGE_DOWN` ou `RIGHT_EDGE_DOWN`. Entre deux positions, ou secouée, elle écrit `MOVING`. Tourner la carte lentement.

Si l'accéléromètre ne répond pas, la console écrit `No accelerometer: no answer` après le message `E10`, et plus rien ensuite : `orientation()` renvoie alors un texte vide, égal au texte de départ.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Orientation/Orientation.ino

```

**Comment ça marche** : `orientation()` cherche un axe qui mesure plus de 0,75 g, c'est-à-dire la direction de la pesanteur, et renvoie la face ou le bord de la carte tourné vers le sol, sous forme de texte. Aucun axe ne dépasse 0,75 g quand la carte est inclinée entre deux positions ou secouée : `MOVING`. La boucle compare le texte au précédent avec `strcmp()` et n'écrit une ligne que quand il change. Garder le pointeur `last` est sûr : les textes renvoyés sont des constantes du driver. Voir aussi [Orientation et chute](../capteurs/mouvement.md#orientation-et-chute).

<EssayerExemple id="STEAMI_BOARD/Orientation" />

## FreeFall {#freefall}

**Ce qu'on observe** : à chaque chute libre de la carte, le buzzer bipe et la console écrit le numéro de la chute : `Fall 1`, `Fall 2`… Laisser tomber la carte de quelques centimètres sur un coussin. Rien ne s'écrit tant que la carte ne tombe pas.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/FreeFall/FreeFall.ino

```

**Comment ça marche** : au repos, l'accéléromètre mesure la pesanteur, 1 g ; pendant une chute libre, il ne mesure presque plus rien. `isFalling()` vaut `true` quand `strength()` passe sous 0,3 g ; `isFalling(0.5)` change ce seuil. Une chute de 10 cm ne dure qu'environ 140 ms : la boucle mesure toutes les 5 ms pour ne pas la manquer. `falling` retient l'état précédent : la chute ne compte qu'une fois, au moment où `isFalling()` passe à `true`. `tone(SPEAKER, 1760, 150)` joue un la aigu pendant 150 ms sans bloquer la boucle.

Si l'accéléromètre ne répond pas, la console écrit `No accelerometer: no answer`, et `isFalling()` renvoie toujours `false`.

<EssayerExemple id="STEAMI_BOARD/FreeFall" />

## Gyroscope {#gyroscope}

**Ce qu'on observe** : `Gyroscope: ISM330DL`, puis cinq fois par seconde la vitesse de rotation autour des trois axes, par exemple `x=0.3 y=-0.2 z=0.1 dps`. Au repos, les valeurs restent proches de 0. En faisant tourner la carte posée à plat sur la table, z s'écarte de 0, puis revient près de 0 dès que la carte s'arrête.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Gyroscope/Gyroscope.ino

```

**Comment ça marche** : `SteamiGyroscope` utilise le même ISM330DLC que `SteamiAccelerometer`. Un gyroscope mesure une vitesse de rotation, en degrés par seconde (`dps`), et non un angle : une carte immobile, même penchée, donne des valeurs proches de 0. La classe garde le réglage du driver, ±250 degrés par seconde à 104 mesures par seconde : une rotation plus rapide dépasse la plage du capteur. Aucune calibration n'est appliquée au gyroscope : au repos, les valeurs ne sont pas exactement 0.

<EssayerExemple id="STEAMI_BOARD/Gyroscope" />

## Buttons {#buttons}

**Ce qu'on observe** : `Buttons ready.`, puis une ligne à chaque appui et à chaque relâchement des sept boutons : `A pressed`, `A released`, `UP pressed`… Un bouton maintenu n'écrit qu'une ligne `pressed`, puis `released` quand on le lâche. Un bouton déjà enfoncé au démarrage ne compte pas comme un appui : s'il est relâché ensuite, seule la ligne `released` s'écrit. Le bouton Reset ne fait pas partie des sept : il redémarre la carte.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Buttons/Buttons.ino

```

**Comment ça marche** : `SteamiButtons` lit A, B et MENU directement sur des broches du microcontrôleur, et les quatre flèches du D-PAD (`UP`, `DOWN`, `LEFT`, `RIGHT`) par l'extenseur MCP23009E, sur le bus I²C interne (voir [Boutons et buzzer](/docs/hardware/main-components/buttons-audio)). Le câblage est le même sur les trois releases.

`wasPressed()` ne renvoie `true` qu'une fois par appui : la classe retient l'appui, et l'appel le « consomme ». `wasReleased()` fait de même pour le relâchement. Ce sont des drapeaux : plusieurs appuis faits entre deux appels n'en donnent qu'un. D'après le code de la bibliothèque, un appui bref fait entre deux appels n'est pas perdu : l'appel suivant le retrouve, par une interruption pour A, B et MENU, par le registre de capture de l'extenseur pour le D-PAD (voir [Les appuis brefs entre deux appels](../io/boutons.md#les-appuis-brefs-entre-deux-appels)). La boucle lit tous les boutons puis n'attend que 5 ms : chaque ligne s'écrit juste après l'appui ou le relâchement. Un contact mécanique rebondit : la classe prend un changement d'état tout de suite, puis ignore les suivants pendant 20 ms, si bien qu'un appui ne compte qu'une fois.

Si l'extenseur ne répond pas, la console écrit `D-PAD unavailable: no answer` après le message `E10` : A, B et MENU marchent quand même, et les flèches restent relâchées. Voir aussi [Boutons et D-PAD](../io/boutons.md).

<EssayerExemple id="STEAMI_BOARD/Buttons" />

## Led {#led}

**Ce qu'on observe** : `RGB LED: red, green, blue, then blue blinks.`, puis la LED RGB s'allume en rouge, en vert et en bleu, une demi-seconde chacun, pendant que la console écrit `red`, `green` et `blue`. Le bleu clignote ensuite quatre fois, la LED s'éteint une demi-seconde, puis tout recommence.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Led/Led.ino

```

**Comment ça marche** : `SteamiLed` pilote les trois broches de la LED RGB, `LED_RED`, `LED_GREEN` et `LED_BLUE`, câblées de la même façon sur les trois releases. Elle n'a pas de `begin()` : le premier appel met les trois broches en sortie.

- `on(couleur)` allume une couleur et laisse les autres comme elles sont : deux couleurs allumées ensemble se mélangent, le rouge et le bleu donnent du magenta. Chaque couleur est allumée ou éteinte, sans intensité.
- `off(couleur)` éteint une couleur, et `off()` les trois.
- `toggle(couleur)` inverse une couleur : huit appels, séparés de 150 ms, font clignoter le bleu quatre fois.

Les couleurs sont `SteamiLed::RED`, `SteamiLed::GREEN` et `SteamiLed::BLUE`, de type `SteamiLed::Color`. Voir aussi [LEDs](../io/leds.md).

<EssayerExemple id="STEAMI_BOARD/Led" />

## Pads {#pads}

**Ce qu'on observe** : la console écrit d'abord `P24 open: LED off`. Quand le fil à pince crocodile relie P24 à la masse, la LED branchée sur P28 s'allume, le buzzer fait un bip bref et la console écrit `P24 grounded: LED on` ; quand le contact cesse, la LED s'éteint et la console écrit `P24 open: LED off`. Rien ne s'écrit tant que l'état ne change pas.

Si l'extenseur ne répond pas, la console écrit `No pad expander: no answer` après le message `E10`, et plus rien ensuite.

**Matériel** : une LED en série avec une résistance de 220 Ω, entre le 3V3 (anode) et P28 (cathode), et un fil à pince crocodile qui relie P24 à un pad GND.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Pads/Pads.ino

```

**Comment ça marche** : les quatre pads pour pinces crocodile P24, P25, P28 et P29 ne sont pas des broches du microcontrôleur : ce sont les GPIO 0 à 3 de l'extenseur MCP23009E, présent sur les trois releases. `SteamiPad` les pilote à travers l'extenseur partagé de la carte, le même que celui de `SteamiButtons`. `SteamiPad contact(STEAMI_PAD_P24);` et `SteamiPad light(STEAMI_PAD_P28);` créent un objet par pad (voir [Pads](../io/pads.md)).

- `contact.setInput(true)` met P24 en entrée avec la résistance de tirage : il lit 1 en l'air, 0 relié à la masse. Il renvoie `false` si l'extenseur ne répond pas : `setup()` s'arrête alors, et `loop()`, qui teste `isAvailable()`, ne fait rien.
- `light.write(true)` met P28 en sortie, relâché. Les sorties de l'extenseur sont à drain ouvert : elles tirent le courant vers la masse mais n'en fournissent pas. C'est pourquoi la LED va du 3V3 au pad, et s'allume quand `write(false)` met le pad à 0.

La boucle lit P24 toutes les 20 ms et n'agit que quand son état change, grâce à `last`, qui vaut `-1` au départ : d'où la première ligne. `tone(SPEAKER, 880, 100)` joue un la à 880 Hz pendant 100 ms sans bloquer la boucle.

<EssayerExemple id="STEAMI_BOARD/Pads" />

## Magnetometer {#magnetometer}

**Ce qu'on observe** : `Magnetometer: LIS2MDL. Press MENU to calibrate (12 s).`, puis deux fois par seconde le champ magnétique sur les trois axes et son intensité, par exemple `x=12.3 y=-40.1 z=-55.6 uT, strength 69.6`. Avant calibration, ces valeurs contiennent le champ propre de la carte et peuvent dépasser de loin le champ terrestre (25 à 65 µT).

Après un appui sur MENU, la console écrit `Calibrating: turn the board in every direction...` : tourner lentement la carte dans tous les sens pendant 12 secondes, jusqu'à `Calibration done.`. Si un axe n'a pas été assez tourné, elle écrit à la place `An axis was not turned enough: press MENU to try again.`. Loin des aimants et des objets métalliques, l'intensité vaut ensuite environ 25 à 65 µT ; elle change quand un aimant ou un objet en acier s'approche.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Magnetometer/Magnetometer.ino

```

**Comment ça marche** : `SteamiMagnetometer` utilise le [LIS2MDL](/docs/hardware/main-components/sensors/lis2mdl), présent sur les trois releases. `read()` convertit les valeurs brutes du capteur en microteslas (0,15 µT par unité) et retire le décalage dû au champ propre de la carte ; `strength()` refait une mesure et en calcule la norme.

Ce champ propre tourne avec la carte, alors que le champ terrestre garde sa direction. Pendant `calibrate(12)`, la classe fait 600 mesures, séparées par une pause de 20 ms, et retient le minimum et le maximum de chaque axe : leur milieu est le décalage dû à la carte. Pendant la calibration, un peu plus de 12 secondes, le programme est bloqué : il n'écrit rien et ne lit pas les boutons (l'interruption de MENU, elle, garde un appui fait pendant ce temps). La calibration reste en mémoire vive et se perd au redémarrage ; une calibration `cm` enregistrée dans la zone de configuration est, elle, appliquée par `begin()` (voir [Calibrations](../carte.md#calibrations)).

La boucle ne s'endort pas une demi-seconde : elle lit le bouton toutes les 5 ms environ et n'écrit une ligne que si 500 ms se sont écoulées depuis la précédente, d'après `millis()`. La calibration commence donc dès l'appui sur MENU. Avec un `delay(500)`, l'appui ne serait pas perdu, car l'interruption de MENU le garde jusqu'à la lecture suivante (voir [Les appuis brefs entre deux appels](../io/boutons.md#les-appuis-brefs-entre-deux-appels)), mais la calibration commencerait jusqu'à une demi-seconde plus tard. Un appui sur MENU fait pendant la calibration est gardé de la même façon : à la fin, la boucle le trouve et lance une seconde calibration de 12 secondes.

<EssayerExemple id="STEAMI_BOARD/Magnetometer" />

## Compass {#compass}

**Ce qu'on observe** : `Compass ready. Press MENU to calibrate (12 s).`, puis deux fois par seconde le cap de la carte, en degrés, suivi de la direction la plus proche, par exemple `273 deg W`. Tenir la carte à plat, écran vers le haut : le cap vaut 0 quand le haut de l'écran (le bord de la carte qui porte, au dos, le connecteur USB) pointe vers le nord, et 90 vers l'est. Sans calibration, le cap est faux : appuyer sur MENU et tourner la carte dans tous les sens pendant 12 secondes, comme pour [Magnetometer](#magnetometer).

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Compass/Compass.ino

```

**Comment ça marche** : `SteamiCompass` utilise le même LIS2MDL que `SteamiMagnetometer`. `heading()` calcule l'angle du champ magnétique dans le plan de la carte, avec la calibration : les décalages, comme pour le magnétomètre, et aussi une échelle par axe. Le cap ne tient pas compte de l'inclinaison : une carte penchée donne un cap faux. Il est compté à partir du nord magnétique, dans le sens des aiguilles d'une montre.

`direction()` refait une mesure et renvoie l'un des huit secteurs de 45° (`N`, `NE`, `E`…) : près d'une limite entre deux secteurs, la direction peut ne pas correspondre au cap écrit juste avant. L'exemple arrondit le cap au degré, puis le ramène sous 360 : 359,6 s'écrit 0. Si le capteur ne répond pas, `heading()` renvoie `NAN` et l'exemple écrit `no heading`. La précision obtenue sur une V1c et la déclinaison magnétique sont décrites dans [Boussole](../capteurs/boussole.md).

Comme dans [Magnetometer](#magnetometer), la boucle lit le bouton toutes les 5 ms environ et n'écrit le cap que si 500 ms se sont écoulées depuis la ligne précédente : la calibration commence dès l'appui sur MENU. D'après le code de la bibliothèque, une tape brève faite entre deux lectures est retrouvée à la lecture suivante (voir [Les appuis brefs entre deux appels](../io/boutons.md#les-appuis-brefs-entre-deux-appels)).

<EssayerExemple id="STEAMI_BOARD/Compass" />

## CompassCalibration {#compasscalibration}

**Ce qu'on observe** : `Press A to calibrate and save, B to calibrate without saving.`, puis chaque seconde le cap, comme [Compass](#compass), par exemple `273 deg W`. Après un appui sur A ou sur B, la console écrit `Calibrating for 12 s: turn the board in every direction...` : tourner lentement la carte dans tous les sens pendant 12 secondes. Elle écrit ensuite, après A, `Calibration saved: it stays after a reset.`, ou `Not saved: the board was not turned enough, a reading failed, or the config zone could not be written.` ; après B, `Calibration done (in RAM only).`, ou `Calibration failed: the board was not turned enough, or a reading failed.`

Cet exemple **modifie la carte** : un appui sur A écrit la calibration de la boussole dans la zone de configuration du DAPLink (clé `cm`). La zone est effacée puis réécrite ; ses autres réglages sont gardés.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/CompassCalibration/CompassCalibration.ino

```

**Comment ça marche** : `compass.calibrate(12, save)` fait la même calibration que `calibrate(12)` dans [Compass](#compass). Avec `save` à `true`, il l'enregistre ensuite dans la zone de configuration : après un redémarrage, `SteamiCompass` et `SteamiMagnetometer` l'appliquent d'eux-mêmes dans `begin()`, et la boussole est juste sans nouvelle calibration. Avec `false`, la calibration reste en mémoire vive jusqu'au redémarrage.

La bibliothèque vérifie que chaque axe a assez varié pendant la mesure : sinon, `calibrate()` renvoie `false`, avec ou sans `save`, et rien n'est écrit. Avec `save` à `true`, il renvoie aussi `false` sans zone de configuration, quand la zone ne se lit pas ou quand l'écriture échoue. La zone est relue avant l'écriture, pour garder le nom de la carte, sa révision et les autres calibrations. Voir [Enregistrer la calibration](../capteurs/boussole.md#enregistrer-la-calibration).

La boucle lit les boutons toutes les 5 ms environ, et n'écrit le cap que si une seconde s'est écoulée depuis la ligne précédente. Si le capteur ne répond pas, la console écrit `No compass: no answer`, et le cap ne s'écrit pas.

<EssayerExemple
  id="STEAMI_BOARD/CompassCalibration"
  confirmation="Un appui sur A écrit la calibration de la boussole (clé cm) dans la zone de configuration du DAPLink : la zone est effacée puis réécrite, ses autres réglages sont gardés."
/>

## Light {#light}

**Ce qu'on observe** : sur une V1a ou une V1b, `Light sensor: APDS-9960`, puis deux fois par seconde un nombre, par exemple `light 152`, qui augmente sous une lampe et diminue quand on masque le capteur.

Sur une V1c, la console écrit `[STeaMi] SteamiLight: this STeaMi is a V1c, it has no light sensor (APDS-9960 is on V1a/V1b only). read() will return 0. (E20)`, puis `No light sensor: not on this board`, et ensuite `light 0` deux fois par seconde.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Light/Light.ino

```

**Comment ça marche** : `SteamiLight` utilise l'[APDS-9960](/docs/hardware/main-components/sensors/apds9960) des V1a et V1b. `read()` renvoie le nombre brut de son canal « clair », une photodiode sans filtre de couleur : ce n'est pas une valeur en lux, mais il augmente avec la lumière reçue. Le premier `read()` met en marche la mesure de lumière et attend son premier résultat, une demi-seconde au plus.

Sur une V1c, `begin()` sait par la release que la fonction manque : il écrit le message `E20` sans chercher l'APDS-9960 sur le bus I²C. `read()` renvoie ensuite `0`, qu'on ne distingue pas de l'obscurité totale : pour les séparer, tester `isAvailable()`, ou `Steami.has(SteamiFunction::LIGHT)` (voir [Lumière, couleur et gestes](../capteurs/lumiere.md)).

<EssayerExemple id="STEAMI_BOARD/Light" />

## Color {#color}

**Ce qu'on observe** : sur une V1a ou une V1b, `Colour sensor: APDS-9960`, puis deux fois par seconde trois nombres, par exemple `r=120 g=98 b=75`. Sur une V1c, la console écrit le message `E20` de `SteamiColor`, puis `No colour sensor: not on this board`, et ensuite `no result` deux fois par seconde.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Color/Color.ino

```

**Comment ça marche** : `SteamiColor` utilise le même APDS-9960 que `SteamiLight`. `read(r, g, b)` remplit les nombres bruts de trois photodiodes placées derrière un filtre rouge, vert et bleu, et renvoie `true`. Contrairement à `SteamiLight`, elle renvoie `false`, avec trois `0`, quand la mesure manque : l'exemple peut écrire `no result`.

Les trois nombres augmentent tous avec la quantité de lumière : c'est leur proportion qui renseigne sur la couleur, pas leur valeur. La classe offre aussi `rgb()`, qui divise les trois nombres par le plus grand et les ramène entre 0 et 255. La lecture se fige pendant que `SteamiGesture` suit une main, ce qui ne concerne que les programmes qui utilisent aussi cette classe.

<EssayerExemple id="STEAMI_BOARD/Color" />

## Gesture {#gesture}

**Ce qu'on observe** : sur une V1a ou une V1b, `Gesture sensor: APDS-9960`, puis une ligne à chaque geste reconnu quand une main balaie le capteur : `LEFT`, `RIGHT`, `UP` ou `DOWN`. Rien ne s'écrit tant qu'il n'y a pas de geste. Sur une V1c, la console écrit le message `E20` de `SteamiGesture`, puis `No gesture sensor: not on this board`, et plus rien ensuite.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Gesture/Gesture.ino

```

**Comment ça marche** : `SteamiGesture` utilise le même APDS-9960 que les deux exemples précédents. `begin()` met en marche son mode gestes : le capteur éclaire en infrarouge et mesure la lumière renvoyée par la main sur quatre photodiodes, haut, bas, gauche et droite. Le driver compare l'équilibre haut-bas et gauche-droite au début et à la fin du passage de la main : la façon dont il change donne la direction.

Le driver connaît aussi `NEAR` et `FAR`, que cite le commentaire en tête de l'exemple, mais il ne les donne qu'après au moins douze lots de mesures où cet équilibre change à peine, séparés par une pause de 30 ms. Or `read(200)` lit sept lots au plus et remet ces compteurs à zéro à chaque appel : avec cet exemple, `NEAR` et `FAR` ne peuvent pas apparaître.

`read(200)` renvoie `NONE` tout de suite s'il n'y a pas de geste en cours, sans attendre qu'un geste commence ; sinon, il suit le geste pendant 200 ms au plus. La boucle l'appelle donc sans pause. Pendant qu'une main est suivie, la lumière et la couleur ne sont plus mesurées. Le décodage des gestes n'a pas encore été vérifié sur une carte (voir [Lumière, couleur et gestes](../capteurs/lumiere.md)).

<EssayerExemple id="STEAMI_BOARD/Gesture" />

## Microphone {#microphone}

**Ce qu'on observe** : `Microphone: IMP34DT05`, puis cinq lignes par seconde : le niveau sonore estimé, en dB SPL, le plus fort échantillon, et la fréquence la plus forte du son quand il dépasse 50 dB SPL. Par exemple, sur une V1c posée à côté d'un ordinateur allumé :

```text
Microphone: IMP34DT05
51.9 dB SPL, peak 234
50.4 dB SPL, peak 210, 103 Hz
```

Un son de 1 kHz joué par le haut-parleur de l'ordinateur donne alors des lignes comme `68.1 dB SPL, peak 1023, 999 Hz`. Les valeurs en dB SPL sont des **estimations** : sans étalonnage de la carte, elles ne remplacent pas un sonomètre (voir plus bas). Sous 50 dB SPL, la ligne s'arrête après le pic, sans fréquence. Près de ce seuil, la fréquence change d'une ligne à l'autre : elle suit le bruit de fond, comme ici le ronflement de l'ordinateur, autour de 100 Hz.

Si le microphone n'envoie aucun son, la console écrit `[STeaMi] SteamiMicrophone: the IMP34DT05 microphone (PDM, MIC_CLK PA3 / MIC_IN PA10) sent no sound. Check the board or try another one. (E10)`, puis `No microphone: no answer`, et plus rien ensuite.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Microphone/Microphone.ino

```

**Comment ça marche** : `SteamiMicrophone` utilise le [microphone IMP34DT05](/docs/hardware/main-components/sensors/imp34dt05), présent sur les trois releases, et le même driver que les [exemples IMP34DT05](./imp34dt05.md) ; le microphone n'est pas sur le bus I²C, mais relié à deux broches du STM32WB55. `begin()` démarre le microphone et vérifie qu'un flot de son arrive ; le microphone tourne ensuite en continu, et sa conversion occupe environ 17 % du processeur (voir [Le driver en bref](./imp34dt05.md#le-driver-en-bref) de la page IMP34DT05).

- `setWindow(200)`, appelé avant `begin()`, règle la **fenêtre** sur laquelle le niveau est mesuré : 100 ms par défaut, de 1 à 4000 ms. Une fenêtre de 200 ms donne un niveau stable, comme un sonomètre ; une fenêtre courte, de 10 ms, attraperait un claquement de mains.
- `levelReady()` indique qu'une nouvelle fenêtre est terminée depuis la dernière lecture du niveau. La boucle revient tout de suite tant qu'il n'y en a pas : elle écrit donc une ligne toutes les 200 ms.
- `read()` donne le niveau de la dernière fenêtre terminée, en dB SPL, et `peak()` le plus fort échantillon de la même fenêtre, en valeur absolue, de 0 à 32768. Le premier appel après `begin()` attend la fin de la première fenêtre ; les suivants n'attendent jamais.
- `frequency()` enregistre 512 nouveaux échantillons, soit 32 ms de son, et renvoie la fréquence la plus forte, en hertz. Elle renvoie `NAN` quand ce son reste sous 50 dB SPL ; un argument change ce seuil, par exemple `frequency(60)`. Ce son n'est pas celui de la fenêtre de `read()` : c'est le son qui suit.

`read()` part du niveau en dBFS du signal numérique et le convertit en dB SPL avec la sensibilité donnée par la fiche technique (−26 dBFS pour 94 dB SPL) et le volume du driver. Ce résultat n'est pas étalonné : la sensibilité varie d'un microphone à l'autre, et un sonomètre pondère les fréquences comme l'oreille, ce que la classe ne fait pas.

La carte peut garder un décalage d'étalonnage. L'exemple [`calibrate_microphone`](./steami-config.md#calibrate_microphone) des exemples STEAMI_CONFIG compare le niveau mesuré à celui d'un sonomètre de référence, puis enregistre la différence dans la zone de configuration du DAPLink, sous la clé `mi`. Au premier démarrage du microphone, `begin()` lit ce décalage et l'ajoute ensuite à chaque `read()`. Sans étalonnage enregistré, `read()` donne l'estimation seule.

`setOffset(dB)` ajoute une correction fixe à `read()`, par-dessus le décalage enregistré. Elle n'est gardée qu'en mémoire, jusqu'au redémarrage de la carte. `dbfs()` donne le niveau en dBFS, sans conversion ni décalage.

Quand `begin()` échoue, `levelReady()` renvoie toujours `false` : la boucle n'écrit rien. `read()` renverrait `NAN`, et `frequency()` aussi.

<EssayerExemple id="STEAMI_BOARD/Microphone" />

## Drawing {#drawing}

**Ce qu'on observe** : l'écran affiche une galerie de formes, centrée sur la partie ronde de la carte. Un cercle gris foncé suit le bord de l'écran, et une jauge en arc de cercle, ouverte vers le bas, est remplie de vert sur sa moitié gauche. En haut, `STeaMi` s'écrit en blanc et, juste en dessous, `20°C é` en jaune. Au milieu, un rectangle bleu dans un cadre gris clair, à gauche, fait face à un disque rouge, à droite. En bas, un trait gris horizontal passe au-dessus d'un triangle jaune pointe en haut. Sur une V1c, ces formes sont en couleur ; sur une V1a ou une V1b, la même scène s'affiche en niveaux de gris, à la taille de l'écran, et la seconde ligne s'écrit `20°C e`, sans accent.

L'image ne change plus ensuite. Après la ligne de la release, par exemple `[STeaMi] Board V1c (read from the board config, revision 131)`, la console écrit toutes les deux secondes le temps mis à envoyer l'image à l'écran, en microsecondes : `show(): <durée> us`.

![Écran rond d'une V1c pendant l'exemple Drawing : à gauche, un arc vert clair, prolongé à droite par le fond gris très foncé de la jauge ; en haut, STeaMi en blanc et 20°C é en jaune ; au milieu, un rectangle bleu à gauche et un disque rouge à droite, au-dessus d'un trait gris ; en bas, un triangle jaune pointe en haut](/img/software/arduino/steami-board-screen-drawing.png)

Sur la capture, le fond gris très foncé de la jauge prolonge l'arc vert à droite.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Drawing/Drawing.ino

```

**Comment ça marche** : `SteamiDisplay screen;` crée la classe de l'écran, sans toucher au matériel. `screen.begin()` reconnaît la release, comme les autres classes, puis choisit l'écran de cette release : le GC9A01 sur une V1c (voir les [exemples GC9A01](./gc9a01.md)), le SSD1327 sur une V1a ou une V1b (voir les [exemples SSD1327](./ssd1327.md)). Il démarre l'écran avec une image en mémoire vive, sur laquelle se fait le dessin : 115 200 octets d'un seul bloc sur une V1c, 8 192 octets sur une V1a ou une V1b. C'est pourquoi l'exemple appelle `screen.begin()` au tout début de `setup()`, tant que la mémoire est encore libre.

Les coordonnées sont les pixels de l'écran : `(0, 0)` en haut à gauche, `x` vers la droite, `y` vers le bas. `centerX()`, `centerY()` et `radius()` donnent le centre et le rayon de l'écran rond : `(120, 120)` et 120 sur une V1c, `(64, 64)` et 64 sur une V1a ou une V1b. Le programme place chaque forme à partir du centre, avec des fractions du rayon `r` : le même code dessine la même scène sur les deux écrans. `s` vaut 2 sur l'écran de 240 pixels et 1 sur celui de 128 pixels : il ne règle que la jauge : son épaisseur (6 × s) et son écart au bord de l'écran (4 × s). Le texte, lui, garde la taille de la police de l'écran : des caractères de 8 pixels de large et 16 de haut sur une V1c (la police Spleen), de 8 × 8 pixels sur une V1a ou une V1b. `textWidth()` donne la largeur d'un texte en pixels, en comptant les caractères et non les octets : `°` et `é` occupent deux octets chacun en UTF-8, mais un seul caractère. Le programme s'en sert pour centrer les deux textes. `textHeight()` donne la hauteur d'une ligne, 16 pixels sur une V1c et 8 sur une V1a ou une V1b : la seconde ligne commence une ligne et demie sous la première. Sur une V1c, `é` est dessiné avec son accent ; sur une V1a ou une V1b, la police n'a pas de lettres accentuées et `é` s'affiche `e`. `°` a son propre dessin sur les deux écrans.

Les fonctions de dessin :

- `clear()` remplit l'image de noir.
- `circle(x, y, rayon, couleur)` trace un cercle ; avec `true` en dernier argument, un disque plein.
- `rect(x, y, w, h, couleur)` trace le contour d'un rectangle de `w` pixels de large et `h` de haut, dont le coin en haut à gauche est `(x, y)` ; avec `true`, un rectangle plein.
- `triangle(x0, y0, x1, y1, x2, y2, couleur, true)` remplit le triangle de ces trois sommets.
- `line(x1, y1, x2, y2, couleur)` trace un segment.
- `arc(x, y, rayon, début, étendue, couleur, épaisseur)` trace un morceau d'anneau. Les angles sont en degrés : 0 en haut, comme midi sur une montre, en tournant dans le sens des aiguilles. `rayon` est le bord extérieur, et l'épaisseur va vers l'intérieur. La jauge part de 225°, en bas à gauche : le fond, gris très foncé, s'étend sur 270° jusqu'en bas à droite ; le vert, sur 135°, s'arrête en haut.
- `text(texte, x, y, couleur)` écrit un texte dont le coin en haut à gauche du premier caractère est `(x, y)`. Un dernier argument facultatif, l'échelle (1 par défaut), l'agrandit autant de fois.
- `textHeight()` renvoie la hauteur d'une ligne de texte en pixels : 8 fois l'échelle sur l'écran de 128 pixels, 16 fois sur celui de 240. Pour empiler des lignes, elle remplace une hauteur écrite en dur, qui ne serait juste que sur un des deux écrans.

Ce qui dépasse de l'écran est coupé, sans erreur. Les couleurs sont des constantes `SteamiRgb` : `STEAMI_WHITE`, `STEAMI_GREEN`, `STEAMI_RED`… Sur une V1c, elles s'affichent telles quelles. Sur une V1a ou une V1b, chacune devient l'un des 16 niveaux de gris, d'après sa luminosité : le jaune et le vert, clairs, ressortent plus que le rouge et le bleu.

Comme avec les drivers des écrans, le dessin se fait dans l'image en mémoire, et rien n'apparaît avant `show()`, qui l'envoie en entier. `setup()` dessine la scène une seule fois ; `loop()` renvoie la même image toutes les deux secondes, seulement pour mesurer `show()` avec `micros()`. L'envoi prend au moins 58 ms environ sur une V1c et 8,2 ms environ sur une V1a ou une V1b, dont l'image est 14 fois plus petite.

Si `begin()` échoue, la bibliothèque écrit un message codé, puis l'exemple écrit `No screen:` suivi du texte de `error()`, et plus rien ensuite. Quand la release reste inconnue (message `E01`), le message est `[STeaMi] SteamiDisplay: cannot tell if this board is a V1a/V1b or a V1c. Add #define STEAMI_BOARD_V1C (or V1B) before #include <STeaMi.h>. (E30)`, puis `No screen: unknown board` : forcer la release (voir [Forcer la release](../carte.md#forcer-la-release)). Quand l'image de la V1c ne trouve pas 115 200 octets d'un seul bloc, le message est `E31`, puis `No screen: no memory`. Dans les deux cas, `loop()` teste `isAvailable()` et ne fait rien.

Cet exemple marche sur les trois releases. Les exemples GC9A01 et SSD1327, eux, appellent directement le driver de leur écran et ne marchent que sur leur release.

<EssayerExemple id="STEAMI_BOARD/Drawing" />

## ScreenTemperature {#screentemperature}

**Ce qu'on observe** : l'écran affiche `Temperature` en gris en haut, la température en grands chiffres blancs au centre, par exemple `21.6`, avec `°C` en gris clair juste en dessous, et le nom du capteur en gris foncé en bas : `BME280` sur une V1c. L'image est refaite deux fois par seconde. Sur une V1a ou une V1b, la même disposition s'affiche en niveaux de gris sur l'écran de 128 pixels, avec `WSEN-HIDS` en bas.

L'exemple n'écrit rien dans la console. Seule la bibliothèque y écrit la ligne de la release, par exemple `[STeaMi] Board V1c (read from the board config, revision 131)`, puis un message codé si l'écran ou le capteur manque.

![Écran rond d'une V1c pendant l'exemple ScreenTemperature : Temperature en gris en haut, 27.0 en grands chiffres blancs au centre, °C juste en dessous et BME280 en gris foncé en bas](/img/software/arduino/steami-board-screen-temperature.png)

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/ScreenTemperature/ScreenTemperature.ino

```

**Comment ça marche** : `SteamiScreen` est une `SteamiDisplay` : `begin()`, `clear()`, `show()` et les fonctions de dessin de [Drawing](#drawing) s'utilisent de la même façon, et `screen.begin()` vient aussi au tout début de `setup()`, tant que la mémoire est encore libre (voir [Drawing](#drawing)). La classe ajoute des fonctions de mise en page, qui calculent elles-mêmes leur place sur l'écran rond : le programme ne donne aucune coordonnée. Chaque tour de `loop()` refait toute l'image : `clear()` la remplit de noir, les fonctions dessinent dans l'ordre des appels, puis `show()` l'envoie à l'écran.

- `title("Temperature")` écrit une ligne centrée en haut de l'écran, en gris (`STEAMI_GRAY`) par défaut.
- `value(temperature.read(), "°C")` écrit la valeur au centre de l'écran, en blanc, et son unité centrée en dessous, en gris clair. Un nombre à virgule (`float`) s'écrit avec un chiffre après le point, comme `27.2` ; `screen.setDecimals(2)` en donne deux, et 4 au plus. `NAN`, que `read()` renvoie quand la mesure manque, s'écrit `--`.
- `subtitle(temperature.chip())` écrit le nom du composant en bas, en gris foncé (`STEAMI_DARK`) par défaut.

Les positions et les marges sont données pour l'écran de 128 pixels, puis agrandies dans le rapport 240/128 sur une V1c, où les caractères sont deux fois plus hauts : 8 × 8 pixels pour le titre, l'unité et le sous-titre sur une V1a ou une V1b, 8 pixels de large et 16 de haut sur une V1c, dans la police Spleen. Les chiffres de la valeur sont encore deux fois plus grands : 16 × 16 pixels sur l'écran de 128, 16 × 32 en gras sur celui de 240. Le même programme donne ainsi la même image sur les deux écrans. Aucun texte ne sort du cercle : une valeur trop large passe à des chiffres plus petits, et un texte qui ne tient toujours pas est coupé, sans points de suspension.

Si le capteur ne répond pas, la console reçoit un message de `SteamiTemperature` : `E11` quand la release vient de la zone de configuration ou d'un `#define` (le cas habituel), `E10` sinon (voir [Les messages](../carte.md#les-messages)). L'écran affiche `--` à la place de la valeur, sans nom en bas : `chip()` renvoie alors un texte vide, que `subtitle()` n'écrit pas. Si l'écran ne démarre pas, `screen.begin()` écrit les messages `E30` ou `E31` décrits dans [Drawing](#drawing), avec `SteamiScreen` à la place de `SteamiDisplay`, par exemple `[STeaMi] SteamiScreen: not enough RAM for the colour screen (115200 bytes in one block). Call screen.begin() first in setup(). (E31)`. L'exemple ne teste pas ce que renvoie `begin()` : après un échec, les fonctions de l'écran ne font rien et la boucle continue sans rien afficher.

<EssayerExemple id="STEAMI_BOARD/ScreenTemperature" />

## ScreenHelloWorld {#screenhelloworld}

**Ce qu'on observe** : le plus petit exemple de l'écran. `HELLO` s'écrit en gris en haut, un compteur en grands chiffres blancs au centre, sous le petit mot `Demo` en gris, et deux lignes en gris foncé en bas : `screen`, puis `Hello world`. Le compteur part de `0` et augmente de 1 environ chaque seconde, un peu moins vite en réalité : la pause d'une seconde s'ajoute au temps de dessiner l'image et de l'envoyer à l'écran. Un appui sur le bouton Reset le fait repartir de `0`. Sur une V1a ou une V1b, la même disposition s'affiche en niveaux de gris sur l'écran de 128 pixels.

L'exemple n'utilise aucun capteur et n'écrit rien dans la console. Comme pour [ScreenTemperature](#screentemperature), seule la bibliothèque y écrit la ligne de la release, puis le message `E30` ou `E31` de `SteamiScreen` si l'écran ne démarre pas.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/ScreenHelloWorld/ScreenHelloWorld.ino

```

**Comment ça marche** : c'est la version Arduino de l'exemple MicroPython [hello_world.py](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/steami_screen/examples/hello_world.py) (voir [Titre, valeur et barre](/docs/software/micropython/ecran/widgets/titre-valeur-barre) côté MicroPython). Chaque tour de `loop()` suit les étapes décrites dans [ScreenTemperature](#screentemperature) : `clear()`, les fonctions de mise en page, puis `show()`. `screen.begin()` vient au tout début de `setup()`, tant que la mémoire est encore libre, et `Serial.begin(115200)` ouvre la console où `SteamiScreen` écrit ses messages.

- `title("HELLO")` écrit le titre en haut, en gris (`STEAMI_GRAY`) par défaut.
- `subtitle("screen", "Hello world")` écrit deux lignes centrées en bas, dans l'ordre des arguments, en gris foncé (`STEAMI_DARK`) par défaut.
- `value(counter, nullptr, SteamiAt::CENTER, "Demo")` écrit le compteur au centre. L'étiquette est le quatrième argument : le programme donne donc aussi l'unité, `nullptr` pour aucune, et la position, `CENTER`, comme [ScreenBattery](#screenbattery) pour le décalage vertical. L'étiquette s'écrit au-dessus de la valeur, en petites lettres grises, comme `TEMP` et `HUM` dans [ScreenComfort](#screencomfort). En MicroPython, `screen.value(counter, label="Demo")` nomme l'argument et laisse les autres à leur valeur par défaut.
- `counter` est un `unsigned long`. `value()` accepte les entiers, signés ou non, les nombres à virgule et les textes : un entier s'écrit sans décimale.

<EssayerExemple id="STEAMI_BOARD/ScreenHelloWorld" />

## ScreenBattery {#screenbattery}

**Ce qu'on observe** : l'écran affiche `Battery` en haut, puis la charge de la batterie en grands chiffres, par exemple `100`, avec `%` en dessous, et une barre horizontale remplie de vert depuis la gauche, en proportion de la charge. En bas, deux lignes en gris foncé : la tension en millivolts, par exemple `4164 mV`, et `BQ27441`, le nom de la jauge. L'image est refaite chaque seconde. Sur une V1a ou une V1b, la même disposition s'affiche en niveaux de gris sur l'écran de 128 pixels, la partie remplie de la barre en gris clair.

Comme pour [ScreenTemperature](#screentemperature), la console ne reçoit que les lignes de la bibliothèque. Sans batterie, la jauge ne répond pas : la console écrit le message `E10` de `SteamiBattery` (voir [Battery](#battery)), et l'écran affiche `0`, une barre vide, dont seul le fond gris très foncé apparaît, et `--` à la place de la tension. Brancher la batterie, puis appuyer sur le bouton Reset.

![Écran rond d'une V1c pendant l'exemple ScreenBattery : Battery en haut, 100 en grands chiffres blancs, % en dessous, une barre verte pleine sur toute sa largeur, puis 4170 mV et BQ27441 en gris foncé en bas](/img/software/arduino/steami-board-screen-battery.png)

**Matériel** : une batterie branchée sur la carte.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/ScreenBattery/ScreenBattery.ino

```

**Comment ça marche** : `percent()` renvoie un nombre entier, de 0 à 100 : `value()` l'écrit sans décimale. Sans jauge, il vaut 0, d'où le `0` à l'écran, et non `--`. `voltage()` renvoie la tension en volts, ou `NAN` sans jauge. Le programme prépare lui-même le texte de la première ligne du bas dans `volts` : `snprintf` y écrit la tension arrondie en millivolts, suivie de `mV`, et le texte reste `--` quand la tension vaut `NAN`.

- `value(battery.percent(), "%", SteamiAt::CENTER, nullptr, STEAMI_WHITE, 2, -12)` précise tous les arguments, parce que le décalage vertical vient en dernier : la position (`CENTER`, le centre), l'étiquette (`nullptr` : aucune), la couleur, la taille (2, celle par défaut) et le décalage vertical. Ce décalage, `-12`, remonte la valeur de 12 pixels sur l'écran de 128 pixels, et de 22 sur celui de 240 : comme les positions, il se compte en pixels de l'écran de 128.
- `bar(battery.percent(), 100, -12, STEAMI_GREEN)` trace une barre horizontale centrée, sous le centre de l'écran et remontée du même décalage : 88 × 8 pixels sur l'écran de 128, 165 × 15 sur celui de 240. Son fond est gris très foncé (`STEAMI_GRID_DARK`) ; la partie remplie, en vert, part de la gauche et couvre la fraction `v / maxV` de la largeur, ici la charge sur 100. Une valeur hors de l'intervalle de 0 à `maxV` est ramenée à la borne la plus proche, et `NAN` laisse la barre vide. Sur l'écran en niveaux de gris, la partie remplie est éclaircie au besoin pour rester au moins 4 niveaux au-dessus du fond.
- `subtitle(volts, "BQ27441")` écrit deux lignes centrées en bas ; `subtitle()` en accepte trois au plus. `BQ27441` est un texte fixe du programme : il reste affiché même sans jauge.

Comme tout appel de lecture, chaque `percent()` interroge la jauge : le nombre et la barre viennent de deux lectures successives.

<EssayerExemple id="STEAMI_BOARD/ScreenBattery" />

## ScreenComfort {#screencomfort}

**Ce qu'on observe** : l'écran affiche `Comfort` en haut, puis deux valeurs côte à côte, de part et d'autre d'un trait vertical gris foncé : à gauche, la température, par exemple `21.5`, sous le petit mot `TEMP` et au-dessus de `°C` ; à droite, l'humidité, par exemple `30.6`, sous `HUM` et au-dessus de `%`. En bas, deux lignes en vert : `Comfortable` quand la température est entre 19 et 24 °C et l'humidité entre 40 et 60 %, `Uncomfortable` sinon, puis le nom du capteur d'humidité, `BME280` sur une V1c. L'image est refaite chaque seconde. Sur une V1a ou une V1b, la même disposition s'affiche en niveaux de gris sur l'écran de 128 pixels, avec `WSEN-HIDS` en bas.

La console ne reçoit que les lignes de la bibliothèque. Si un capteur ne répond pas, elle reçoit le message `E11` ou `E10` de sa classe, selon d'où vient la release, comme pour [ScreenTemperature](#screentemperature), et l'écran affiche `--` à la place de sa valeur et `Uncomfortable` ; sans capteur d'humidité, le nom du capteur n'apparaît pas.

![Écran rond d'une V1c pendant l'exemple ScreenComfort : Comfort en haut ; à gauche d'un trait vertical, TEMP, 26.9 et °C ; à droite, HUM, 24.8 et % ; en bas, Uncomfortable et BME280 en vert](/img/software/arduino/steami-board-screen-comfort.png)

Sur la capture, l'humidité de 24,8 % est sous 40 % : l'écran affiche `Uncomfortable`.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/ScreenComfort/ScreenComfort.ino

```

**Comment ça marche** : le programme lit une seule fois la température et l'humidité à chaque tour, dans `t` et `h` : l'écran et le test du confort utilisent les mêmes mesures. Ce test vaut `false` quand une mesure manque, car toute comparaison avec `NAN` est fausse : l'écran affiche alors `Uncomfortable`.

- `vline(x, y, h, couleur)` est une fonction de dessin de `SteamiDisplay` : elle trace un trait vertical de `h` pixels, de `(x, y)` vers le bas. Ici, le trait est sur la colonne du centre, part d'un demi-rayon au-dessus du centre et mesure un rayon : il est centré, et calculé à partir de `centerX()`, `centerY()` et `radius()` comme les formes de [Drawing](#drawing).
- `value(t, "°C", SteamiAt::W, "TEMP")` place la température à gauche (`W`, ouest) et `value(h, "%", SteamiAt::E, "HUM")` l'humidité à droite (`E`, est). Chacune reste dans sa moitié de l'écran, avec son étiquette au-dessus, en petites lettres grises de 5 × 7 pixels (6 × 12 sur l'écran de 240), et son unité en dessous.
- À gauche et à droite, toute valeur qui n'est pas plus large que `88.8` (trois chiffres ou signes et un point) reçoit la même taille de chiffres : 16 pixels de haut sur l'écran de 128 et 32 sur celui de 240, comme au centre. Les deux valeurs côte à côte ont donc la même taille. Une valeur plus large passe à des chiffres plus petits.
- `subtitle(..., humidity.chip(), STEAMI_GREEN)` écrit les deux lignes du bas en vert : la couleur, en dernier argument, vaut pour toutes les lignes, si bien que `Uncomfortable` s'écrit aussi en vert. Plus la ligne la plus longue est large, plus le bloc part haut, pour que chaque ligne tienne dans le cercle : avec `Uncomfortable`, plus long, il est plus haut qu'avec `Comfortable`.

`SteamiAt` nomme neuf positions : le centre, `CENTER`, et les huit points cardinaux `N`, `NE`, `E`, `SE`, `S`, `SW`, `W` et `NW`, le nord étant en haut de l'écran. `value()` et `text(texte, position)` les acceptent ; `title()` écrit au nord, et `subtitle()` part du sud.

<EssayerExemple id="STEAMI_BOARD/ScreenComfort" />

## ScreenGauge {#screengauge}

**Ce qu'on observe** : un anneau gris foncé, ouvert en bas, suit le bord de l'écran. Il se remplit de gris clair depuis le bas à gauche, dans le sens des aiguilles d'une montre, en proportion de la distance mesurée devant la carte : vide à 0 mm, plein à 500 mm et au-delà. `0` et `500` s'écrivent en petits chiffres gris aux deux bouts de l'anneau. À l'intérieur, `Distance` en haut, la distance en grands chiffres blancs, par exemple `103`, avec `mm` en dessous, et `VL53L1X ToF` en gris foncé en bas. L'image est refaite plusieurs fois par seconde : une main qui s'approche du capteur, sur le bord de la partie ronde à droite de l'écran, vide l'anneau ; en s'éloignant, elle le remplit. Sur une V1a ou une V1b, la même disposition s'affiche en niveaux de gris sur l'écran de 128 pixels.

La console ne reçoit que les lignes de la bibliothèque. Si le capteur ne répond pas, elle reçoit le message `E10` de `SteamiDistance` ; `read()` renvoie alors `-1` : l'anneau reste vide et l'écran affiche `-1` et `mm`.

![Écran rond d'une V1c pendant l'exemple ScreenGauge : un anneau gris foncé ouvert en bas, rempli de gris clair sur son premier cinquième depuis le bas à gauche, 0 et 500 aux deux bouts ; Distance en haut, 105 en grands chiffres blancs, mm en dessous et VL53L1X ToF en gris foncé en bas](/img/software/arduino/steami-board-screen-gauge.png)

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/ScreenGauge/ScreenGauge.ino

```

**Comment ça marche** : à chaque tour, le programme lit une seule fois la distance, dans `d` : la jauge et le nombre viennent de la même mesure. L'ordre des appels compte, car un dessin passe par-dessus ceux qui le précèdent : la jauge vient juste après `clear()`, et le texte s'écrit ensuite par-dessus l'anneau.

- `gauge(d, 0, 500)` trace l'anneau de 270° et écrit ses deux bornes, `0` et `500`. Le fond de l'anneau est gris foncé (`STEAMI_DARK`) ; la partie remplie, gris clair (`STEAMI_LIGHT`) par défaut, couvre la fraction `(d − 0) / (500 − 0)` de l'anneau, ramenée entre 0 et 1. `NAN` laisse l'anneau vide. Un quatrième argument facultatif change la couleur du remplissage, comme le bleu de [WeatherStation](#weatherstation) ; avec une borne basse plus grande que la borne haute, l'anneau se remplit quand la valeur baisse.
- `gauge()` n'écrit ni la valeur ni son unité : `value(d, "mm")` s'en charge, comme dans [ScreenTemperature](#screentemperature). `d` est un entier : il s'écrit sans décimale.
- `title()` et `subtitle()` écrivent le haut et le bas de l'écran, à l'intérieur de l'anneau.

L'anneau fait 7 pixels d'épaisseur sur l'écran de 128 et 13 sur celui de 240. Sur l'écran en niveaux de gris, la partie remplie est éclaircie au besoin pour rester au moins 4 niveaux au-dessus du fond, comme pour `bar()`.

<EssayerExemple id="STEAMI_BOARD/ScreenGauge" />

## ScreenCompass {#screencompass}

**Ce qu'on observe** : une rose des vents remplit l'écran : deux cercles gris foncé, huit graduations et les lettres `N`, en blanc, `E`, `S` et `W`, en gris. Une aiguille la traverse : sa moitié nord, en gris clair, pointe vers `N`, l'autre moitié est gris foncé. Toute la rose tourne pour que `N` et l'aiguille montrent le nord, et les lettres restent droites. Tenir la carte à plat, écran vers le haut, puis la tourner lentement : la rose tourne dans l'autre sens, et `N` garde la direction du nord. Quand le haut de l'écran (le bord de la carte qui porte, au dos, le connecteur USB) pointe vers le nord, `N` est en haut ; quand il pointe vers l'est, `N` est à gauche. Sur une V1a ou une V1b, la même rose s'affiche en niveaux de gris sur l'écran de 128 pixels.

La console ne reçoit que les lignes de la bibliothèque. Si le magnétomètre ne répond pas, elle reçoit le message `E10` de `SteamiCompass`, et l'écran affiche la rose avec `N` en haut, sans aiguille.

![Écran rond d'une V1c pendant l'exemple ScreenCompass : une rose des vents à deux cercles et huit graduations, N en blanc à gauche, E en haut, S à droite et W en bas ; la moitié claire de l'aiguille pointe vers N, l'autre moitié, grise, vers S](/img/software/arduino/steami-board-screen-compass.png)

Sur la capture, le haut de l'écran pointe vers l'est : `N` est à gauche.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/ScreenCompass/ScreenCompass.ino

```

**Comment ça marche** : `compass.heading()` donne le cap de la carte, comme dans l'exemple [Compass](#compass) : la direction vers laquelle pointe le haut de l'écran, en degrés comptés depuis le nord magnétique, dans le sens des aiguilles d'une montre. `compass(cap)` dessine la rose tournée de ce cap, arrondi au degré, dans l'autre sens : à 90°, le nord est à gauche. `NAN`, que `heading()` renvoie quand le capteur manque, dessine la rose à 0°, sans aiguille. Un second argument facultatif change la couleur de la moitié nord de l'aiguille, gris clair (`STEAMI_LIGHT`) par défaut. La boucle refait l'image toutes les 50 ms, plus le temps de `show()` : l'aiguille suit la carte sans à-coups.

Le cap n'est juste qu'avec un magnétomètre calibré : sinon, le champ propre de la carte s'ajoute au champ terrestre et fausse la direction. Cet exemple ne lit pas le bouton MENU et ne calibre rien : il applique seulement la calibration `cm` de la zone de configuration de la carte, quand elle existe (voir [Calibrations](../carte.md#calibrations)). La calibration faite avec MENU dans l'exemple [Compass](#compass) reste en mémoire vive : elle se perd au redémarrage, donc aussi quand un autre programme est téléversé. Le cap ne tient pas compte de l'inclinaison : une carte penchée donne un cap faux.

<EssayerExemple id="STEAMI_BOARD/ScreenCompass" />

## ScreenWatch {#screenwatch}

**Ce qu'on observe** : une montre à aiguilles. Le cadran gris foncé porte douze graduations, plus longues à 12, 3, 6 et 9, et ces quatre chiffres en blanc. Les aiguilles des heures et des minutes sont gris clair, la trotteuse, plus fine, est grise. Au démarrage, la montre indique 10:10:30, puis la trotteuse avance d'un cran chaque seconde ; l'image est refaite deux fois par seconde. Un appui sur le bouton Reset la fait repartir de 10:10:30. Sur une V1a ou une V1b, la même montre s'affiche en niveaux de gris sur l'écran de 128 pixels.

La console ne reçoit que les lignes de la bibliothèque : l'exemple n'utilise aucun capteur.

![Écran rond d'une V1c pendant l'exemple ScreenWatch : un cadran à douze graduations avec les chiffres 12, 3, 6 et 9, les aiguilles des heures et des minutes en gris clair vers 10 h 10 et une trotteuse grise vers le bas à gauche](/img/software/arduino/steami-board-screen-watch.png)

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/ScreenWatch/ScreenWatch.ino

```

**Comment ça marche** : la carte n'a pas d'horloge qui garde l'heure. L'heure de départ est écrite dans le programme, en secondes depuis minuit : `START` vaut `10 * 3600 + 10 * 60 + 30`, soit 10:10:30. `millis()` compte les millisecondes depuis le démarrage de la carte : `START + millis() / 1000` donne l'heure actuelle en secondes depuis minuit, que la boucle découpe en heures (`(s / 3600) % 24`), minutes (`(s / 60) % 60`) et secondes (`s % 60`). Le bouton **Essayer sur la carte**, au-dessus du code, envoie le programme tel quel, qui part toujours de 10:10:30. Pour une montre à l'heure, ouvrir l'exemple dans l'Arduino IDE (**Fichier → Exemples → STeaMi → STEAMI_BOARD → ScreenWatch**), remplacer `10`, `10` et `30` dans `START` par l'heure à laquelle la carte démarrera, téléverser le programme, puis appuyer sur le bouton Reset à cette heure-là.

`watch(h, m, s)` dessine le cadran et les trois aiguilles. L'aiguille des heures avance avec les minutes, et celle des minutes avec les secondes, de degré en degré : à 10:30, l'aiguille des heures est à mi-chemin entre 10 et 11. Les heures vont de 0 à 23, les minutes et les secondes de 0 à 59 ; une valeur plus grande donne l'angle correspondant, si bien que `watch(25, 0, 0)` montre 1 h. Un quatrième argument facultatif change la couleur des aiguilles des heures et des minutes, gris clair (`STEAMI_LIGHT`) par défaut.

<EssayerExemple id="STEAMI_BOARD/ScreenWatch" />

## ScreenFaces {#screenfaces}

**Ce qu'on observe** : les sept visages intégrés défilent, un par seconde, seuls sur l'écran, en pixel art jaune : `HAPPY` (souriant), `SAD` (triste), `SURPRISED` (surpris), `SLEEPING` (endormi), `ANGRY` (en colère), `LOVE` (un cœur) et `SKULL` (une tête de mort). Le premier tour les montre en grand, au centre ; le tour suivant, plus petits et un peu remontés ; puis les tours alternent. La console écrit le visage affiché et sa taille, par exemple `Showing face: HAPPY Compact: False`. Sur une V1a ou une V1b, les visages s'affichent en niveaux de gris sur l'écran de 128 pixels. C'est le même programme que l'exemple MicroPython [face_gallery.py](../../micropython/exemples/steami-screen.md#screenfaces), avec les mêmes lignes dans la console.

<ReleaseTabs>
<Release releases="v1c">

<video src="/img/software/arduino/screen-faces-v1c.webm" autoPlay loop muted playsInline width="360" aria-label="Vidéo de la V1c pendant le programme : l'écran rond montre les sept visages jaunes l'un après l'autre, souriant, triste, surpris, endormi, en colère, un cœur et une tête de mort, d'abord en grand, puis en plus petit">
Vidéo de la V1c pendant le programme : l'écran rond montre les sept visages jaunes l'un après l'autre, souriant, triste, surpris, endormi, en colère, un cœur et une tête de mort, d'abord en grand, puis en plus petit.
</video>

</Release>
</ReleaseTabs>

![Les sept visages de l'exemple ScreenFaces, capturés l'un après l'autre sur l'écran d'une V1c, de gauche à droite : souriant, triste, surpris à la bouche ronde, endormi aux yeux en traits, en colère aux sourcils froncés, un cœur et une tête de mort](/img/software/arduino/steami-board-screen-faces-seven.png)

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/ScreenFaces/ScreenFaces.ino

```

**Comment ça marche** : `FACES` liste les sept visages, dans l'ordre de `SteamiFace`, et `LABELS` le texte écrit dans la console pour chacun. `compact` change de valeur au début de chaque tour de la liste : il vaut `true` avant le premier tour, donc `false` pendant ce tour.

- `face(FACES[i], compact)` dessine l'un des sept visages intégrés, centré : une grille de 8 × 8 carrés pleins, de 11 pixels de côté sur l'écran de 128 et de 20 sur celui de 240. Il est jaune par défaut, comme les yeux affichés au démarrage ; `face(SteamiFace::HAPPY, STEAMI_GREEN)` le dessine en vert.
- Avec `compact` à `true`, les carrés font 8 pixels de côté (15 sur l'écran de 240), et le visage est remonté d'un demi-carré, pour laisser de la place à un titre et à un sous-titre, que cet exemple n'écrit pas.
- `face(dessin)` dessine un visage personnel : un tableau de 8 octets, un par ligne de haut en bas, dont chaque bit allume un carré, le bit de poids fort (`0x80`) à gauche. Par exemple, `{0x00, 0x24, 0x24, 0x00, 0x00, 0x42, 0x3C, 0x00}` est le visage souriant.

<EssayerExemple id="STEAMI_BOARD/ScreenFaces" />

## ScreenScroll {#screenscroll}

**Ce qu'on observe** : un texte blanc traverse l'écran de droite à gauche, sur la ligne du milieu, comme avec `display.scroll()` de la micro:bit. Le premier, `Hello STeaMi, this text scrolls across the screen`, dure environ 25 secondes sur une V1c et 21 secondes sur une V1a ou une V1b. Après une pause d'une demi-seconde, `Faster, in green` passe plus vite et en vert, en 5 secondes environ sur une V1c et 4 sur une V1a ou une V1b. Puis `loop()` recommence. Sur une V1a ou une V1b, le vert devient un gris. C'est le même programme que l'exemple MicroPython [scroll_text.py](../../micropython/exemples/steami-screen.md#screenscroll), avec les mêmes durées.

Les vidéos montrent le même défilement avec un texte plus court, `Hello STeaMi`, pour rester légères.

<ReleaseTabs>
<Release releases="v1a v1b">

<video src="/img/software/arduino/screen-scroll-v1b.webm" autoPlay loop muted playsInline width="360" aria-label="Vidéo de la V1b pendant le programme : le texte Hello STeaMi, en blanc, traverse l'écran rond de droite à gauche sur la ligne du milieu">
Vidéo de la V1b pendant le programme : le texte Hello STeaMi, en blanc, traverse l'écran rond de droite à gauche sur la ligne du milieu.
</video>

</Release>
<Release releases="v1c">

<video src="/img/software/arduino/screen-scroll-v1c.webm" autoPlay loop muted playsInline width="360" aria-label="Vidéo de la V1c pendant le programme : le texte Hello STeaMi, en blanc, traverse l'écran rond de droite à gauche sur la ligne du milieu">
Vidéo de la V1c pendant le programme : le texte Hello STeaMi, en blanc, traverse l'écran rond de droite à gauche sur la ligne du milieu.
</video>

</Release>
</ReleaseTabs>

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/ScreenScroll/ScreenScroll.ino

```

**Comment ça marche** : `screen.begin()` vient en premier dans `setup()` : l'image de la V1c occupe 115 200 octets d'un seul bloc de mémoire, plus facile à obtenir tant que le tas est vide. `loop()` appelle `scroll()` deux fois, avec une pause de 500 ms entre les deux.

- `scroll(texte)` fait défiler une ligne de la droite vers la gauche et ne rend la main qu'une fois le dernier caractère sorti de l'écran. Le texte est écrit comme avec `text(texte, x, y)` à l'échelle 1, à 8 pixels par caractère, sur les lignes du milieu de l'écran : 8 lignes de haut sur une V1a ou une V1b, 16 sur une V1c.
- Le texte avance de 2 pixels par image, et une image dure `delayMs` millisecondes, 80 par défaut. Un texte de n caractères demande donc (largeur + 8 × n) / 2 images, avec une pause après chacune sauf la dernière : `scroll("Faster, in green", 30, SteamiRgb(0, 255, 0))` passe à 30 ms.
- Le dernier argument, `SteamiRgb`, change la couleur du texte, blanche (`STEAMI_WHITE`) par défaut. Sans délai à donner, `scroll(texte, couleur)` suffit.
- Chaque image n'envoie à l'écran que les lignes de la bande du texte. La bande est effacée en noir à chaque image et reste noire à la fin, le reste de l'écran est conservé : `scroll()` convient donc à un fond noir. Un texte vide ne dessine rien.

<EssayerExemple id="STEAMI_BOARD/ScreenScroll" />

## ScreenGraph {#screengraph}

**Ce qu'on observe** : sur une V1c, `Pressure` en haut, puis la dernière pression mesurée en hectopascals, sans décimale, par exemple `997`, en blanc. En dessous, un cadre : un axe vertical à gauche, un axe horizontal en bas, `1050` en haut et `950` en bas, en petits chiffres gris foncé à l'intérieur du cadre, et une ligne pointillée au milieu, à 1000 hPa. La courbe, en gris clair, relie les 20 dernières mesures, une par seconde : la plus ancienne à gauche, la plus récente à droite. Elle avance donc vers la gauche, et montre les 20 dernières secondes. En bas, `BME280` et `20s window` (fenêtre de 20 secondes) en gris foncé. Au démarrage, avant que 20 mesures soient gardées, la courbe s'étale déjà sur toute la largeur du cadre, avec des points plus espacés.

La pression ne change presque pas en 20 secondes : la courbe reste plate, comme sur la capture. Sur une V1a ou une V1b, l'exemple trace à la place la lumière reçue par l'APDS-9960, de 0 à 1000, avec `Light` en haut et `APDS-9960` en bas, sur l'écran de 128 pixels en niveaux de gris : masquer le capteur avec la main fait plonger la courbe. Ce nombre brut n'est pas une valeur en lux (voir [Light](#light)).

La console ne reçoit que les lignes de la bibliothèque. Sur une V1c, il n'y a pas de message `E20` : l'exemple ne cherche pas le capteur de lumière sur une carte qui n'en a pas. Si le capteur de lumière d'une V1a ou d'une V1b ne répond pas au démarrage, l'exemple trace la pression. Si aucun capteur ne répond, chaque mesure vaut `NAN` : la courbe a un trou à sa place, l'écran affiche `--` à la place de la dernière valeur, et aucun nom de capteur en bas.

![Écran rond d'une V1c pendant l'exemple ScreenGraph : Pressure en haut, 1000 en blanc, un cadre avec 1050 en haut à gauche et 950 en bas à gauche, une courbe plate en gris clair au milieu, puis BME280 et 20s window en gris foncé en bas](/img/software/arduino/steami-board-screen-graph.png)

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/ScreenGraph/ScreenGraph.ino

```

**Comment ça marche** : `Steami.has(SteamiFunction::LIGHT)` dit si la release de la carte a un capteur de lumière, sans écrire de message (voir [Quand une fonction manque](../carte.md#quand-une-fonction-manque)). Sur une V1c, il vaut `false`, et `&&` n'appelle pas `light.begin()` : `hasLight` vaut `false`, et le programme lit la pression. Sur une V1a ou une V1b, `hasLight` vaut ce que renvoie `light.begin()`.

- `SteamiHistory<20> history;` garde les 20 dernières mesures dans la mémoire du programme, sans allocation dynamique : 4 octets par valeur, plus 4. `add(v)` ajoute la mesure la plus récente ; une fois 20 valeurs gardées, chaque ajout fait oublier la plus ancienne. Un `NAN` est gardé, et laisse un trou dans la courbe. La classe donne aussi `size()`, le nombre de valeurs gardées, `last()`, la plus récente, `history[0]`, la plus ancienne, et `clear()`, qui vide l'historique.
- `graph(history, 950, 1050)` dessine tout le reste du graphe : la partie entière de la dernière valeur au-dessus du cadre, les deux bornes à l'intérieur, la ligne pointillée du milieu, les axes et la courbe. Il ne faut pas y ajouter de `value()`, qui écrirait la valeur une seconde fois. Une valeur hors des bornes reste sur le bord du cadre : une lumière au-dessus de 1000 reste en haut. Avec moins de 2 mesures, le cadre s'affiche sans courbe.
- Un quatrième argument facultatif change la couleur de la courbe, gris clair (`STEAMI_LIGHT`) par défaut, comme le rouge de [WeatherStation](#weatherstation). `graph(tableau, n, min, max)` trace de la même façon les `n` valeurs d'un tableau de `float`, la plus ancienne en premier.
- `subtitle(..., "20s window")` écrit deux lignes en bas : le nom du capteur, puis la durée que montre la courbe.

<EssayerExemple id="STEAMI_BOARD/ScreenGraph" />

## ScreenMenu {#screenmenu}

**Ce qu'on observe** : `Menu` en haut, puis six éléments centrés, un par ligne, en gris : `Temperature`, `Humidity`, `Distance`, `Light`, `Battery` et `Proximity`. L'élément sélectionné s'écrit en blanc, précédé de `>`, sur une barre gris foncé dont les deux bouts suivent le cercle de l'écran. Au démarrage, c'est `Temperature`. Le bouton DOWN du D-PAD descend la barre d'un élément, UP la remonte. La liste boucle : DOWN sur `Proximity` revient à `Temperature`, UP sur `Temperature` passe à `Proximity`. D'après le code de la bibliothèque, un appui bref suffit : fait pendant le dessin d'une image, il est retrouvé à la lecture suivante, par le registre de capture de l'extenseur. En revanche, deux appuis sur les flèches pendant une image, même sur deux flèches différentes, n'en donnent qu'un : l'extenseur ne garde que le premier changement, et la barre ne bouge que d'un élément, dans le sens de la première flèche (voir [Les appuis brefs entre deux appels](../io/boutons.md#les-appuis-brefs-entre-deux-appels)).

Aucun bouton ne valide le choix : l'exemple montre seulement le déplacement de la sélection. Sur une V1a ou une V1b, l'écran de 128 pixels n'affiche que cinq lignes, en niveaux de gris : la liste défile d'une ligne pour garder l'élément sélectionné visible : `Proximity` y prend la place de `Temperature`.

La console ne reçoit que les lignes de la bibliothèque. Si l'extenseur du D-PAD ne répond pas, elle reçoit `[STeaMi] SteamiButtons: the MCP23009E D-PAD expander (I2C 0x20) did not answer. The A, B and MENU buttons still work. (E10)` : UP et DOWN se lisent comme relâchés, et le menu reste sur son premier élément.

![Écran rond d'une V1c pendant l'exemple ScreenMenu : Menu en haut, puis Temperature sélectionné en blanc sur une barre gris foncé, précédé d'un chevron, et en dessous Humidity, Distance, Light, Battery et Proximity en gris](/img/software/arduino/steami-board-screen-menu.png)

![Le même menu, Distance sélectionné, au milieu de la liste](/img/software/arduino/steami-board-screen-menu-distance.png)

![Le même menu, Proximity sélectionné, en bas de la liste : la barre, plus courte, suit le cercle de l'écran](/img/software/arduino/steami-board-screen-menu-proximity.png)

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/ScreenMenu/ScreenMenu.ino

```

**Comment ça marche** : `ITEMS` est un tableau de textes, déclaré `const char* const`, et `selected` l'indice de l'élément sélectionné, de 0 à 5. UP et DOWN ne font que diminuer ou augmenter `selected`, sans tester les bornes : c'est `menu()` qui le ramène dans la liste.

- `menu(ITEMS, selected)` dessine la liste et renvoie l'indice ramené dans la liste : `-1` devient 5, le dernier élément, et 6 devient 0, le premier. D'où `selected = screen.menu(ITEMS, selected);`, qui range l'indice corrigé dans `selected`. `menu()` connaît le nombre d'éléments par la taille du tableau.
- Garder l'indice dans un `int`. Avec un indice `unsigned`, `long` ou `size_t`, le compilateur choisit l'autre forme de `menu()`, `menu(tableau, n, indice)`, qui prend le nombre d'éléments en deuxième argument : le programme compile, mais le menu se trompe.
- Un troisième argument facultatif change la couleur de l'élément sélectionné, blanc (`STEAMI_WHITE`) par défaut. Un élément trop large pour l'écran est coupé.

Pour faire de cette liste un vrai menu, tester `selected` dans le programme quand un autre bouton, par exemple A, est appuyé, et afficher alors la page de l'élément choisi.

<EssayerExemple id="STEAMI_BOARD/ScreenMenu" />

## ScreenSoundLevel {#screensoundlevel}

**Ce qu'on observe** : un sonomètre sur l'écran. L'anneau de [ScreenGauge](#screengauge) suit le bord de l'écran, de `30` à `100` : il se remplit de gris clair en proportion du niveau sonore, et passe au rouge au-dessus de 85 dB. À l'intérieur, `Sound level` en haut, le niveau en grands chiffres blancs, par exemple `55.3`, avec `dB` en dessous, et `IMP34DT05` en gris foncé en bas. L'image est refaite environ quatre fois par seconde sur une V1c. Une voix près de la carte remplit l'anneau ; dans le silence, il redescend. Sur une V1a ou une V1b, la même disposition s'affiche en niveaux de gris sur l'écran de 128 pixels, et le rouge y devient un gris.

Comme pour [Microphone](#microphone), le niveau est une estimation en dB SPL, corrigée seulement si la carte a reçu un étalonnage. Le commentaire de l'exemple donne 30 à 50 dB pour une pièce calme ; sur la V1c des photos, posée à côté d'un ordinateur allumé, le calme donne 50 à 55 dB.

L'exemple n'écrit rien dans la console. Seule la bibliothèque y écrit la ligne de la release, puis le message `E10` de `SteamiMicrophone` si le microphone n'envoie aucun son (voir [Microphone](#microphone)) : l'anneau reste alors vide, l'écran affiche `--` à la place du niveau, sans nom en bas.

![Écran rond d'une V1c pendant l'exemple ScreenSoundLevel, dans le calme : Sound level en haut, 57.2 en grands chiffres blancs et dB en dessous ; l'anneau, de 30 en bas à gauche à 100 en bas à droite, est rempli de gris clair sur son premier tiers ; le nom du microphone, IMP34DT05, en gris en bas](/img/software/arduino/steami-board-screen-sound-level.png)

![Le même écran pendant un son de 1 kHz joué fort par le haut-parleur d'un ordinateur : 73.4, et l'anneau rempli au-delà du haut](/img/software/arduino/steami-board-screen-sound-level-fort.png)

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/ScreenSoundLevel/ScreenSoundLevel.ino

```

**Comment ça marche** : `screen.begin()` vient au tout début de `setup()`, comme dans [ScreenTemperature](#screentemperature), puis `setWindow(200)` et `begin()` démarrent le microphone, comme dans [Microphone](#microphone). L'exemple ne teste pas ce que renvoient les deux `begin()`.

À chaque tour, le programme lit une seule fois le niveau, dans `db` : l'anneau et le nombre viennent de la même mesure. `read()` n'attend pas : il rend le niveau de la dernière fenêtre de 200 ms terminée. Avec la pause de 200 ms et le temps de dessiner l'écran, chaque image montre en général une nouvelle fenêtre.

- `gauge(db, 30, 100, couleur)` trace l'anneau, comme dans [ScreenGauge](#screengauge), avant le texte, qui s'écrit par-dessus. La couleur se choisit à chaque image : `db > 85.0f ? STEAMI_RED : STEAMI_LIGHT` vaut le rouge au-dessus de 85 dB, le gris clair sinon. Sous 30 dB, l'anneau reste vide ; au-dessus de 100 dB, il reste plein. `NAN` le laisse vide.
- `value(db, "dB")` écrit le niveau avec un chiffre après le point, et `--` pour `NAN`.
- `subtitle(microphone.chip())` écrit `IMP34DT05` en bas ; quand le microphone manque, `chip()` renvoie un texte vide, que `subtitle()` n'écrit pas.

La conversion du son tourne en continu pendant que l'écran se dessine : elle ralentit un peu le dessin (voir [Le driver en bref](./imp34dt05.md#le-driver-en-bref) de la page IMP34DT05).

<EssayerExemple id="STEAMI_BOARD/ScreenSoundLevel" />

## WeatherStation {#weatherstation}

**Ce qu'on observe** : une station météo sur quatre pages, en commençant par la première. Ce croquis vient du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), sous le nom `weather-station`, et écrit ses titres en français :

- **Température** : `Température` en haut, la température au centre, par exemple `27.0`, et `°C` en dessous ;
- **Humidité** : une jauge bleue autour de l'écran, de `0` à `100`, avec `Humidité` en haut, l'humidité, par exemple `28.5`, et `%` en dessous ;
- **Pression** : `Pression` en haut, la dernière pression, par exemple `997`, puis le graphe des dernières pressions entre 950 et 1050 hPa, avec une courbe rouge, et `hPa` en bas ;
- **Boussole** : la rose des vents de [ScreenCompass](#screencompass), seule, sans texte.

Le bouton RIGHT du D-PAD ou le bouton A passe à la page suivante, et revient à la première après la dernière. LEFT ou B revient à la page précédente. Sur une V1a ou une V1b, une main qui balaie le capteur de gestes vers la droite passe aussi à la page suivante. La boucle ne lit les boutons qu'une fois par image, toutes les 200 ms au moins, et environ 260 ms sur une V1c. D'après le code de la bibliothèque, un appui bref fait entre deux lectures suffit : la lecture suivante le retrouve, et la page change à l'image suivante. En revanche, deux appuis sur le même bouton pendant une image ne changent la page qu'une fois. Pour le D-PAD, la limite vaut aussi pour deux flèches différentes : l'extenseur ne garde que le premier changement, si bien qu'une tape sur RIGHT puis une tape sur LEFT pendant la même image font avancer la page au lieu de la laisser en place. A et B, eux, gardent chacun leur appui : une tape sur A puis une tape sur B pendant une image laissent la page en place (voir [Les appuis brefs entre deux appels](../io/boutons.md#les-appuis-brefs-entre-deux-appels)). Sur une V1a ou une V1b, les pages s'affichent en niveaux de gris sur l'écran de 128 pixels ; la jauge bleue y devient un gris plus clair que son fond, pour s'en distinguer.

La pression est mesurée à chaque tour de la boucle, quelle que soit la page affichée : en arrivant sur la page Pression, la courbe montre déjà les 40 dernières mesures, soit environ les 8 dernières secondes sur une V1a ou une V1b, et une dizaine sur une V1c, dont l'écran met plus de temps à s'afficher.

Au démarrage, sur une V1c, la console reçoit `[STeaMi] SteamiGesture: this STeaMi is a V1c, it has no gesture sensor (APDS-9960 is on V1a/V1b only). read() will return NONE. (E20)` : le programme continue avec les boutons seuls. Elle reçoit ensuite la liste des composants de la carte, comme dans [BoardInfo](#boardinfo) : `OK` pour ceux que l'exemple utilise, `not tried` pour les autres (mouvement, distance, batterie), `, calibrated` après un composant qui a reçu une calibration de la zone de configuration, et `GC9A01 screen OK` (`SSD1327 screen OK` sur une V1a ou une V1b). Si un capteur ne répond pas, sa page affiche `--` à la place de la valeur, la courbe de la pression a des trous, et la rose n'a pas d'aiguille.

![Écran rond d'une V1c pendant l'exemple WeatherStation, page Température : Température en haut, 27.0 en grands chiffres blancs et °C en dessous](/img/software/arduino/steami-board-screen-weather-temperature.png)

![Page Humidité : une jauge bleue remplie depuis le bas à gauche sur un fond gris, 0 et 100 à ses deux bouts, Humidité en haut, 24.6 en grands chiffres blancs et % en dessous](/img/software/arduino/steami-board-screen-weather-humidity.png)

![Page Pression : Pression en haut, 1000 en blanc, un cadre avec 1050 en haut et 950 en bas, une courbe rouge plate au milieu et hPa en bas](/img/software/arduino/steami-board-screen-weather-pressure.png)

![Page Boussole : la rose des vents seule, avec son aiguille, sans autre texte que les lettres N, E, S et W](/img/software/arduino/steami-board-screen-weather-compass.png)

```cpp file=.external/arduino-steami-sample/examples/steami-board/weather-station/weather-station.ino

```

**Comment ça marche** : `page` donne la page affichée, de 0 à 3, et `PAGES` leurs titres. `(page + 1) % 4` passe à la suivante et revient à 0 après 3 ; `(page + 3) % 4` revient à la précédente, et passe de 0 à 3, sans nombre négatif. Chaque page reprend un widget des exemples précédents :

- la page 0 écrit la valeur avec `value()`, comme [ScreenTemperature](#screentemperature) ;
- la page 1 trace d'abord `gauge(h, 0, 100, STEAMI_BLUE)`, la jauge de [ScreenGauge](#screengauge) en bleu, puis écrit le titre et la valeur par-dessus ;
- la page 2 trace `graph(history, 950, 1050, STEAMI_RED)`, le graphe de [ScreenGraph](#screengraph) en rouge. `SteamiHistory<40>` garde ici les 40 dernières pressions ;
- la page 3 dessine `compass(compass.heading())`, comme [ScreenCompass](#screencompass) : la rose remplit l'écran, sans titre. La même remarque sur la calibration vaut ici.

`gesture.begin()` renvoie `false` sur une V1c, où l'APDS-9960 manque : `hasGesture` vaut alors `false`, et la boucle ne lit pas les gestes. `Steami.printInfo()`, appelé à la fin de `setup()`, écrit la liste des composants dans la console (voir [Afficher la carte détectée](../carte.md#afficher-la-carte-détectée)).

L'exemple MicroPython équivalent est [weather_station](/docs/software/micropython/exemples/steami-board#weatherstation).

<EssayerExemple id="steami-board/weather-station" source="sample" />

## BoardInfo {#boardinfo}

**Ce qu'on observe** : la console écrit une seule fois, au démarrage, la release reconnue, l'état de chaque composant I²C de cette release, puis celui de son écran. Sur une V1c, par exemple :

```text
[STeaMi] Board V1c (read from the board config, revision 131)
BME280 0x76 OK
ISM330DL 0x6B OK
LIS2MDL 0x1E OK
VL53L1X 0x29 OK
BQ27441 0x55 OK
MCP23009E 0x20 OK
GC9A01 screen not started
```

La première ligne finit par `(detected: BME280 at 0x76)` quand la zone de configuration du DAPLink ne donne pas de code de révision. Sans batterie, la jauge affiche `BQ27441 0x55 not responding`. Sur une V1a ou une V1b, la liste donne le WSEN-HIDS (`0x5F`), le WSEN-PADS (`0x5D`) et l'APDS-9960 (`0x39`) à la place du BME280, et la dernière ligne devient `SSD1327 screen not started`. Le programme ne fait ensuite plus rien.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/BoardInfo/BoardInfo.ino

```

**Comment ça marche** : cet exemple utilise directement l'objet `Steami`, sans classe par fonction. `Steami.begin()` reconnaît la release, dans cet ordre : une release forcée par le programme, puis le code de révision de la zone de configuration du DAPLink, puis les capteurs présents sur le bus I²C interne (le BME280 désigne une V1c ; le WSEN-HIDS, le WSEN-PADS ou l'APDS-9960 une V1a ou une V1b, sans pouvoir les distinguer : la release s'écrit alors `V1a/V1b`). La première ligne dit d'où vient la réponse.

La boucle parcourt ensuite toutes les fonctions de la carte, sauf l'écran. Pour chacune, `steamiRoute()` donne les composants qui peuvent la servir sur cette release, et `Steami.claim()` crée et démarre le driver de chacun, en retenant s'il répond. `Steami.printInfo()` liste enfin les composants I²C de la release, avec leur adresse et leur état : `OK` ou `not responding`. Sans cette boucle, un composant qu'aucune classe n'a encore demandé s'afficherait `not tried` (voir [Afficher la carte détectée](../carte.md#afficher-la-carte-détectée)). La dernière ligne donne l'écran de la release et son état : `not started`, puisque l'exemple ne s'en sert pas ; après un `begin()` de `SteamiDisplay`, comme dans [Drawing](#drawing), elle afficherait `OK`. Quand la release reste inconnue (message `E01`), la boucle essaie les neuf composants possibles, la liste les donne tous, et la ligne de l'écran n'apparaît pas. `claim()` n'applique pas les calibrations : `, calibrated` n'apparaît jamais dans cet exemple.

Quand une classe répond `no answer`, cet exemple montre quel composant ne répond pas. Le `#define STEAMI_BOARD_V1C`, en commentaire en tête du code, force la release une fois décommenté (voir [Forcer la release](../carte.md#forcer-la-release)) : le programme téléversé depuis cette page ne le contient pas. Il est placé avant les `#include` : un `#define` placé après `#include <STeaMi.h>` serait ignoré sans message.

<EssayerExemple id="STEAMI_BOARD/BoardInfo" />

## UsbFile {#usbfile}

**Ce qu'on observe** : `Erasing TEMP.CSV...`, puis toutes les 5 secondes, pendant une minute, la ligne ajoutée au fichier du disque USB : les secondes écoulées depuis le démarrage, puis la température, séparées par une virgule, par exemple `7,23.45`. Après douze lignes, la console écrit `Done: unplug and replug the board, then open TEMP.CSV.`, et le programme ne fait plus rien.

Débrancher alors la carte, et aussi la batterie si elle est branchée, puis la rebrancher : le disque USB montre `TEMP.CSV`, à ouvrir dans un tableur. Si le pont du DAPLink ne répond pas, la console écrit `The DAPLink bridge does not answer: nothing written.`

Cet exemple **modifie la carte** : à chaque démarrage, il nomme le fichier du disque USB `TEMP.CSV`, en efface tout le contenu, puis y écrit l'en-tête et douze lignes.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/UsbFile/UsbFile.ino

```

**Comment ça marche** : `SteamiUsbFile` écrit dans le fichier que le DAPLink garde dans sa flash externe et montre sur le disque USB, sur les trois releases. Il n'y a qu'un fichier : l'exemple efface ce que les autres programmes y ont écrit.

- `file.begin()` vérifie que le pont I²C du DAPLink répond.
- `setName("TEMP", "CSV")` renomme le fichier, sans toucher à son contenu.
- `clear()` efface le contenu, attend la fin de l'effacement et vérifie que le fichier est vide : de 0,4 s pour un petit fichier à 20 s pour un fichier plein. S'il renvoie `false`, ou si l'en-tête ne s'écrit pas, la console écrit `The file could not be erased or written.`
- `writeLine(line)` ajoute une ligne et renvoie `false` quand elle n'a pas été écrite en entier, par exemple quand le fichier est plein.

`written` compte les lignes écrites, et vaut `-1` quand le fichier n'est pas prêt : `loop()` ne fait alors rien. `dtostrf()` écrit la température avec deux décimales, que `snprintf()` ne sait pas écrire avec le cœur STM32. L'écriture prend environ 6 ms par octet. Le disque montre le fichier tel qu'il était au démarrage du DAPLink : le bouton Reset ne suffit pas pour voir les nouvelles lignes. Voir [Le fichier du disque USB](../stockage.md#fichier-sur-le-disque-usb).

<EssayerExemple
  id="STEAMI_BOARD/UsbFile"
  confirmation="Renomme le fichier du disque USB de la carte en TEMP.CSV, efface tout son contenu, puis y écrit 13 lignes dans la mémoire flash externe, à chaque démarrage du programme."
/>

## Radio {#radio}

**Ce qu'on observe** : la console écrit d'abord le nom de la carte, par exemple `This board: STeaMi-37DE`. Chaque seconde, la carte annonce un compteur qui augmente de 1, et la console écrit `Sent 30 - heard 1 board(s)`, puis une ligne par carte STeaMi entendue, du signal le plus fort au plus faible : son nom, son compteur et la force de son signal, par exemple `STeaMi-2C72 21 -48 dBm`. Avec une seule carte, la liste reste vide : téléverser l'exemple sur deux cartes ou plus. Une carte MicroPython qui exécute `radio.py`, l'équivalent de la bibliothèque MicroPython, apparaît aussi dans la liste.

L'exemple demande la [pile radio Bluetooth](../../pile-radio.md) et la bibliothèque **STM32duinoBLE**. Sans pile radio, la console écrit `No radio: no answer` après le message `E10` de la bibliothèque, et le programme s'arrête là.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Radio/Radio.ino

```

**Comment ça marche** : `SteamiRadio` annonce le nom de la carte et une valeur, sans connexion, et retient la dernière annonce de chaque carte entendue. Le croquis inclut `<SteamiRadio.h>` en plus de `<STeaMi.h>`.

- `radio.begin()` démarre la radio, et `radio.name()` donne le nom de la carte : `STeaMi-` suivi de 4 caractères tirés de l'identifiant de la puce, le même à chaque démarrage et le même qu'en MicroPython.
- `radio.listen()` écoute en fond, et `radio.advertise(counter)` annonce le compteur sur 2 octets.
- `radio.devices(boards, SteamiRadio::MAX_DEVICES, "STeaMi")` range dans `boards` les noms qui commencent par `STeaMi`, entendus depuis 3 s.
- `hasValue()` et `value()` lisent le compteur de chaque carte, `hasText()` et `text()` un texte ; `None` s'affiche quand l'annonce ne porte ni l'un ni l'autre. `heard()` et `rssi()` donnent la force du signal.

La radio ne sait pas annoncer et écouter à la fois : elle alterne, environ 0,6 s par cycle, et un compteur peut arriver avec une seconde de retard. Ce changement se fait dans `radio.update()` : `loop()` l'appelle à chaque tour et attend avec `millis()`, pas avec `delay()`. Voir [Bluetooth entre cartes](../communication/bluetooth.md#bluetooth-entre-cartes) pour toutes les méthodes et les limites.

<EssayerExemple id="STEAMI_BOARD/Radio" />

## station-env {#station-env}

**Ce qu'on observe** : une station de confort sur un seul écran. Ce croquis vient du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), sous le nom `station-env`, et écrit ses textes en français. Une jauge en anneau, ouverte en bas, suit le bord de l'écran, de `0` à `50` : elle se remplit en proportion de la température, dans une couleur qui dépend du confort. À l'intérieur, `CLIMAT` en gris en haut, la température au centre, par exemple `23.4`, avec `C` en dessous, puis deux lignes en gris foncé en bas : l'humidité et la pression, par exemple `H:45%  P:1008hPa`, et le verdict du confort. L'image est refaite chaque seconde. La console écrit au démarrage `Station climat démarrée`, puis chaque seconde les trois mesures, par exemple `T:23.4C  H:45.2%  P:1008hPa`.

Le verdict et la couleur de la jauge suivent ces règles, dans cet ordre :

| Verdict   | Couleur de la jauge | Condition                                                                       |
| --------- | ------------------- | ------------------------------------------------------------------------------- |
| `IDEAL`   | vert                | température de 18 à 26 °C, humidité de 40 à 60 % et pression de 1000 à 1025 hPa |
| `CHAUD`   | rouge               | sinon, température au-dessus de 30 °C ou humidité au-dessus de 75 %             |
| `FROID`   | gris                | sinon, température sous 15 °C ou humidité sous 25 %                             |
| `P BASSE` | gris                | sinon, pression sous 1000 hPa                                                   |
| `P HAUTE` | gris clair          | sinon, pression au-dessus de 1025 hPa                                           |
| `OK`      | blanc               | dans les autres cas                                                             |

La pression lue est celle du lieu, et non celle ramenée au niveau de la mer : près du niveau de la mer, elle baisse d'environ 1 hPa tous les 8 m. Dès quelques dizaines de mètres d'altitude, elle peut donc rester sous 1000 hPa même par beau temps, et le verdict ne jamais valoir `IDEAL`.

Si un capteur ne répond pas, la console reçoit le message codé de sa classe, comme pour [ScreenTemperature](#screentemperature) ; l'écran affiche alors `CLIMAT`, `--` au-dessus de `C` et `pas de mesure` en bas, sans jauge, et la console n'écrit plus de mesures.

```cpp file=.external/arduino-steami-sample/examples/steami-screen/station-env/station-env.ino

```

**Comment ça marche** : `SteamiTemperature`, `SteamiHumidity` et `SteamiPressure` utilisent le BME280 sur une V1c ; sur une V1a ou une V1b, la température vient du WSEN-HIDS (ou du WSEN-PADS), l'humidité du WSEN-HIDS et la pression du WSEN-PADS. Chaque `read()` renvoie `NAN` quand sa mesure manque, et `isnan()` le détecte : `dessinerAbsence()` dessine alors l'écran d'absence. Sinon, `constrain()` ramène l'humidité entre 0 et 100 %, puis `dessiner()` dessine l'écran :

- `verdictConfort()` teste les règles du tableau dans l'ordre et renvoie le texte du verdict ; elle écrit sa couleur dans `couleur`, passée par référence (`SteamiRgb&`). `CHAUD` ne s'affiche donc que si les conditions d'`IDEAL` ne sont pas toutes remplies.
- `gauge((int)temp, 0, 50, couleur)` trace l'anneau de [ScreenGauge](#screengauge), avec ses deux bornes, `0` et `50`, en petits chiffres gris à ses deux bouts. La partie remplie couvre la fraction `(int)temp / 50` de l'anneau : la température y compte en degrés entiers, tronquée. La jauge vient juste après `clear()`, pour que le texte s'écrive par-dessus.
- `value(temp, "C")` écrit la température avec un chiffre après le point, le réglage par défaut de `setDecimals()`.
- `snprintf()` prépare la ligne de l'humidité et de la pression, arrondies à l'unité par `lroundf()` ; `subtitle(ligne, texte)` écrit les deux lignes du bas en gris foncé, la couleur par défaut : seule la jauge prend la couleur du verdict.

`Serial.print(temp, 1)` écrit un nombre à virgule avec un chiffre après le point, et `Serial.print(pres, 0)` sans chiffre après le point.

L'exemple MicroPython équivalent est [station_env.py](/docs/software/micropython/exemples/steami-screen#station-env).

<EssayerExemple id="steami-screen/station-env" source="sample" />
