---
title: Exemples STEAMI_CONFIG
sidebar_label: STEAMI_CONFIG (configuration du DAPLink)
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import TOCInline from '@theme/TOCInline';

# Exemples STEAMI_CONFIG : zone de configuration du DAPLink

La STeaMi a deux microcontrôleurs : le STM32WB55, qui exécute les programmes, et le STM32F103, qui exécute le firmware [DAPLink](/docs/software/daplink) et gère la liaison USB avec l'ordinateur. Le firmware DAPLink réserve dans la mémoire flash du STM32F103 une **zone de configuration** de 1 Ko, qui garde des informations propres à chaque carte : son code de révision, son nom et les calibrations de ses capteurs. Ces informations y sont écrites sous forme de texte JSON, et le programme de la carte les lit par le bus I²C interne.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

Comme la zone se trouve dans le STM32F103, et non dans le STM32WB55, elle ne change pas quand un nouveau programme est téléversé, MicroPython compris. Le STM32F103 est présenté sur la page [STM32F103CBT6 — Microcontrôleur interface](/docs/hardware/main-components/stm32f103), et la façon dont sa mémoire flash est découpée, sur la page [DAPLink](/docs/software/daplink#architecture-flash-f103).

Le STM32F103 et son firmware DAPLink sont présents sur les trois releases de la carte, **V1a, V1b et V1c** (voir [Révisions de la carte](/docs/hardware/revisions)). Les exemples accèdent toutefois à la zone par le bus I²C interne, comme l'exemple [DAPLINK_FLASH](./daplink-flash) : le raccordement du STM32F103 à ce bus n'apparaît qu'à l'indice B du circuit imprimé (voir [Indices du circuit imprimé](/docs/hardware/revisions#indices-du-circuit-imprimé)), et sa présence sur la V1a, dont le circuit imprimé est de la série A, n'est donc pas établie. Sur une carte où le STM32F103 ne répond pas sur ce bus, chaque exemple écrit `DAPLink bridge not detected.` La zone de configuration, elle, dépend de la version du firmware DAPLink : les firmwares plus anciens n'en ont pas, et il faut alors [mettre à jour le firmware](/docs/software/daplink#mise-à-jour-du-firmware). Une zone présente ne contient pas forcément tous les champs : d'après la page [Révisions de la carte](/docs/hardware/revisions#identifier-sa-version), les cartes déjà distribuées n'ont pas encore de code de révision.

Ces exemples sont ceux de la bibliothèque STeaMi, dans **Fichier → Exemples → STeaMi → STEAMI_CONFIG** de l'Arduino IDE. Ils écrivent leurs messages en anglais, sur le moniteur série à 115200 bauds. Ils n'utilisent pas l'écran : il garde l'image laissée par le programme précédent, ce n'est pas une panne. La bibliothèque se sert elle-même de cette zone : elle y lit le code de révision pour reconnaître la carte (voir [Comment la carte est reconnue](../carte#comment-la-carte-est-reconnue)), et les classes par fonction y prennent les calibrations de leurs capteurs (voir [Calibrations](../carte#calibrations)). Ici, les exemples lisent la zone directement, avec le driver `SteamiConfig`.

[show_config](#show_config) ne fait que lire la zone. Les trois autres exemples, [calibrate_temperature](#calibrate_temperature), [calibrate_accelerometer](#calibrate_accelerometer) et [calibrate_magnetometer](#calibrate_magnetometer), mesurent un capteur puis **écrivent sa calibration dans la zone** : elle remplace celle qui y était enregistrée, et reste sur la carte après un nouveau téléversement ou une coupure de l'alimentation.

## Le driver en bref

Les exemples utilisent deux drivers : `SteamiDaplinkBridge`, qui parle au STM32F103 par le bus I²C, et `SteamiConfig`, qui lit et écrit la zone de configuration à travers lui.

- `SteamiDaplinkBridge bridge(Steami.wire());` crée le driver du pont sur le [bus I²C interne](../installation#le-bus-ic-interne) de la carte, où le STM32F103 répond à l'adresse `0x3B`. `SteamiConfig config(bridge);` crée le driver de la zone de configuration, qui passera par ce pont.
- `bridge.begin()` vérifie que le STM32F103 répond sur le bus, puis lit son identifiant, qui doit valoir `0x4C`. Sinon, il renvoie `false`.
- `config.begin()` refait ce contrôle, puis vérifie que le firmware DAPLink possède une zone de configuration. Les firmwares qui n'en ont pas se bloquent quand ils reçoivent une commande de configuration accompagnée de paramètres : le driver ne leur en envoie donc jamais. Il leur demande à la place une opération sans risque, la lecture du secteur 0 de la mémoire flash externe, avec un numéro de secteur sur deux octets. Un firmware récent la fait sans erreur ; un firmware sans zone de configuration n'attend qu'un octet pour ce numéro et signale une erreur. Si la réponse n'est pas un « pas d'erreur » net, `config.begin()` renvoie `false`.
- `config.load()` lit le texte de la zone et le décode. Le STM32F103 envoie la zone par blocs, et le driver s'arrête au premier octet `0xFF`, la valeur d'une mémoire flash effacée, qui marque la fin du texte. Le driver garde ensuite en mémoire, dans l'objet `config`, chaque champ trouvé. Une zone vide n'est pas une erreur : `load()` renvoie `true`, sans aucun champ. `load()` renvoie `false` si le texte ne commence pas par `{` ou ne finit pas par `}`, ou si une calibration de température n'a pas ses deux valeurs.
- `boardRevision()`, `boardName()`, `bootCount()`, `getTemperatureCalibration()`, `getMagnetometerCalibration()` et `getAccelerometerCalibration()` ne lisent plus rien sur la carte : elles donnent la copie faite par `load()`. Chacune renvoie `true` et remplit la variable passée en paramètre quand le champ est dans la zone, et `false` sinon, sans toucher à cette variable.

Le texte de la zone est court : chaque champ a une clé de quelques lettres. Dans `tc`, chaque capteur a sa propre clé : `mag` pour le LIS2MDL, `ism` pour l'ISM330DL, `hid` pour le WSEN-HIDS, `pad` pour le WSEN-PADS et `bme` pour le BME280. La clé `hts`, lue et écrite sous le nom `hts221`, est une clé historique : d'anciens outils de calibration y rangeaient la calibration du capteur d'humidité à l'adresse `0x5F`, qui est le WSEN-HIDS. Aucune carte STeaMi ne porte de HTS221. La section [Calibrations](../carte#calibrations) de la page Reconnaître la carte indique quelles calibrations les classes par fonction appliquent.

| Clé    | Contenu                                                                               | Fonction de lecture             |
| ------ | ------------------------------------------------------------------------------------- | ------------------------------- |
| `rev`  | code de révision de la carte, un nombre entier                                        | `boardRevision()`               |
| `name` | nom de la carte, un texte                                                             | `boardName()`                   |
| `bc`   | compteur de démarrages, un entier positif ou nul                                      | `bootCount()`                   |
| `tc`   | calibrations de température, une par capteur : gain `g` et décalage `o`               | `getTemperatureCalibration()`   |
| `cm`   | calibration du magnétomètre : décalages `hx`, `hy`, `hz` et échelles `sx`, `sy`, `sz` | `getMagnetometerCalibration()`  |
| `ca`   | calibration de l'accéléromètre : décalages `ox`, `oy`, `oz`, en g                     | `getAccelerometerCalibration()` |

Par exemple, une zone qui contient `{"rev":131,"name":"STeaMi-01","tc":{"bme":{"g":1,"o":-0.5}}}` donne un code de révision, un nom et une calibration de température pour le BME280, et rien d'autre.

Le driver sait aussi écrire la zone. Les exemples de calibration s'en servent, show_config non :

- `setTemperatureCalibration(capteur, gain, décalage)`, `setAccelerometerCalibration(ox, oy, oz)` et `setMagnetometerCalibration(hx, hy, hz, sx, sy, sz)` changent un champ dans la copie gardée en mémoire, en remplaçant la valeur qu'il avait. `clearTemperatureCalibration(capteur)` retire la calibration de température d'un capteur. Rien n'est encore écrit sur la carte.
- `save()` efface toute la zone, puis y réécrit **tous** les champs gardés en mémoire, ceux que `load()` a lus comme ceux qui viennent d'être changés. Elle renvoie `false`, sans rien effacer, si le texte obtenu atteint 1024 octets, la taille de la zone. Elle renvoie aussi `false` quand l'effacement ou l'écriture échoue sur le bus I²C, et ne dit pas lequel de ces cas a eu lieu. Dans ce cas, la zone peut déjà être effacée, ou écrite en partie : le code de révision, le nom et les autres calibrations peuvent être perdus. Enfin, `save()` ne réécrit que les champs que le driver connaît (ceux du tableau ci-dessus) : toute autre clé déposée dans la zone par un autre outil disparaît.
- `isEmpty()` renvoie `true` quand la copie en mémoire n'a aucun champ.
- `applyTemperatureCalibration(capteur, driver)` et `applyAccelerometerCalibration(driver)` appliquent une calibration de la copie au driver d'un capteur, qui renvoie ensuite des mesures corrigées.

Comme `save()` réécrit toute la zone, un programme qui change un seul champ doit d'abord lire la zone avec `load()`, sinon il efface les autres. Le risque vient d'une lecture ratée : elle ne signale pas d'erreur et laisse une zone qui paraît vide (voir [show_config](#show_config)). Les trois exemples de calibration ouvrent donc la zone avec la même fonction, `openConfig()`, qui prend ses précautions :

1. elle vérifie le pont avec `bridge.begin()`, puis la présence de la zone avec `config.begin()`, et sinon écrit `DAPLink bridge not detected.` ou `No config zone: update the DAPLink firmware of the board.` ;
2. elle lit la zone avec `load()`, et jusqu'à trois fois, 200 ms d'écart, tant que la zone paraît vide ; un texte qui n'est pas du JSON valide arrête l'exemple avec `The config zone does not hold valid JSON: nothing changed.` ;
3. si la zone paraît toujours vide alors que `Steami.begin()` y avait trouvé des champs au démarrage, elle arrête l'exemple, sans rien écrire, avec `The config zone reads empty, but the board read it at startup: nothing changed, reset the board and try again.` ;
4. sinon, une zone vide est acceptée, avec le message `The config zone is empty: a new one is written.`

Ces précautions ne couvrent pas une lecture coupée juste après un `}` intérieur, qui perd les derniers champs sans paraître vide (voir [show_config](#show_config)) : `save()` les effacerait. Sur une carte qui a déjà des réglages, téléverser d'abord show_config et vérifier que tout s'affiche.

Chaque exemple commence par `Steami.begin()`, qui reconnaît la release de la carte. S'il n'y arrive pas, il écrit `Unknown board release: call Steami.begin(SteamiRelease::V1C) (or V1B, V1A).` et ne fait rien d'autre. Pour écrire un code de révision ou une calibration par son propre programme, voir [Corriger le code de révision](../carte#corriger-le-code-de-révision).

## show_config {#show_config}

**Ce qu'on observe** : au démarrage, le programme écrit une seule fois dans la console le contenu de la zone de configuration, un champ par ligne. Chaque champ absent de la zone est suivi de `(not set)`. Par exemple, avec la zone donnée plus haut :

```text
Board revision: 131 (V1c, index 1)
Board name:     STeaMi-01
Boot count:     (not set)
Temperature calibration (gain / offset):
  hts221: (not set)
  lis2mdl: (not set)
  ism330dl: (not set)
  wsen_hids: (not set)
  wsen_pads: (not set)
  bme280: 1.0000 / -0.5000
Magnetometer calibration: (not set)
Accelerometer calibration: (not set)
```

Avec une zone vide, chaque champ affiche `(not set)`. Le programme ne fait plus rien ensuite. Si la console reste vide, ou pour relire la zone, appuyer sur le bouton Reset de la carte.

Si la carte ne peut pas être lue, une seule ligne s'affiche, à la place des autres :

- `DAPLink bridge not detected.` : le STM32F103 n'a pas répondu sur le bus I²C, ou pas avec l'identifiant attendu ;
- `This board's DAPLink firmware has no config zone: update it.` : le firmware DAPLink n'a pas de zone de configuration, ou n'a pas répondu clairement au test de `config.begin()` ; le [mettre à jour](/docs/software/daplink#mise-à-jour-du-firmware) ;
- `The config zone does not hold valid JSON.` : la zone contient un texte que le driver ne sait pas décoder.

```cpp file=.external/arduino-steami/examples/STEAMI_CONFIG/show_config/show_config.ino

```

**Comment ça marche** : tout se passe dans `setup()`, et `loop()` est vide. Le programme prévoit d'abord d'attendre la console série, au plus 2 secondes (`while (!Serial && millis() < 2000)`), une précaution utile sur les cartes à port USB natif. Sur la STeaMi, `Serial` passe par le DAPLink et se déclare prêt dès `Serial.begin()` : la boucle s'arrête aussitôt, le programme n'attend pas, et une console ouverte après le démarrage peut manquer ses lignes. Il franchit ensuite trois étapes, chacune pouvant arrêter le programme avec son message : `bridge.begin()` pour joindre le STM32F103, `config.begin()` pour s'assurer que son firmware a une zone de configuration, puis `config.load()` pour lire et décoder la zone. Il interroge enfin chaque champ, et écrit `(not set)` quand la fonction renvoie `false`.

Le code de révision est un nombre à trois chiffres : les centaines donnent la génération, les dizaines la release (1 pour a, 2 pour b, 3 pour c) et les unités l'indice du schéma, 0 pour un prototype (voir [Identifier sa version](/docs/hardware/revisions#identifier-sa-version)). La fonction `printRevision()` de l'exemple fait ce décodage elle-même : `131` s'affiche `131 (V1c, index 1)` et `130` s'affiche `130 (V1c, prototype)`. Un nombre qui n'est pas de la génération 1 ou dont la release n'est pas a, b ou c est suivi de `(unknown code)`, comme le `3` écrit par d'anciens exemples.

Les calibrations de température sont demandées pour les six capteurs que le driver connaît, quelle que soit la release de la carte. Le programme désigne chaque capteur par une constante du driver, comme `STEAMI_CONFIG_SENSOR_BME280`, qui vaut `"bme280"` : c'est ce nom qui s'affiche. Dans la zone, le même capteur est rangé sous une clé plus courte, `bme` ; le driver fait la correspondance. Le gain et le décalage s'affichent avec quatre décimales ; la température corrigée vaut `mesure × gain + décalage`.

Les décalages du magnétomètre sont en valeurs brutes du capteur et s'affichent avec deux décimales, comme ses échelles. Les décalages de l'accéléromètre, en g, s'affichent avec quatre décimales. Pour ces deux calibrations, une valeur qui manque dans la zone prend sa valeur neutre : 0 pour un décalage, 1 pour une échelle.

Une lecture ratée en cours de route, par exemple un bloc qui n'arrive pas, arrête la lecture sans signaler d'erreur. Si rien n'a été lu, la zone paraît vide, et chaque champ affiche `(not set)`. Si la lecture s'arrête au milieu du texte, celui-ci ne finit en général plus par `}` et le message `The config zone does not hold valid JSON.` s'affiche ; mais sur une zone longue, lue en plusieurs blocs, la coupure peut tomber juste après un `}` intérieur, et seuls les derniers champs disparaissent alors, sans message d'erreur. Une zone qui semble vide sur une carte calibrée, ou à laquelle manquent des calibrations attendues, mérite donc une seconde lecture, avec le bouton Reset, avant toute écriture.

Ni la bibliothèque STeaMi ni ses exemples n'écrivent le compteur de démarrages `bc` : il n'apparaît que si un programme l'a écrit, par exemple avec `incrementBootCount()` suivi de `save()`.

<EssayerExemple id="STEAMI_CONFIG/show_config" />

## calibrate_temperature {#calibrate_temperature}

:::warning Cet exemple écrit dans la zone de configuration

Il **remplace** les calibrations de température déjà enregistrées pour les capteurs qu'il mesure, y compris celle du capteur de référence, remise à gain 1 et décalage 0 : une calibration de ce capteur faite d'après un thermomètre est perdue. Les autres champs de la zone sont réécrits tels qu'ils ont été lus (voir les réserves de [Le driver en bref](#le-driver-en-bref)). Tant que l'exemple reste sur la carte, chaque démarrage (bouton Reset, rebranchement) refait la calibration et réécrit la zone : téléverser ensuite un autre programme.

:::

**Avant de le lancer** : laisser la carte quelques minutes à une température ambiante stable, loin d'une source de chaleur (main, lampe, ordinateur), comme le demande l'en-tête de l'exemple.

**Ce qu'on observe** : au démarrage, le programme écrit une seule fois dans la console la release de la carte et la température de son capteur de référence, puis, pour chacun des autres capteurs de température, sa mesure et le décalage calculé. Il enregistre la calibration, relit la zone et affiche la température de chaque capteur, calibration appliquée : toutes doivent être proches de celle de la référence. Par exemple, sur une V1c (valeurs données pour l'exemple) :

```text
Board V1c, reference bme280: 23.41 C
  lis2mdl   : 25.12 C -> offset -1.71
  ism330dl  : 24.80 C -> offset -1.39

Calibration saved.

Verification (after reload):
  bme280    : 23.42 C
  lis2mdl   : 23.40 C
  ism330dl  : 23.45 C
```

La référence dépend de la release : le BME280 (`bme280`) sur une V1c, dont les autres capteurs sont le LIS2MDL et l'ISM330DL ; le WSEN-HIDS (`wsen_hids`) sur une V1a ou une V1b, dont les autres capteurs sont le WSEN-PADS, le LIS2MDL et l'ISM330DL. Un capteur qui ne répond pas est suivi de `does not answer, skipped` : son ancienne calibration reste dans la zone. Le programme ne fait plus rien ensuite.

Le programme s'arrête sans rien écrire dans la zone dans ces cas, et le message remplace la suite de la sortie :

- `The reference sensor bme280 does not answer.` (ou `wsen_hids`) : le capteur de référence n'a pas répondu ;
- les messages de `Steami.begin()` et de `openConfig()`, décrits dans [Le driver en bref](#le-driver-en-bref).

Le programme s'arrête aussi, après avoir affiché les valeurs mesurées, quand `save()` renvoie `false`, avec `The calibration does not fit in the config zone: nothing saved.` Malgré ce message, rien ne garantit que la zone soit intacte : `save()` renvoie aussi `false` quand l'effacement ou l'écriture échoue sur le bus I²C, et la zone peut alors être déjà effacée, ou écrite en partie (voir [Le driver en bref](#le-driver-en-bref)). Après ce message, téléverser [show_config](#show_config) pour vérifier l'état de la zone.

Si la zone a été écrite mais ne peut pas être relue, le programme écrit `The config zone could not be read back.` à la place de la vérification.

```cpp file=.external/arduino-steami/examples/STEAMI_CONFIG/calibrate_temperature/calibrate_temperature.ino

```

**Comment ça marche** : tout se passe dans `setup()`, et `loop()` est vide. Le programme attend la console comme [show_config](#show_config), appelle `Steami.begin()`, puis ouvre la zone avec `openConfig()`. Il choisit la liste des capteurs selon la release (`Steami.isV1c()`) ; le premier de la liste est la référence. Chaque capteur est lu par le driver partagé de la carte, comme `Steami.bme280()`, à travers une fonction `measure()` qui retire d'abord toute calibration du driver (`setTemperatureOffset(0)`, qui remet aussi le gain à 1).

Le programme lit une première fois chaque capteur, puis attend 200 ms pour laisser au LIS2MDL et à l'ISM330DL le temps de préparer une mesure. Il lit ensuite la référence, une seule fois, et lui donne la calibration neutre : gain 1, décalage 0. Il retire aussi la clé historique `hts` : sur une V1a ou une V1b, la carte l'appliquerait au WSEN-HIDS à la place de `hid`, quand celle-ci est neutre. Pour chacun des autres capteurs, il fait une seule mesure et calcule `décalage = référence − mesure`, avec un gain de 1 : corrigée, la mesure du capteur vaut celle de la référence. Après `save()`, il relit la zone avec `load()`, applique à chaque driver sa calibration avec `applyTemperatureCalibration()`, et refait une mesure.

Chaque décalage repose sur une seule mesure de chaque capteur : un écart passager, par exemple une main posée près de la carte, se retrouve dans le décalage, et la calibration est alors à refaire. L'exemple ne corrige pas la référence elle-même : il aligne les capteurs de la carte sur elle. Pour corriger la référence d'après un thermomètre, enregistrer son gain et son décalage avec `setTemperatureCalibration()` puis `save()` (voir [Calibrations](../carte#calibrations)).

Les classes par fonction appliquent les calibrations `bme`, `hid` et `pad` (voir [Calibrations](../carte#calibrations)). Aucune n'applique celles de `mag` et `ism` : elles servent aux programmes qui lisent la température du LIS2MDL ou de l'ISM330DL avec leur driver et `applyTemperatureCalibration()`. Sur une V1c, l'exemple ne change donc pas la température donnée par `SteamiTemperature`, sauf si le BME280 avait déjà une calibration : l'exemple la remplace par la calibration neutre.

<EssayerExemple id="STEAMI_CONFIG/calibrate_temperature" />

## calibrate_accelerometer {#calibrate_accelerometer}

:::warning Cet exemple écrit dans la zone de configuration

Il **remplace** la calibration de l'accéléromètre déjà enregistrée (clé `ca`). Les autres champs de la zone sont réécrits tels qu'ils ont été lus (voir les réserves de [Le driver en bref](#le-driver-en-bref)). Tant que l'exemple reste sur la carte, chaque démarrage (bouton Reset, rebranchement) refait la mesure et réécrit la zone, quelle que soit la position de la carte à ce moment : une carte tenue en main ou penchée enregistre une calibration fausse. Téléverser ensuite un autre programme.

:::

**Avant de le lancer** : poser la carte à plat, écran vers le haut, sur une table, et ne plus la toucher pendant une dizaine de secondes, jusqu'au message `Done!`.

**Ce qu'on observe** : au démarrage, le programme demande de poser la carte à plat, attend 2 secondes, puis mesure l'accélération pendant 2 secondes environ. Il écrit dans la console la moyenne mesurée et les décalages calculés, enregistre ces décalages, relit la zone et affiche les décalages relus. Il termine par cinq mesures corrigées, à une demi-seconde d'écart, qui doivent être proches de (0, 0, −1 g). Par exemple (valeurs données pour l'exemple) :

```text
=== Accelerometer Calibration ===

Place the board flat (screen up) and keep it still...

Measured average:
  ax = 0.012 g
  ay = -0.020 g
  az = -0.985 g

Computed offsets:
  ox = 0.012 g
  oy = -0.020 g
  oz = 0.015 g

Calibration saved to config zone.

Applied offsets after reload:
  ox = 0.012 g
  oy = -0.020 g
  oz = 0.015 g

Verification (5 corrected readings):
  ax = 0.001 g
  ay = -0.002 g
  az = -1.001 g
```

Quatre autres groupes de trois lignes suivent, puis `Done! Calibration is stored and will be restored at next boot.` Le programme ne fait plus rien ensuite.

Le programme s'arrête sans rien écrire dans la zone dans ces cas, et le message remplace la suite de la sortie :

- `The ISM330DL does not answer.` : l'accéléromètre n'a pas répondu ;
- `No reading from the accelerometer: nothing saved.` : aucune des 100 lectures n'a réussi ;
- les messages de `Steami.begin()` et de `openConfig()`, décrits dans [Le driver en bref](#le-driver-en-bref).

Le programme s'arrête aussi, après avoir affiché les valeurs mesurées, quand `save()` renvoie `false`, avec `The calibration does not fit in the config zone: nothing saved.` Malgré ce message, rien ne garantit que la zone soit intacte : `save()` renvoie aussi `false` quand l'effacement ou l'écriture échoue sur le bus I²C, et la zone peut alors être déjà effacée, ou écrite en partie (voir [Le driver en bref](#le-driver-en-bref)). Après ce message, téléverser [show_config](#show_config) pour vérifier l'état de la zone.

Si la zone a été écrite mais ne peut pas être relue, le programme écrit `The calibration could not be read back.` à la place de la vérification.

```cpp file=.external/arduino-steami/examples/STEAMI_CONFIG/calibrate_accelerometer/calibrate_accelerometer.ino

```

**Comment ça marche** : tout se passe dans `setup()`, et `loop()` est vide. Après `Steami.begin()` et `openConfig()`, le programme prend le driver partagé de l'accéléromètre, `Steami.ism330dl()`, et lui retire tout décalage avec `setAccelOffset(0, 0, 0)`, pour mesurer l'accélération brute. Il fait 100 lectures en g avec `accelerationG()`, à 20 ms d'écart, et calcule la moyenne de celles qui ont réussi.

Posée à plat, écran vers le haut, la carte doit mesurer (0, 0, −1 g) : seule la pesanteur agit, le long de l'axe Z. Les décalages sont donc l'écart à ces valeurs : `ox` vaut la moyenne sur X, `oy` la moyenne sur Y, et `oz` la moyenne sur Z plus 1 g. Le driver retire ensuite ces décalages de chaque mesure. Le programme les enregistre avec `setAccelerometerCalibration()` puis `save()`, relit la zone avec `load()`, applique la calibration relue au driver avec `applyAccelerometerCalibration()`, et affiche les décalages que le driver utilise (`accelOffset()`) avant les cinq mesures corrigées.

La vérification se fait dans la même position que la mesure : elle ne révèle pas une carte mal posée. Écran vers le bas, par exemple, la moyenne sur Z vaut environ +1 g et `oz` environ 2 g, et les mesures corrigées affichent quand même environ −1 g ; ailleurs, la calibration fausse toutes les mesures. Si `oz` dépasse nettement quelques centièmes de g, poser la carte écran vers le haut et refaire la calibration.

La classe `SteamiAccelerometer` applique cette calibration au démarrage (voir [Calibrations](../carte#calibrations)).

<EssayerExemple id="STEAMI_CONFIG/calibrate_accelerometer" />

## calibrate_magnetometer {#calibrate_magnetometer}

:::warning Cet exemple écrit dans la zone de configuration

Il **remplace** la calibration du magnétomètre déjà enregistrée (clé `cm` : décalages et échelles), celle dont se servent la boussole et le magnétomètre. Les autres champs de la zone sont réécrits tels qu'ils ont été lus (voir les réserves de [Le driver en bref](#le-driver-en-bref)). Rien n'est écrit avant un appui sur le bouton **MENU**, mais tant que l'exemple reste sur la carte, chaque démarrage attend cet appui, qui refait la calibration et réécrit la zone : téléverser ensuite un autre programme.

:::

**Avant de le lancer** : s'éloigner des objets métalliques et des aimants, qui faussent le champ mesuré, et garder la carte en main, câble USB branché.

**Ce qu'on observe** : au démarrage, le programme écrit dans la console qu'il attend le bouton **MENU**. Après l'appui, il mesure le champ magnétique pendant 12 secondes environ : pendant ce temps, tourner lentement la carte dans toutes les directions, pour que chaque axe pointe tour à tour vers le haut, vers le bas et sur les côtés. Il affiche les décalages (« hard iron ») et les échelles (« soft iron ») calculés, en valeurs brutes du capteur (LSB), les enregistre, relit la zone et affiche cinq caps, à une demi-seconde d'écart. Cette vérification démarre aussitôt après l'enregistrement, sans pause : poser la carte à plat dès la fin des 12 secondes de mesure, sinon les premiers caps sont pris carte en mouvement. Les cinq caps doivent être proches les uns des autres si la carte ne bouge pas. Par exemple (valeurs données pour l'exemple) :

```text
=== Magnetometer Calibration ===

Press MENU to start, then turn the board in every direction.
Acquisition for 12 s: keep turning the board...
Calibration complete!
  hard iron (LSB): -152.00, 87.50, -310.00
  soft iron (LSB): 331.50, 318.00, 342.50

Calibration saved to config zone.

Verification (5 readings, board flat):
  Reading 1: 87.3 deg
  Reading 2: 87.5 deg
  Reading 3: 87.1 deg
  Reading 4: 87.4 deg
  Reading 5: 87.2 deg

Done! Calibration stored.
```

Le programme ne fait plus rien ensuite. Les boutons autres que **MENU** sont ignorés pendant l'attente.

Le programme s'arrête sans rien écrire dans la zone dans ces cas, et le message remplace la suite de la sortie :

- `The LIS2MDL does not answer.` : le magnétomètre n'a pas répondu ;
- les messages de `Steami.begin()` et de `openConfig()`, décrits dans [Le driver en bref](#le-driver-en-bref).

Le programme s'arrête aussi, après avoir affiché les valeurs mesurées, quand `save()` renvoie `false`, avec `The calibration does not fit in the config zone: nothing saved.` Malgré ce message, rien ne garantit que la zone soit intacte : `save()` renvoie aussi `false` quand l'effacement ou l'écriture échoue sur le bus I²C, et la zone peut alors être déjà effacée, ou écrite en partie (voir [Le driver en bref](#le-driver-en-bref)). Après ce message, téléverser [show_config](#show_config) pour vérifier l'état de la zone.

Si la zone a été écrite mais ne peut pas être relue, le programme écrit `The calibration could not be read back.` à la place de la vérification.

```cpp file=.external/arduino-steami/examples/STEAMI_CONFIG/calibrate_magnetometer/calibrate_magnetometer.ino

```

**Comment ça marche** : tout se passe dans `setup()`, et `loop()` est vide. Après `Steami.begin()` et `openConfig()`, le programme prend le driver partagé du magnétomètre, `Steami.lis2mdl()`, démarre les boutons avec `SteamiButtons`, et attend **MENU** avec `buttons.waitForPress()`. Il remet la calibration du driver à son état neutre avec `calibrateReset()` (décalages à 0, échelles à 1), puis lance `calibrateMinmax3d(600, 20)` : 600 lectures du champ, à 20 ms d'écart, dont il garde le minimum et le maximum sur chaque axe.

Sans perturbation, le champ terrestre mesuré sur un axe va de −B à +B quand la carte tourne : le milieu de cet intervalle vaut 0 et sa demi-largeur B. Les pièces métalliques et les aimants de la carte ajoutent un champ fixe, qui décale le milieu : c'est le **décalage** (« hard iron »), `(min + max) / 2`. L'**échelle** (« soft iron »), `(max − min) / 2`, est la demi-largeur, qui peut différer d'un axe à l'autre ; elle vaut 1 pour un axe dont la mesure n'a pas varié. Un axe qui n'a pas pointé dans les deux sens pendant l'acquisition donne un milieu faux : d'où la consigne de tourner la carte dans toutes les directions.

Le programme enregistre ces six valeurs avec `setMagnetometerCalibration()` puis `save()`, relit la zone, donne au driver la calibration relue avec `setCalibrateStep()`, et affiche cinq caps avec `headingFlatOnly()`. Ce cap, de 0 à 360°, compté dans le sens des aiguilles d'une montre depuis le nord, ne vaut que pour une carte à plat : il n'utilise que les axes X et Y, sans compenser l'inclinaison.

Si une lecture échoue pendant l'acquisition, `calibrateMinmax3d()` s'arrête et laisse la calibration neutre, mais l'exemple ne vérifie pas ce cas : il écrit quand même `Calibration complete!`, affiche `0.00, 0.00, 0.00` et `1.00, 1.00, 1.00`, et enregistre cette calibration neutre à la place de l'ancienne. Avec ces valeurs, appuyer sur Reset puis sur **MENU** pour refaire la calibration.

Les classes `SteamiMagnetometer` et `SteamiCompass` appliquent cette calibration au démarrage : la première ne retire que les décalages, la seconde utilise aussi les échelles pour le cap (voir [Calibrations](../carte#calibrations)).

<EssayerExemple id="STEAMI_CONFIG/calibrate_magnetometer" />
