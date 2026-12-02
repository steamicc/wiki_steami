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

Ces exemples sont ceux de la bibliothèque STeaMi, dans **Fichier → Exemples → STeaMi → STEAMI_CONFIG** de l'Arduino IDE. Ils écrivent leurs messages en anglais, sur le moniteur série à 115200 bauds. Ils n'utilisent pas l'écran : il garde l'image laissée par le programme précédent, ce n'est pas une panne. La bibliothèque se sert elle-même de cette zone : elle y lit le code de révision pour reconnaître la carte (voir [Comment la carte est reconnue](../carte#comment-la-carte-est-reconnue)), et les classes par fonction y prennent les calibrations de leurs capteurs (voir [Calibrations](../carte#calibrations)). Ici, les exemples accèdent à la zone directement : avec le driver `SteamiConfig`, ou, pour erase_config, avec le seul driver du pont.

[show_config](#show_config) ne fait que lire la zone. Quatre exemples, [calibrate_temperature](#calibrate_temperature), [calibrate_accelerometer](#calibrate_accelerometer), [calibrate_magnetometer](#calibrate_magnetometer) et [calibrate_microphone](#calibrate_microphone), mesurent un capteur puis **écrivent sa calibration dans la zone** : elle remplace celle qui y était enregistrée, et reste sur la carte après un nouveau téléversement ou une coupure de l'alimentation. Ils n'enregistrent rien d'une mesure ratée (erreur de lecture, ou aucun niveau sonore pour le microphone), ni, pour l'accéléromètre et le magnétomètre, d'une carte nettement mal posée ou trop peu tournée. Une mesure seulement faussée peut en revanche être enregistrée : les limites de ces contrôles sont données avec chaque exemple. Deux autres exemples écrivent aussi dans la zone : [boot_counter](#boot_counter) ajoute 1 au compteur de démarrages à chaque démarrage de la carte, et [populate_demo_config](#populate_demo_config) **remplace toute la zone** par des valeurs fictives, après une confirmation sur les boutons. Le dernier, [erase_config](#erase_config), **efface toute la zone** après une confirmation sur les boutons : c'est le moyen de repartir d'une zone que les exemples qui écrivent refusent.

## Le driver en bref

Les exemples utilisent deux drivers : `SteamiDaplinkBridge`, qui parle au STM32F103 par le bus I²C, et `SteamiConfig`, qui lit et écrit la zone de configuration à travers lui.

- `SteamiDaplinkBridge bridge(Steami.wire());` crée le driver du pont sur le [bus I²C interne](../installation#le-bus-ic-interne) de la carte, où le STM32F103 répond à l'adresse `0x3B`. `SteamiConfig config(bridge);` crée le driver de la zone de configuration, qui passera par ce pont.
- `bridge.begin()` vérifie que le STM32F103 répond sur le bus, puis lit son identifiant, qui doit valoir `0x4C`. Sinon, il renvoie `false`.
- `config.begin()` refait ce contrôle, puis vérifie que le firmware DAPLink possède une zone de configuration. Les firmwares qui n'en ont pas se bloquent quand ils reçoivent une commande de configuration accompagnée de paramètres : le driver ne leur en envoie donc jamais. Il leur demande à la place une opération sans risque, la lecture du secteur 0 de la mémoire flash externe, avec un numéro de secteur sur deux octets. Un firmware récent la fait sans erreur ; un firmware sans zone de configuration n'attend qu'un octet pour ce numéro et signale une erreur. Un firmware qui annonce la commande GET_VERSION dans son registre d'état (release 2026-11-29.5 et suivantes) a toujours la zone : le driver ne lui envoie pas cette lecture (voir [Exemples DAPLINK_BRIDGE](./daplink-bridge#le-driver-en-bref)). Si la réponse n'est pas un « pas d'erreur » net, `config.begin()` renvoie `false`.
- `config.load()` lit le texte de la zone et le décode. Le STM32F103 envoie la zone par blocs, et le driver s'arrête au premier octet `0xFF`, la valeur d'une mémoire flash effacée, qui marque la fin du texte. Le driver garde ensuite en mémoire, dans l'objet `config`, chaque champ trouvé. Une zone vide n'est pas une erreur : `load()` renvoie `true`, sans aucun champ. `load()` renvoie `false` si le texte ne commence pas par `{` ou ne finit pas par `}`, ou si une calibration de température n'a pas ses deux valeurs. Une entrée `mi` sans décalage `o` numérique est au contraire ignorée, sans erreur : les autres champs sont lus.
- `boardRevision()`, `boardName()`, `bootCount()`, `getTemperatureCalibration()`, `getMagnetometerCalibration()`, `getAccelerometerCalibration()` et `getMicrophoneCalibration()` ne lisent plus rien sur la carte : elles donnent la copie faite par `load()`. Chacune renvoie `true` et remplit la variable passée en paramètre quand le champ est dans la zone, et `false` sinon, sans toucher à cette variable.

Le texte de la zone est court : chaque champ a une clé de quelques lettres. Dans `tc`, chaque capteur a sa propre clé : `mag` pour le LIS2MDL, `ism` pour l'ISM330DL, `hid` pour le WSEN-HIDS, `pad` pour le WSEN-PADS et `bme` pour le BME280. La clé `hts`, lue et écrite sous le nom `hts221`, est une clé historique : d'anciens outils de calibration y rangeaient la calibration du capteur d'humidité à l'adresse `0x5F`, qui est le WSEN-HIDS. Aucune carte STeaMi ne porte de HTS221. La section [Calibrations](../carte#calibrations) de la page Reconnaître la carte indique quelles calibrations les classes par fonction appliquent.

| Clé    | Contenu                                                                               | Fonction de lecture             |
| ------ | ------------------------------------------------------------------------------------- | ------------------------------- |
| `rev`  | code de révision de la carte, un nombre entier                                        | `boardRevision()`               |
| `name` | nom de la carte, un texte                                                             | `boardName()`                   |
| `bc`   | compteur de démarrages, un entier positif ou nul                                      | `bootCount()`                   |
| `tc`   | calibrations de température, une par capteur : gain `g` et décalage `o`               | `getTemperatureCalibration()`   |
| `cm`   | calibration du magnétomètre : décalages `hx`, `hy`, `hz` et échelles `sx`, `sy`, `sz` | `getMagnetometerCalibration()`  |
| `ca`   | calibration de l'accéléromètre : décalages `ox`, `oy`, `oz`, en g                     | `getAccelerometerCalibration()` |
| `mi`   | calibration du microphone : décalage `o` du niveau, en dB                             | `getMicrophoneCalibration()`    |

La clé `mi` demande la bibliothèque 0.49.0 ou plus récente ; MicroPython l'écrit sous la même forme, par exemple `"mi":{"o":2.5}`.

Par exemple, une zone qui contient `{"rev":131,"name":"STeaMi-01","tc":{"bme":{"g":1,"o":-0.5}}}` donne un code de révision, un nom et une calibration de température pour le BME280, et rien d'autre.

Le driver sait aussi écrire la zone. Les exemples de calibration, boot_counter et populate_demo_config s'en servent, show_config non :

- `setTemperatureCalibration(capteur, gain, décalage)`, `setAccelerometerCalibration(ox, oy, oz)`, `setMagnetometerCalibration(hx, hy, hz, sx, sy, sz)` et `setMicrophoneCalibration(décalage)` changent un champ dans la copie gardée en mémoire, en remplaçant la valeur qu'il avait. `clearTemperatureCalibration(capteur)` retire la calibration de température d'un capteur, et `clearMicrophoneCalibration()` celle du microphone. Rien n'est encore écrit sur la carte.
- `setBoardRevision(code)`, `setBoardName(nom)` et `setBootCount(nombre)` changent de même le code de révision, le nom et le compteur de démarrages. `incrementBootCount()` ajoute 1 au compteur, en le comptant à 0 s'il manque, et renvoie la nouvelle valeur. `clear()` retire tous les champs de la copie, qui est alors celle d'une zone vide. Ces fonctions non plus n'écrivent rien sur la carte.
- `save()` efface toute la zone, puis y réécrit **tous** les champs gardés en mémoire, ceux que `load()` a lus comme ceux qui viennent d'être changés. La zone est en mémoire flash, qui ne se réécrit pas sans être effacée : `save()` ne peut pas savoir, avant d'effacer, que l'écriture réussira. Elle fait donc d'abord toutes les vérifications qui ne touchent pas la zone : le pont, la présence de la zone sur le firmware DAPLink, et la taille du texte, qui doit rester sous 1024 octets, la taille de la zone. `save()` ne réécrit que les champs que le driver connaît (ceux du tableau ci-dessus) : toute autre clé déposée dans la zone par un autre outil disparaît. Avant la version 0.49.0, le driver ne connaissait pas `mi` : un programme compilé avec une bibliothèque plus ancienne, comme un ancien exemple de calibration, efface la calibration du microphone en enregistrant.
- `lastSaveError()` dit pourquoi le dernier `save()` a renvoyé `false`, et `SteamiConfig::saveErrorText(erreur)` en donne une courte phrase en anglais, celle qu'affichent les exemples :

  | `lastSaveError()`           | `saveErrorText()`                                                       | État de la zone                                           |
  | --------------------------- | ----------------------------------------------------------------------- | --------------------------------------------------------- |
  | `SaveError::NONE`           | `saved`                                                                 | le dernier `save()` a réussi, ou aucun n'a encore eu lieu |
  | `SaveError::NO_CONFIG_ZONE` | `no DAPLink config zone, nothing written`                               | pas touchée                                               |
  | `SaveError::TOO_LARGE`      | `the settings do not fit in the config zone, nothing written`           | pas touchée                                               |
  | `SaveError::ERASE_FAILED`   | `the erase of the config zone failed, the zone may be partly erased`    | peut-être effacée en partie                               |
  | `SaveError::WRITE_FAILED`   | `the write failed after the erase, the config zone is empty or partial` | vide, ou un texte JSON coupé                              |

  `SteamiConfig::saveErrorMayHaveEmptiedZone(erreur)` renvoie `true` pour les deux dernières erreurs : le code de révision, le nom et les calibrations enregistrés peuvent alors être perdus. La copie en mémoire les garde : un nouveau `save()`, avant que la carte redémarre, peut les réécrire.

- `isEmpty()` renvoie `true` quand la copie en mémoire n'a aucun champ.
- `SteamiConfig::unturnedMagnetometerAxis(sx, sy, sz)` reçoit les trois échelles d'une calibration du magnétomètre, en valeurs brutes du capteur (LSB), et renvoie le premier axe, `'X'`, `'Y'` ou `'Z'`, dont la plage de mesure, soit deux fois l'échelle, reste sous `SteamiConfig::MIN_MAGNETOMETER_RANGE_LSB`, qui vaut 200 LSB. Une échelle qui n'est pas un nombre (NaN) est refusée de la même façon. Elle renvoie `'\0'` quand les trois axes sont plausibles. D'après le commentaire du driver, 200 LSB font environ 30 µT ; une carte tournée dans toutes les directions couvre environ 2 × 300 LSB par axe avec le champ terrestre, une carte immobile seulement le bruit du capteur, quelques LSB.
- `applyTemperatureCalibration(capteur, driver)`, `applyAccelerometerCalibration(driver)` et `applyMicrophoneCalibration(driver)` appliquent une calibration de la copie au driver d'un capteur, qui renvoie ensuite des mesures corrigées. Pour le microphone, le décalage passe à `setLevelOffset()` du driver `SteamiIMP34DT05`. Chacune renvoie `false` quand la copie n'a pas cette calibration.

Comme `save()` réécrit toute la zone, un programme qui change un seul champ doit d'abord lire la zone avec `load()`, sinon il efface les autres. Le risque vient d'une lecture ratée : elle ne signale pas d'erreur et laisse une zone qui paraît vide (voir [show_config](#show_config)). Les quatre exemples de calibration, boot_counter et populate_demo_config ouvrent donc la zone avec la même fonction, `openConfig()`, qui prend ses précautions :

1. elle vérifie le pont avec `bridge.begin()`, puis la présence de la zone avec `config.begin()`, et sinon écrit `DAPLink bridge not detected.` ou `No config zone: update the DAPLink firmware of the board.` ;
2. elle lit la zone avec `load()`, et jusqu'à trois fois, 200 ms d'écart, tant que la zone paraît vide ; un texte qui n'est pas du JSON valide arrête l'exemple avec `The config zone does not hold valid JSON: nothing changed.` : la zone reste alors telle quelle, et ces exemples ne la réécrivent pas tant qu'elle n'a pas été effacée avec [erase_config](#erase_config) ;
3. si la zone paraît toujours vide alors que la configuration de la carte, celle que renvoie `Steami.config()`, a des champs, elle arrête l'exemple, sans rien écrire, avec `The config zone reads empty, but the board read it at startup: nothing changed, reset the board and try again.` ;
4. sinon, une zone vide est acceptée, avec le message `The config zone is empty: a new one is written.`

`Steami.config()` lit la zone au premier appel, puis renvoie la même copie. Dans ces exemples, `Steami.begin()` l'a déjà lue pour reconnaître la carte (voir [Comment la carte est reconnue](../carte#comment-la-carte-est-reconnue)) : l'étape 3 compare donc la nouvelle lecture à celle du démarrage. Quand la release est forcée, `Steami.begin()` ne lit pas la zone, et `Steami.config()` la lit à ce moment. `Steami.loadConfig()`, l'ancien nom de cette fonction, est dépréciée.

Ces précautions ne couvrent pas une lecture coupée juste après un `}` intérieur, qui perd les derniers champs sans paraître vide (voir [show_config](#show_config)) : `save()` les effacerait. Sur une carte qui a déjà des réglages, téléverser d'abord show_config et vérifier que tout s'affiche.

Ces six exemples enregistrent ensuite avec une autre fonction commune, `saveConfig()` :

1. elle appelle `save()` ; en cas d'échec, elle écrit, après une ligne vide, `Save failed:` suivi d'une espace, du texte de `saveErrorText()` et d'un point, par exemple `Save failed: the settings do not fit in the config zone, nothing written.` ;
2. si la zone n'a pas été touchée (`NO_CONFIG_ZONE` ou `TOO_LARGE`), elle ajoute `The config zone was not changed: nothing saved.` et l'exemple s'arrête ;
3. si la zone a pu être effacée (`ERASE_FAILED` ou `WRITE_FAILED`), elle attend 200 ms, écrit `Saving again...` et rappelle `save()`, avec la copie toujours en mémoire, trois essais en tout ; dès qu'un essai réussit, l'exemple continue normalement ;
4. après trois échecs, elle écrit `The config zone may now be empty: the settings it held (board name, revision, calibrations) are lost and must be saved again. Run this sketch again; if it reports that the zone does not hold valid JSON, erase the zone first with the erase_config example.` et l'exemple s'arrête.

D'après le code, relancer l'exemple après ce dernier message n'enregistre que ce qu'il écrit lui-même (sa calibration, le compteur de démarrages ou les valeurs de démonstration) : le code de révision, le nom et les autres calibrations perdus sont à réécrire par un programme (voir [Corriger le code de révision](../carte#corriger-le-code-de-révision)), d'après ce que show_config affichait avant. Couper l'alimentation ou appuyer sur Reset pendant un enregistrement peut aussi laisser la zone vide ou coupée.

Les exemples calibrate_temperature, calibrate_accelerometer, calibrate_magnetometer et erase_config commencent par `Steami.begin()`, qui reconnaît la release de la carte. S'il n'y arrive pas, ils écrivent `Unknown board release: call Steami.begin(SteamiRelease::V1C) (or V1B, V1A).` et ne font rien d'autre. calibrate_microphone appelle aussi `Steami.begin()`, mais continue sur une release inconnue : le microphone est le même sur toutes les releases. boot_counter et populate_demo_config continuent de même : le compteur et les valeurs de démonstration ne dépendent pas de la release. show_config, lui, ne l'appelle pas. Pour écrire un code de révision ou une calibration par son propre programme, voir [Corriger le code de révision](../carte#corriger-le-code-de-révision).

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

La bibliothèque STeaMi n'écrit pas d'elle-même le compteur de démarrages `bc` : il n'apparaît que si un programme l'a écrit. Parmi les exemples, seuls [boot_counter](#boot_counter), qui l'augmente de 1 avec `incrementBootCount()` puis `save()`, et [populate_demo_config](#populate_demo_config), qui le met à 42, l'écrivent.

À la version 0.49.0, show_config n'a pas de ligne pour la calibration du microphone (`mi`) : elle n'apparaît pas dans sa sortie, même quand la zone la contient. `getMicrophoneCalibration()` la lit dans un programme (voir [calibrate_microphone](#calibrate_microphone)).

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

Le programme s'arrête aussi, après avoir affiché les valeurs mesurées, quand l'enregistrement échoue : `saveConfig()` affiche alors la raison, et dit si la zone est intacte ou si elle a pu être effacée (voir [Le driver en bref](#le-driver-en-bref)). Après un échec qui a pu effacer la zone, téléverser [show_config](#show_config) pour vérifier son état.

Si la zone a été écrite mais ne peut pas être relue, le programme écrit `The config zone could not be read back.` à la place de la vérification.

```cpp file=.external/arduino-steami/examples/STEAMI_CONFIG/calibrate_temperature/calibrate_temperature.ino

```

**Comment ça marche** : tout se passe dans `setup()`, et `loop()` est vide. Le programme attend la console comme [show_config](#show_config), appelle `Steami.begin()`, puis ouvre la zone avec `openConfig()`. Il choisit la liste des capteurs selon la release (`Steami.isV1c()`) ; le premier de la liste est la référence. Chaque capteur est lu par le driver partagé de la carte, comme `Steami.bme280()`, à travers une fonction `measure()` qui retire d'abord toute calibration du driver (`setTemperatureOffset(0)`, qui remet aussi le gain à 1).

Le programme lit une première fois chaque capteur, puis attend 200 ms pour laisser au LIS2MDL et à l'ISM330DL le temps de préparer une mesure. Il lit ensuite la référence, une seule fois, et lui donne la calibration neutre : gain 1, décalage 0. Il retire aussi la clé historique `hts` : sur une V1a ou une V1b, la carte l'appliquerait au WSEN-HIDS à la place de `hid`, quand celle-ci est neutre. Pour chacun des autres capteurs, il fait une seule mesure et calcule `décalage = référence − mesure`, avec un gain de 1 : corrigée, la mesure du capteur vaut celle de la référence. Après `save()`, il relit la zone avec `load()`, applique à chaque driver sa calibration avec `applyTemperatureCalibration()`, et refait une mesure.

Chaque décalage repose sur une seule mesure de chaque capteur : un écart passager, par exemple une main posée près de la carte, se retrouve dans le décalage, et la calibration est alors à refaire. L'exemple ne corrige pas la référence elle-même : il aligne les capteurs de la carte sur elle. Pour corriger la référence d'après un thermomètre, enregistrer son gain et son décalage avec `setTemperatureCalibration()` puis `save()` (voir [Calibrations](../carte#calibrations)).

Les classes par fonction appliquent les calibrations `bme`, `hid` et `pad` (voir [Calibrations](../carte#calibrations)). Aucune n'applique celles de `mag` et `ism` : elles servent aux programmes qui lisent la température du LIS2MDL ou de l'ISM330DL avec leur driver et `applyTemperatureCalibration()`. Sur une V1c, l'exemple ne change donc pas la température donnée par `SteamiTemperature`, sauf si le BME280 avait déjà une calibration : l'exemple la remplace par la calibration neutre.

<EssayerExemple
  id="STEAMI_CONFIG/calibrate_temperature"
  confirmation="Remplace les calibrations de température enregistrées dans la zone de configuration de la carte, remet celle du capteur de référence à gain 1 et décalage 0, efface l'ancienne calibration du capteur HTS221 et réécrit les autres réglages de la zone. Recommence à chaque démarrage tant que le croquis reste sur la carte."
/>

## calibrate_accelerometer {#calibrate_accelerometer}

:::warning Cet exemple écrit dans la zone de configuration

Il **remplace** la calibration de l'accéléromètre déjà enregistrée (clé `ca`). Les autres champs de la zone sont réécrits tels qu'ils ont été lus (voir les réserves de [Le driver en bref](#le-driver-en-bref)). Tant que l'exemple reste sur la carte, chaque démarrage (bouton Reset, rebranchement) refait la mesure et réécrit la zone, dès que la carte est à peu près à plat, écran vers le haut. L'exemple refuse une carte nettement penchée, posée sur un bord ou écran vers le bas, mais une carte penchée de quelques degrés ou tenue en main, encore dans la tolérance, enregistre une calibration fausse. Téléverser ensuite un autre programme.

:::

**Avant de le lancer** : poser la carte à plat, écran vers le haut, sur une table, et ne plus la toucher pendant une dizaine de secondes, jusqu'au message `Done!`.

**Ce qu'on observe** : au démarrage, le programme demande de poser la carte à plat, attend 2 secondes, puis mesure l'accélération pendant 2 secondes environ. Il écrit dans la console la moyenne mesurée, vérifie qu'elle est celle d'une carte à plat, écran vers le haut, puis écrit les décalages calculés, enregistre ces décalages, relit la zone et affiche les décalages relus. Il termine par cinq mesures corrigées, à une demi-seconde d'écart, qui doivent être proches de (0, 0, −1 g). Par exemple (valeurs données pour l'exemple) :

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

Il s'arrête aussi sans rien écrire, juste après la moyenne mesurée, quand la carte n'est pas à plat, écran vers le haut. La moyenne est acceptée seulement si chaque axe reste à 0,15 g au plus de (0, 0, −1 g) : `ax` et `ay` entre −0,15 et +0,15 g, `az` entre −1,15 et −0,85 g. Sinon, le programme écrit, après une ligne vide et à la place des décalages :

```text
The board is not lying flat, screen up: nothing saved.
It lies screen down: turn it over.
Lay the board on a level table, screen up (az close to -1 g, ax and ay close to 0), keep it still, and run the sketch again (reset the board).
```

La deuxième ligne n'apparaît que si `az` dépasse +0,5 g : la carte est alors écran vers le bas. Pour recommencer, poser la carte comme demandé et appuyer sur Reset.

Le programme s'arrête enfin, après avoir affiché les décalages calculés, quand l'enregistrement échoue : `saveConfig()` affiche alors la raison, et dit si la zone est intacte ou si elle a pu être effacée (voir [Le driver en bref](#le-driver-en-bref)). Après un échec qui a pu effacer la zone, téléverser [show_config](#show_config) pour vérifier son état.

Si la zone a été écrite mais ne peut pas être relue, le programme écrit `The calibration could not be read back.` à la place de la vérification.

```cpp file=.external/arduino-steami/examples/STEAMI_CONFIG/calibrate_accelerometer/calibrate_accelerometer.ino

```

**Comment ça marche** : tout se passe dans `setup()`, et `loop()` est vide. Après `Steami.begin()` et `openConfig()`, le programme prend le driver partagé de l'accéléromètre, `Steami.ism330dl()`, et lui retire tout décalage avec `setAccelOffset(0, 0, 0)`, pour mesurer l'accélération brute. Il fait 100 lectures en g avec `accelerationG()`, à 20 ms d'écart, et calcule la moyenne de celles qui ont réussi.

Posée à plat, écran vers le haut, la carte doit mesurer (0, 0, −1 g) : seule la pesanteur agit, le long de l'axe Z. Les décalages sont donc l'écart à ces valeurs : `ox` vaut la moyenne sur X, `oy` la moyenne sur Y, et `oz` la moyenne sur Z plus 1 g. Le driver retire ensuite ces décalages de chaque mesure. Le programme les enregistre avec `setAccelerometerCalibration()` puis `save()`, relit la zone avec `load()`, applique la calibration relue au driver avec `applyAccelerometerCalibration()`, et affiche les décalages que le driver utilise (`accelOffset()`) avant les cinq mesures corrigées.

Avant de calculer ces décalages, le programme vérifie avec `isFlatScreenUp()` que la moyenne est bien celle d'une carte à plat, écran vers le haut, à 0,15 g près sur chaque axe (`FLAT_TOLERANCE_G`). Une carte penchée, posée sur un bord ou retournée donnerait des « décalages » qui contiennent son inclinaison : écran vers le bas, par exemple, la moyenne sur Z vaut environ +1 g et `oz` vaudrait environ 2 g. D'après le code, la tolérance laisse passer une petite inclinaison : 0,15 g sur X ou sur Y correspond à environ 8,6° autour d'un seul axe, et cette inclinaison entre alors dans les décalages.

La vérification se fait dans la même position que la mesure : elle ne révèle pas une carte un peu penchée, puisque les mesures corrigées affichent quand même environ (0, 0, −1 g). Si `ox` ou `oy` dépasse nettement quelques centièmes de g, poser la carte sur une table plane et refaire la calibration.

La classe `SteamiAccelerometer` applique cette calibration au démarrage (voir [Calibrations](../carte#calibrations)).

<EssayerExemple
  id="STEAMI_CONFIG/calibrate_accelerometer"
  confirmation="Remplace la calibration de l'accéléromètre enregistrée dans la zone de configuration de la carte et réécrit les autres réglages de la zone. Recommence à chaque démarrage, carte à plat, tant que le croquis reste sur la carte."
/>

## calibrate_magnetometer {#calibrate_magnetometer}

:::warning Cet exemple écrit dans la zone de configuration

Il **remplace** la calibration du magnétomètre déjà enregistrée (clé `cm` : décalages et échelles), celle dont se servent la boussole et le magnétomètre. Les autres champs de la zone sont réécrits tels qu'ils ont été lus (voir les réserves de [Le driver en bref](#le-driver-en-bref)). Rien n'est écrit avant un appui sur le bouton **MENU**, mais tant que l'exemple reste sur la carte, chaque démarrage attend cet appui, qui refait la calibration et réécrit la zone : téléverser ensuite un autre programme.

:::

**Avant de le lancer** : s'éloigner des objets métalliques et des aimants, qui faussent le champ mesuré, et garder la carte en main, câble USB branché.

**Ce qu'on observe** : au démarrage, le programme écrit dans la console qu'il attend le bouton **MENU**. Après l'appui, il mesure le champ magnétique pendant 12 secondes environ : pendant ce temps, tourner lentement la carte dans toutes les directions, pour que chaque axe pointe tour à tour vers le haut, vers le bas et sur les côtés. Il affiche les décalages (« hard iron ») et les échelles (« soft iron ») calculés, en valeurs brutes du capteur (LSB), vérifie que la carte a assez tourné, les enregistre, relit la zone et affiche cinq caps, à une demi-seconde d'écart. Cette vérification démarre aussitôt après l'enregistrement, sans pause : poser la carte à plat dès la fin des 12 secondes de mesure, sinon les premiers caps sont pris carte en mouvement. Les cinq caps doivent être proches les uns des autres si la carte ne bouge pas. Par exemple (valeurs données pour l'exemple) :

```text
=== Magnetometer Calibration ===

Press MENU to start, then turn the board in every direction.
Acquisition for 12 s: keep turning the board...
  hard iron (LSB): -152.00, 87.50, -310.00
  soft iron (LSB): 331.50, 318.00, 342.50
Calibration complete!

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

Deux autres cas arrêtent le programme sans rien écrire, après le message `Acquisition for 12 s: keep turning the board...` :

- une lecture du LIS2MDL échoue pendant les 12 secondes : aucune calibration n'est calculée, et le programme écrit, après une ligne vide, `Acquisition failed: a reading of the LIS2MDL failed during the 12 s, so no calibration was computed. The config zone was not changed: nothing saved. Run the sketch again (reset the board).` ;
- la carte n'a pas assez tourné : sur un axe au moins, la mesure a varié de moins de 200 LSB (voir `unturnedMagnetometerAxis()` dans [Le driver en bref](#le-driver-en-bref)). Le programme affiche quand même les lignes `hard iron` et `soft iron`, puis, après une ligne vide et à la place de `Calibration complete!`, `The board was not turned enough on axis X: nothing saved, turn it in every direction. Run the sketch again (reset the board).`, avec la lettre du premier axe en cause (`X`, `Y` ou `Z`).

Pour recommencer, appuyer sur Reset, puis sur **MENU**, et tourner la carte dans toutes les directions pendant toute l'acquisition.

Le programme s'arrête enfin, après avoir affiché les valeurs calculées, quand l'enregistrement échoue : `saveConfig()` affiche alors la raison, et dit si la zone est intacte ou si elle a pu être effacée (voir [Le driver en bref](#le-driver-en-bref)). Après un échec qui a pu effacer la zone, téléverser [show_config](#show_config) pour vérifier son état.

Si la zone a été écrite mais ne peut pas être relue, le programme écrit `The calibration could not be read back.` à la place de la vérification.

```cpp file=.external/arduino-steami/examples/STEAMI_CONFIG/calibrate_magnetometer/calibrate_magnetometer.ino

```

**Comment ça marche** : tout se passe dans `setup()`, et `loop()` est vide. Après `Steami.begin()` et `openConfig()`, le programme prend le driver partagé du magnétomètre, `Steami.lis2mdl()`, démarre les boutons avec `SteamiButtons`, et attend **MENU** avec `buttons.waitForPress()`. Il remet la calibration du driver à son état neutre avec `calibrateReset()` (décalages à 0, échelles à 1), puis lance `calibrateMinmax3d(600, 20)` : 600 lectures du champ, à 20 ms d'écart, dont il garde le minimum et le maximum sur chaque axe. Cette fonction fait tout ou rien : à la première lecture ratée, elle s'arrête, renvoie `false` et laisse la calibration neutre ; l'exemple s'arrête alors, sans rien enregistrer.

Sans perturbation, le champ terrestre mesuré sur un axe va de −B à +B quand la carte tourne : le milieu de cet intervalle vaut 0 et sa demi-largeur B. Les pièces métalliques et les aimants de la carte ajoutent un champ fixe, qui décale le milieu : c'est le **décalage** (« hard iron »), `(min + max) / 2`. L'**échelle** (« soft iron »), `(max − min) / 2`, est la demi-largeur, qui peut différer d'un axe à l'autre ; elle vaut 1 pour un axe dont la mesure n'a pas varié. Un axe qui n'a pas pointé dans les deux sens pendant l'acquisition donne un milieu faux : d'où la consigne de tourner la carte dans toutes les directions.

Une carte laissée immobile donne une calibration sans erreur de lecture mais inutile : des décalages égaux au champ mesuré et des échelles de la taille du bruit, soit un cap au hasard. Le programme passe donc les trois échelles à `SteamiConfig::unturnedMagnetometerAxis()`, qui refuse un axe dont la plage, deux fois l'échelle, reste sous 200 LSB : un axe immobile, d'échelle 1, est toujours refusé. Ce contrôle ne détecte qu'un axe trop peu tourné : une carte tournée assez sur chaque axe, mais pas dans les deux sens, passe le contrôle avec un milieu faux.

Le programme enregistre ces six valeurs avec `setMagnetometerCalibration()` puis `save()`, relit la zone, donne au driver la calibration relue avec `setCalibrateStep()`, et affiche cinq caps avec `headingFlatOnly()`. Ce cap, de 0 à 360°, compté dans le sens des aiguilles d'une montre depuis le nord, ne vaut que pour une carte à plat : il n'utilise que les axes X et Y, sans compenser l'inclinaison.

Les classes `SteamiMagnetometer` et `SteamiCompass` appliquent cette calibration au démarrage : la première ne retire que les décalages, la seconde utilise aussi les échelles pour le cap (voir [Calibrations](../carte#calibrations)).

<EssayerExemple
  id="STEAMI_CONFIG/calibrate_magnetometer"
  confirmation="Après un appui sur MENU, remplace la calibration du magnétomètre (celle de la boussole) enregistrée dans la zone de configuration de la carte et réécrit les autres réglages de la zone. Recommence à chaque démarrage, après un nouvel appui, tant que le croquis reste sur la carte."
/>

## calibrate_microphone {#calibrate_microphone}

:::warning Cet exemple écrit dans la zone de configuration

Il **remplace** la calibration du microphone déjà enregistrée (clé `mi`), le décalage que la classe `SteamiMicrophone` ajoute au niveau estimé. Les autres champs de la zone sont réécrits tels qu'ils ont été lus (voir les réserves de [Le driver en bref](#le-driver-en-bref)). Tant que l'exemple reste sur la carte, chaque démarrage (bouton Reset, rebranchement) refait la mesure et réécrit la zone, quel que soit le son de la pièce. L'exemple ne vérifie pas que le décalage calculé est vraisemblable : sans le son de référence, ou avec une référence fausse, il enregistre une calibration fausse. Téléverser ensuite un autre programme.

:::

**Avant de le lancer** : il faut un **sonomètre de référence** et un son stable, joué par un haut-parleur, pas une voix. L'en-tête de l'exemple accepte un son pur ou un bruit, mais un bruit limité à une bande autour de 1 kHz est plus sûr (voir plus bas). Tenir le sonomètre à côté de la carte, lire le niveau du son en dB SPL, l'écrire dans la constante `REFERENCE_DB_SPL` en tête du croquis, puis téléverser le croquis sans changer le son. Dans l'exemple, cette constante vaut 70 dB SPL : le bouton **Téléverser** de cette page envoie cette version, qui ne convient qu'à un son mesuré à 70 dB SPL. Pour une autre valeur, modifier le croquis dans l'Arduino IDE avant de le téléverser.

La carte ne pondère pas le son, alors qu'un sonomètre réglé en dB(A) atténue les sons graves. Autour de 1 kHz, la pondération A change peu le niveau : prendre un bruit limité à une bande autour de 1 kHz, et pas un son pur, dont les réflexions de la pièce faussent la comparaison. Les conseils pour étalonner et le résultat d'un étalonnage sur une V1c sont dans [Ce que vaut l'estimation](../capteurs/microphone#ce-que-vaut-lestimation).

**Ce qu'on observe** : au démarrage, le programme écrit dans la console la référence, puis mesure le niveau sonore pendant 5 secondes. Il écrit la moyenne mesurée et le décalage calculé, enregistre ce décalage, relit la zone, l'applique et mesure de nouveau pendant 5 secondes : la moyenne affichée après la calibration doit être proche de la référence. Par exemple (valeurs données pour l'exemple) :

```text
Reference: 70.0 dB SPL. Measuring for 5 s, keep the sound steady...
  before: 67.3 dB SPL -> offset +2.7 dB

Calibration saved.

Verification (after reload), measuring for 5 s...
  after: 70.0 dB SPL
```

Le décalage est écrit avec son signe, `+` ou `-`, et un chiffre après le point. Si aucune fenêtre n'a donné de niveau pendant la vérification, la dernière ligne devient `after: no level measured`. Le programme ne fait plus rien ensuite.

Le programme s'arrête sans rien écrire dans la zone dans ces cas, et le message remplace la suite de la sortie :

- `No microphone: no answer` : le microphone n'envoie aucun son ; la bibliothèque écrit avant ce message `E10` (voir [Microphone](./steami-board#microphone)) ;
- `The microphone stopped.` : juste après le démarrage, `steamiImp34dt05()` n'a pas rendu le driver partagé, parce que le microphone ne tourne plus et ne redémarre pas ;
- `No level measured: nothing saved.`, après la ligne `Reference:` : aucune fenêtre n'a donné de niveau pendant les 5 secondes de mesure ;
- les messages de `openConfig()`, décrits dans [Le driver en bref](#le-driver-en-bref).

Dans ces cas, l'ancienne calibration du microphone reste dans la zone. Contrairement aux autres exemples de calibration, celui-ci ne s'arrête pas quand `Steami.begin()` ne reconnaît pas la release : le microphone est le même sur toutes les releases.

Le programme s'arrête aussi, après avoir affiché le décalage calculé, quand l'enregistrement échoue : `saveConfig()` affiche alors la raison, et dit si la zone est intacte ou si elle a pu être effacée (voir [Le driver en bref](#le-driver-en-bref)). Après un échec qui a pu effacer la zone, téléverser [show_config](#show_config) pour vérifier son état.

Si la zone a été écrite mais ne peut pas être relue, le programme écrit `The config zone could not be read back.` à la place de la vérification ; si la zone relue n'a pas de calibration du microphone, `The config zone read back holds no microphone calibration.`

```cpp file=.external/arduino-steami/examples/STEAMI_CONFIG/calibrate_microphone/calibrate_microphone.ino

```

**Comment ça marche** : tout se passe dans `setup()`, et `loop()` est vide. Le programme attend la console comme [show_config](#show_config), appelle `Steami.begin()`, puis ouvre la zone avec `openConfig()`. Il règle la fenêtre du microphone à 200 ms avec `setWindow()` et le démarre avec `begin()`. Ce démarrage applique la calibration `mi` enregistrée par un essai précédent : le programme prend donc le driver partagé avec `steamiImp34dt05()`, lui retire tout décalage avec `setLevelOffset(0)`, et retire la calibration de la copie en mémoire avec `clearMicrophoneCalibration()`. Rien n'est encore écrit sur la carte.

La fonction `averageLevel()` lit `read()` à chaque fenêtre terminée (`levelReady()`) pendant 5 secondes, soit environ 25 fenêtres de 200 ms, et renvoie la moyenne de ces niveaux en dB SPL, ou `NAN` si aucune n'a donné de niveau. Le décalage vaut `référence − moyenne` : ajouté au niveau estimé, il donne celui du sonomètre. Le programme l'enregistre avec `setMicrophoneCalibration()` puis `saveConfig()`, relit la zone avec `load()`, applique au driver la calibration relue avec `applyMicrophoneCalibration()`, et refait la moyenne.

La vérification se fait avec le même son : elle montre que le décalage a été enregistré et appliqué, pas que la référence était juste. Un son qui change pendant la mesure, une voix ou un bruit de la pièce entrent dans la moyenne, et donc dans le décalage : refaire alors la calibration.

La classe `SteamiMicrophone` applique cette calibration au démarrage du microphone, pour tous ses objets ; `setOffset()` s'y ajoute, en mémoire seulement (voir [Le décalage et la calibration](../capteurs/microphone#le-décalage-et-la-calibration)). La bibliothèque MicroPython lit la même clé, sous la même forme, depuis le firmware v0.44.0 : sur la même carte, une calibration enregistrée ici est aussi appliquée à ses programmes, et inversement.

<EssayerExemple
  id="STEAMI_CONFIG/calibrate_microphone"
  confirmation="Remplace la calibration du microphone enregistrée dans la zone de configuration de la carte par un décalage calculé pour un son de référence de 70 dB SPL, et réécrit les autres réglages de la zone. Recommence à chaque démarrage tant que le croquis reste sur la carte."
/>

## boot_counter {#boot_counter}

:::warning Cet exemple écrit dans la zone de configuration à chaque démarrage

À chaque démarrage de la carte (après le téléversement, avec le bouton Reset ou au rebranchement), il ajoute 1 au compteur de démarrages (clé `bc`) et **réécrit toute la zone** : les autres champs sont réécrits tels qu'ils ont été lus (voir les réserves de [Le driver en bref](#le-driver-en-bref)). Chaque enregistrement efface la zone avant de l'écrire, et la mémoire flash du STM32F103 ne supporte qu'un nombre limité d'effacements : ne pas laisser l'exemple sur la carte, téléverser ensuite un autre programme, comme le demande l'en-tête de l'exemple.

:::

**Ce qu'on observe** : au démarrage, après la ligne `[STeaMi] Board …` que `Steami.begin()` écrit pour dire quelle release elle a reconnue, le programme écrit le compteur dans la console :

```text
Boot count: 1
```

Le nombre augmente de 1 à chaque démarrage : appuyer sur le bouton Reset pour le voir grandir. Sur une zone sans compteur, il vaut 1 ; sur une zone vide, la ligne `The config zone is empty: a new one is written.` le précède. Le compteur ne compte que les démarrages faits pendant que l'exemple est sur la carte. [show_config](#show_config) l'affiche aussi, sur sa ligne `Boot count:`. Le programme ne fait plus rien ensuite.

Le programme s'arrête sans rien écrire dans la zone, et sans la ligne `Boot count:`, sur les messages d'erreur de `openConfig()`, décrits dans [Le driver en bref](#le-driver-en-bref). Comme calibrate_microphone, il ne s'arrête pas quand `Steami.begin()` ne reconnaît pas la release : le compteur n'en dépend pas.

Le programme s'arrête aussi, sans afficher le compteur, quand l'enregistrement échoue : `saveConfig()` affiche alors la raison, et dit si la zone est intacte ou si elle a pu être effacée (voir [Le driver en bref](#le-driver-en-bref)). Après un échec qui a pu effacer la zone, téléverser [show_config](#show_config) pour vérifier son état.

```cpp file=.external/arduino-steami/examples/STEAMI_CONFIG/boot_counter/boot_counter.ino

```

**Comment ça marche** : tout se passe dans `setup()`, et `loop()` est vide. Le programme attend la console comme [show_config](#show_config), appelle `Steami.begin()` sans tester son résultat, puis ouvre la zone avec `openConfig()`. `incrementBootCount()` ajoute 1 au compteur dans la copie en mémoire, en le comptant à 0 s'il manque, et `saveConfig()` réécrit toute la zone avec cette copie. Le nombre affiché vient de `bootCount()`, qui lit la copie en mémoire : le programme ne relit pas la zone après l'enregistrement.

D'après son en-tête, c'est la version Arduino de l'exemple MicroPython [boot_counter.py](/docs/software/micropython/exemples/steami-config#boot_counter), avec les mêmes étapes et le même message. Il y ajoute les précautions de `openConfig()` et de `saveConfig()`, que l'exemple MicroPython ne prend pas : celui-ci lit une zone sans JSON valide comme une zone vide, et la remplace par le seul compteur. Les deux exemples utilisent la même clé `bc` : sur la même carte, ils augmentent le même compteur.

<EssayerExemple
  id="STEAMI_CONFIG/boot_counter"
  confirmation="Ajoute 1 au compteur de démarrages (clé bc) dans la zone de configuration de la carte et réécrit les autres réglages de la zone. Recommence à chaque démarrage tant que le croquis reste sur la carte, et chaque enregistrement efface puis réécrit la mémoire flash du STM32F103."
/>

## populate_demo_config {#populate_demo_config}

:::danger Cet exemple remplace toute la zone de configuration

Après un appui sur le bouton **A**, il **remplace toute la zone** par des valeurs fictives, réservées aux essais et aux démonstrations : le code de révision, le nom de la carte, **toutes les calibrations enregistrées** (température, accéléromètre, magnétomètre, microphone) et le compteur de démarrages sont perdus, et rien ne permet de les retrouver ensuite. Avant de le lancer, téléverser [show_config](#show_config) et noter ce qu'il affiche, pour pouvoir réécrire ces valeurs.

:::

Les valeurs écrites ne sont pas neutres : les classes par fonction les appliquent ensuite comme de vraies calibrations (voir [Calibrations](../carte#calibrations)), et leurs mesures de température, d'accélération et de champ magnétique sont faussées. Le code de révision écrit, `131`, est celui d'une V1c. `Steami.begin()` lit la release dans la zone avant d'interroger les capteurs (voir [Comment la carte est reconnue](../carte#comment-la-carte-est-reconnue)) : une V1a ou une V1b est ensuite prise pour une V1c, et les classes par fonction y cherchent les composants de la V1c (voir [Quel composant pour quelle fonction](../carte#quel-composant-pour-quelle-fonction)), jusqu'à ce que la zone soit effacée avec [erase_config](#erase_config) ou qu'un bon code de révision y soit écrit (voir [Corriger le code de révision](../carte#corriger-le-code-de-révision)).

**Ce qu'on observe** : au démarrage, après la ligne `[STeaMi] Board …` de `Steami.begin()`, le programme lit la zone, puis écrit dans la console ce qu'il va faire et attend un appui pendant 10 secondes :

```text
=== Populate the config zone with demo values ===

This replaces the whole DAPLink config zone with fictitious values: the board name and revision, the calibrations and the boot counter are lost.
The board then applies the demo calibrations to its sensors and reads revision 131 (V1c) from the zone.
Press A within 10 s to write them; B (or no press) cancels.
```

La suite dépend du bouton :

- **A** : le programme remplace la zone, puis écrit `Demo config written. Run show_config to verify.` ;
- **B**, **MENU** ou un bouton du D-PAD : `Cancelled: nothing written.`, et la zone n'est pas touchée ;
- aucun appui pendant 10 secondes : `No press for 10 s: nothing written.`, et la zone n'est pas touchée.

Le programme ne fait plus rien ensuite. Tant que l'exemple reste sur la carte, chaque démarrage (bouton Reset, rebranchement) pose de nouveau la question, et rien n'est écrit sans appui sur **A** : téléverser ensuite un autre programme. Après l'écriture, [show_config](#show_config) affiche les valeurs de démonstration :

```text
Board revision: 131 (V1c, index 1)
Board name:     STeaMi Demo Board
Boot count:     42
Temperature calibration (gain / offset):
  hts221: (not set)
  lis2mdl: 0.9900 / 0.2000
  ism330dl: 1.0000 / 0.0000
  wsen_hids: 1.0200 / -0.3000
  wsen_pads: 0.9800 / 0.4000
  bme280: 1.0100 / -0.5000
Magnetometer hard iron: 10.50, -3.20, 1.70
Magnetometer soft iron: 1.02, 0.97, 1.05
Accelerometer offsets: 0.0100, -0.0200, 0.0300
```

Le programme s'arrête sans rien écrire dans la zone, avant de poser la question, sur les messages d'erreur de `openConfig()`, décrits dans [Le driver en bref](#le-driver-en-bref). Il ne s'arrête pas quand `Steami.begin()` ne reconnaît pas la release : les valeurs de démonstration n'en dépendent pas.

Le programme s'arrête aussi, après l'appui sur **A**, quand l'enregistrement échoue : `saveConfig()` affiche alors la raison, et dit si la zone est intacte ou si elle a pu être effacée (voir [Le driver en bref](#le-driver-en-bref)). Après un échec qui a pu effacer la zone, téléverser [show_config](#show_config) pour vérifier son état.

```cpp file=.external/arduino-steami/examples/STEAMI_CONFIG/populate_demo_config/populate_demo_config.ino

```

**Comment ça marche** : tout se passe dans `setup()`, et `loop()` est vide. Le programme attend la console comme [show_config](#show_config), appelle `Steami.begin()` sans tester son résultat, puis ouvre la zone avec `openConfig()`, comme les exemples de calibration, bien qu'il la remplace ensuite entièrement : une zone sans JSON valide est donc refusée (l'effacer d'abord avec [erase_config](#erase_config)), comme une zone qui paraît vide alors que la carte y avait lu des champs.

Il démarre ensuite les boutons avec `SteamiButtons` ; d'après le commentaire du code, **A**, **B** et **MENU** fonctionnent même si le D-PAD ne répond pas. Il attend un appui avec `buttons.waitForPress(10000)`, comme [erase_config](#erase_config) : seul un nouvel appui compte, et tout autre bouton que **A** annule.

Après **A**, la fonction `setDemoValues()` vide la copie en mémoire avec `clear()` : tous les champs lus par `openConfig()`, calibration du microphone comprise, en disparaissent. Elle y met ensuite les valeurs de démonstration, puis `saveConfig()` remplace toute la zone par cette copie :

- le code de révision `131` et le nom `STeaMi Demo Board` ;
- une calibration de température (gain / décalage) pour cinq capteurs : BME280 1,01 / −0,5, LIS2MDL 0,99 / +0,2, ISM330DL 1 / 0, WSEN-HIDS 1,02 / −0,3 et WSEN-PADS 0,98 / +0,4 ;
- une calibration du magnétomètre : décalages 10,5, −3,2 et 1,7, échelles 1,02, 0,97 et 1,05 ;
- une calibration de l'accéléromètre : décalages 0,01, −0,02 et 0,03 g ;
- un compteur de démarrages à 42.

L'exemple n'écrit ni calibration du microphone ni clé historique `hts`. Il ne relit pas la zone après l'enregistrement : son dernier message renvoie à show_config.

D'après son en-tête, c'est la version Arduino de l'exemple MicroPython [populate_demo_config.py](/docs/software/micropython/exemples/steami-config#populate_demo_config), avec les mêmes valeurs, la même confirmation et les mêmes messages, et les précautions de `openConfig()` et de `saveConfig()` en plus.

<EssayerExemple
  id="STEAMI_CONFIG/populate_demo_config"
  confirmation="Après un appui sur le bouton A, remplace toute la zone de configuration de la carte par des valeurs fictives : code de révision 131 (V1c), nom STeaMi Demo Board, calibrations de démonstration et compteur de démarrages à 42. Les valeurs précédentes, calibration du microphone comprise, sont perdues. La question revient à chaque démarrage tant que le croquis reste sur la carte."
/>

## erase_config {#erase_config}

:::danger Cet exemple efface toute la zone de configuration

Après un appui sur le bouton **A**, il efface **toute** la zone, et l'effacement est **définitif** : le code de révision, le nom de la carte, **toutes les calibrations enregistrées** (température, accéléromètre, magnétomètre, microphone) et le compteur de démarrages sont perdus, et rien ne permet de les retrouver ensuite. Avant de le lancer, téléverser [show_config](#show_config) et noter ce qu'il affiche, pour pouvoir réécrire ces valeurs.

:::

**Quand s'en servir** : quand un exemple qui écrit dans la zone (calibration, boot_counter ou populate_demo_config) la refuse avec `The config zone does not hold valid JSON: nothing changed.`, par exemple après un enregistrement interrompu (voir [Le driver en bref](#le-driver-en-bref)). Ces exemples ne réécrivent pas une telle zone ; une fois la zone effacée, le prochain d'entre eux en écrit une nouvelle.

**Ce qu'on observe** : au démarrage, le programme écrit dans la console ce qu'il va faire, puis attend un appui pendant 10 secondes :

```text
=== Erase the config zone ===

This erases the whole DAPLink config zone: the board name and revision, the calibrations and the boot counter are lost.
Press A within 10 s to erase it; B (or no press) cancels.
```

La suite dépend du bouton :

- **A** : le programme écrit `Erasing the config zone...`, efface la zone, puis écrit `Config zone erased: it is empty now. Run a calibrate_* example to write a new one.` ;
- **B**, **MENU** ou un bouton du D-PAD : `Cancelled: nothing erased.`, et la zone n'est pas touchée ;
- aucun appui pendant 10 secondes : `No press for 10 s: nothing erased.`, et la zone n'est pas touchée.

Le programme ne fait plus rien ensuite. Tant que l'exemple reste sur la carte, chaque démarrage (bouton Reset, rebranchement) pose de nouveau la question, et rien n'est effacé sans appui sur **A** : téléverser ensuite un autre programme, par exemple un exemple de calibration.

Le programme s'arrête sans rien effacer dans ces cas, et le message remplace la suite de la sortie :

- `Unknown board release: call Steami.begin(SteamiRelease::V1C) (or V1B, V1A).` : `Steami.begin()` n'a pas reconnu la carte ;
- `DAPLink bridge not detected.` : le STM32F103 n'a pas répondu sur le bus I²C ;
- `No config zone: update the DAPLink firmware of the board.`, après la ligne de titre : le firmware DAPLink n'a pas de zone de configuration ; le [mettre à jour](/docs/software/daplink#mise-à-jour-du-firmware).

Si l'effacement échoue sur le bus I²C, le programme écrit `The erase failed: the zone may be partly erased.` puis `Run this sketch again.` : appuyer sur Reset et confirmer de nouveau avec **A**.

```cpp file=.external/arduino-steami/examples/STEAMI_CONFIG/erase_config/erase_config.ino

```

**Comment ça marche** : tout se passe dans `setup()`, et `loop()` est vide. Le programme attend la console comme [show_config](#show_config) et appelle `Steami.begin()`. Il n'utilise pas `SteamiConfig` : il n'a rien à lire ni à réécrire, et passe directement par le driver du pont, `SteamiDaplinkBridge`. Il vérifie le pont avec `bridge.begin()`, démarre les boutons avec `SteamiButtons`, puis vérifie la présence de la zone avec `bridge.hasConfigZone()`, le même test que `config.begin()`.

Il attend ensuite un appui avec `buttons.waitForPress(10000)`, qui renvoie le bouton appuyé, ou `SteamiButton::NONE` au bout de 10 secondes. Seul un nouvel appui compte : un appui fait avant cette attente est oublié, et un bouton déjà enfoncé doit d'abord être relâché. Tout autre bouton que **A** annule. Après **A**, `bridge.clearConfig()` efface la zone ; le programme n'y écrit rien d'autre.

Une fois la zone vide, la bibliothèque ne trouve plus de code de révision ni de calibration au démarrage : les classes par fonction mesurent sans calibration (voir [Calibrations](../carte#calibrations)), et `Steami.begin()` reconnaît la carte d'après ses capteurs, ce qui ne distingue pas une V1a d'une V1b (voir [Comment la carte est reconnue](../carte#comment-la-carte-est-reconnue)). Pour réécrire le code de révision et le nom, voir [Corriger le code de révision](../carte#corriger-le-code-de-révision).

<EssayerExemple
  id="STEAMI_CONFIG/erase_config"
  confirmation="Après un appui sur le bouton A, efface toute la zone de configuration de la carte : code de révision, nom, toutes les calibrations et compteur de démarrages. L'effacement est définitif."
/>
