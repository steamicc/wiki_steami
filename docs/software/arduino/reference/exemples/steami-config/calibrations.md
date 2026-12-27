---
title: 'Exemples STEAMI_CONFIG : calibrer les capteurs'
sidebar_position: 3
sidebar_label: 'Calibrer les capteurs'
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import TOCInline from '@theme/TOCInline';

# Exemples STEAMI_CONFIG : calibrer les capteurs

<TOCInline toc={toc} maxHeadingLevel={2} />

## calibrate_temperature {#calibrate_temperature}

:::warning Cet exemple écrit dans la zone de configuration

Il **remplace** les calibrations de température déjà enregistrées pour les capteurs qu'il mesure, y compris celle du capteur de référence, remise à gain 1 et décalage 0 : une calibration de ce capteur faite d'après un thermomètre est perdue. Les autres champs de la zone sont réécrits tels qu'ils ont été lus (voir les réserves de [Les précautions des exemples](./ecriture.md#les-précautions-des-exemples)). Tant que l'exemple reste sur la carte, chaque démarrage (bouton Reset, rebranchement) refait la calibration et réécrit la zone : téléverser ensuite un autre programme.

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

[![Sur une V1c, la référence est le BME280 : 23.41 C. Le LIS2MDL lit 25.12 C : son décalage est −1.71. Après la calibration, les trois capteurs donnent presque la même température.](/img/diagrams/pilote-config-temperature-arduino.svg)](pathname:///img/diagrams/pilote-config-temperature-arduino.svg)

La référence dépend de la release : le BME280 (`bme280`) sur une V1c, dont les autres capteurs sont le LIS2MDL et l'ISM330DL ; le WSEN-HIDS (`wsen_hids`) sur une V1a ou une V1b, dont les autres capteurs sont le WSEN-PADS, le LIS2MDL et l'ISM330DL. Un capteur qui ne répond pas est suivi de `does not answer, skipped` : son ancienne calibration reste dans la zone. Le programme ne fait plus rien ensuite.

Le programme s'arrête sans rien écrire dans la zone dans ces cas, et le message remplace la suite de la sortie :

- `The reference sensor bme280 does not answer.` (ou `wsen_hids`) : le capteur de référence n'a pas répondu ;
- les messages de `Steami.begin()` et de `openConfig()`, décrits dans [Les précautions des exemples](./ecriture.md#les-précautions-des-exemples).

Le programme s'arrête aussi, après avoir affiché les valeurs mesurées, quand l'enregistrement échoue : `saveConfig()` affiche alors la raison, et dit si la zone est intacte ou si elle a pu être effacée (voir [Les précautions des exemples](./ecriture.md#les-précautions-des-exemples)). Après un échec qui a pu effacer la zone, téléverser [show_config](./lecture.md#show_config) pour vérifier son état.

Si la zone a été écrite mais ne peut pas être relue, le programme écrit `The config zone could not be read back.` à la place de la vérification.

```cpp file=.external/arduino-steami/examples/STEAMI_CONFIG/calibrate_temperature/calibrate_temperature.ino

```

**Comment ça marche** : tout se passe dans `setup()`, et `loop()` est vide. Le programme attend la console comme [show_config](./lecture.md#show_config), appelle `Steami.begin()`, puis ouvre la zone avec `openConfig()`. Il choisit la liste des capteurs selon la release (`Steami.isV1c()`) ; le premier de la liste est la référence. Chaque capteur est lu par le driver partagé de la carte, comme `Steami.bme280()`, à travers une fonction `measure()` qui retire d'abord toute calibration du driver (`setTemperatureOffset(0)`, qui remet aussi le gain à 1).

Le programme lit une première fois chaque capteur, puis attend 200 ms pour laisser au LIS2MDL et à l'ISM330DL le temps de préparer une mesure. Il lit ensuite la référence, une seule fois, et lui donne la calibration neutre : gain 1, décalage 0. Il retire aussi la clé historique `hts` : sur une V1a ou une V1b, la carte l'appliquerait au WSEN-HIDS à la place de `hid`, quand celle-ci est neutre. Pour chacun des autres capteurs, il fait une seule mesure et calcule `décalage = référence − mesure`, avec un gain de 1 : corrigée, la mesure du capteur vaut celle de la référence. Après `save()`, il relit la zone avec `load()`, applique à chaque driver sa calibration avec `applyTemperatureCalibration()`, et refait une mesure.

Chaque décalage repose sur une seule mesure de chaque capteur : un écart passager, par exemple une main posée près de la carte, se retrouve dans le décalage, et la calibration est alors à refaire. L'exemple ne corrige pas la référence elle-même : il aligne les capteurs de la carte sur elle. Pour corriger la référence d'après un thermomètre, enregistrer son gain et son décalage avec `setTemperatureCalibration()` puis `save()` (voir [Calibrations](../../../explorer/avance/carte/index.md#calibrations)).

Les classes par fonction appliquent les calibrations `bme`, `hid` et `pad` (voir [Calibrations](../../../explorer/avance/carte/index.md#calibrations)). Aucune n'applique celles de `mag` et `ism` : elles servent aux programmes qui lisent la température du LIS2MDL ou de l'ISM330DL avec leur driver et `applyTemperatureCalibration()`. Sur une V1c, l'exemple ne change donc pas la température donnée par `SteamiTemperature`, sauf si le BME280 avait déjà une calibration : l'exemple la remplace par la calibration neutre.

<EssayerExemple
  id="STEAMI_CONFIG/calibrate_temperature"
  confirmation="Remplace les calibrations de température enregistrées dans la zone de configuration de la carte, remet celle du capteur de référence à gain 1 et décalage 0, efface l'ancienne calibration du capteur HTS221 et réécrit les autres réglages de la zone. Recommence à chaque démarrage tant que le croquis reste sur la carte."
/>

## calibrate_accelerometer {#calibrate_accelerometer}

:::warning Cet exemple écrit dans la zone de configuration

Il **remplace** la calibration de l'accéléromètre déjà enregistrée (clé `ca`). Les autres champs de la zone sont réécrits tels qu'ils ont été lus (voir les réserves de [Les précautions des exemples](./ecriture.md#les-précautions-des-exemples)). Tant que l'exemple reste sur la carte, chaque démarrage (bouton Reset, rebranchement) refait la mesure et réécrit la zone, dès que la carte est à peu près à plat, écran vers le haut. L'exemple refuse une carte nettement penchée, posée sur un bord ou écran vers le bas, mais une carte penchée de quelques degrés ou tenue en main, encore dans la tolérance, enregistre une calibration fausse. Téléverser ensuite un autre programme.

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

[![Carte à plat, écran vers le haut, immobile : le programme mesure 0.012, −0.020 et −0.985 g. L'attendu est 0, 0 et −1 g : les décalages calculés sont 0.012, −0.020 et 0.015 g.](/img/diagrams/pilote-config-accelerometre-arduino.svg)](pathname:///img/diagrams/pilote-config-accelerometre-arduino.svg)

Quatre autres groupes de trois lignes suivent, puis `Done! Calibration is stored and will be restored at next boot.` Le programme ne fait plus rien ensuite.

Le programme s'arrête sans rien écrire dans la zone dans ces cas, et le message remplace la suite de la sortie :

- `The ISM330DL does not answer.` : l'accéléromètre n'a pas répondu ;
- `No reading from the accelerometer: nothing saved.` : aucune des 100 lectures n'a réussi ;
- les messages de `Steami.begin()` et de `openConfig()`, décrits dans [Les précautions des exemples](./ecriture.md#les-précautions-des-exemples).

Il s'arrête aussi sans rien écrire, juste après la moyenne mesurée, quand la carte n'est pas à plat, écran vers le haut. La moyenne est acceptée seulement si chaque axe reste à 0,15 g au plus de (0, 0, −1 g) : `ax` et `ay` entre −0,15 et +0,15 g, `az` entre −1,15 et −0,85 g. Sinon, le programme écrit, après une ligne vide et à la place des décalages :

```text
The board is not lying flat, screen up: nothing saved.
It lies screen down: turn it over.
Lay the board on a level table, screen up (az close to -1 g, ax and ay close to 0), keep it still, and run the sketch again (reset the board).
```

La deuxième ligne n'apparaît que si `az` dépasse +0,5 g : la carte est alors écran vers le bas. Pour recommencer, poser la carte comme demandé et appuyer sur Reset.

Le programme s'arrête enfin, après avoir affiché les décalages calculés, quand l'enregistrement échoue : `saveConfig()` affiche alors la raison, et dit si la zone est intacte ou si elle a pu être effacée (voir [Les précautions des exemples](./ecriture.md#les-précautions-des-exemples)). Après un échec qui a pu effacer la zone, téléverser [show_config](./lecture.md#show_config) pour vérifier son état.

Si la zone a été écrite mais ne peut pas être relue, le programme écrit `The calibration could not be read back.` à la place de la vérification.

```cpp file=.external/arduino-steami/examples/STEAMI_CONFIG/calibrate_accelerometer/calibrate_accelerometer.ino

```

**Comment ça marche** : tout se passe dans `setup()`, et `loop()` est vide. Après `Steami.begin()` et `openConfig()`, le programme prend le driver partagé de l'accéléromètre, `Steami.ism330dl()`, et lui retire tout décalage avec `setAccelOffset(0, 0, 0)`, pour mesurer l'accélération brute. Il fait 100 lectures en g avec `accelerationG()`, à 20 ms d'écart, et calcule la moyenne de celles qui ont réussi.

Posée à plat, écran vers le haut, la carte doit mesurer (0, 0, −1 g) : seule la pesanteur agit, le long de l'axe Z. Les décalages sont donc l'écart à ces valeurs : `ox` vaut la moyenne sur X, `oy` la moyenne sur Y, et `oz` la moyenne sur Z plus 1 g. Le driver retire ensuite ces décalages de chaque mesure. Le programme les enregistre avec `setAccelerometerCalibration()` puis `save()`, relit la zone avec `load()`, applique la calibration relue au driver avec `applyAccelerometerCalibration()`, et affiche les décalages que le driver utilise (`accelOffset()`) avant les cinq mesures corrigées.

Avant de calculer ces décalages, le programme vérifie avec `isFlatScreenUp()` que la moyenne est bien celle d'une carte à plat, écran vers le haut, à 0,15 g près sur chaque axe (`FLAT_TOLERANCE_G`). Une carte penchée, posée sur un bord ou retournée donnerait des « décalages » qui contiennent son inclinaison : écran vers le bas, par exemple, la moyenne sur Z vaut environ +1 g et `oz` vaudrait environ 2 g. D'après le code, la tolérance laisse passer une petite inclinaison : 0,15 g sur X ou sur Y correspond à environ 8,6° autour d'un seul axe, et cette inclinaison entre alors dans les décalages.

La vérification se fait dans la même position que la mesure : elle ne révèle pas une carte un peu penchée, puisque les mesures corrigées affichent quand même environ (0, 0, −1 g). Si `ox` ou `oy` dépasse nettement quelques centièmes de g, poser la carte sur une table plane et refaire la calibration.

La classe `SteamiAccelerometer` applique cette calibration au démarrage (voir [Calibrations](../../../explorer/avance/carte/index.md#calibrations)).

<EssayerExemple
  id="STEAMI_CONFIG/calibrate_accelerometer"
  confirmation="Remplace la calibration de l'accéléromètre enregistrée dans la zone de configuration de la carte et réécrit les autres réglages de la zone. Recommence à chaque démarrage, carte à plat, tant que le croquis reste sur la carte."
/>

## calibrate_microphone {#calibrate_microphone}

:::warning Cet exemple écrit dans la zone de configuration

Il **remplace** la calibration du microphone déjà enregistrée (clé `mi`), le décalage que la classe `SteamiMicrophone` ajoute au niveau estimé. Les autres champs de la zone sont réécrits tels qu'ils ont été lus (voir les réserves de [Les précautions des exemples](./ecriture.md#les-précautions-des-exemples)). Tant que l'exemple reste sur la carte, chaque démarrage (bouton Reset, rebranchement) refait la mesure et réécrit la zone, quel que soit le son de la pièce. L'exemple ne vérifie pas que le décalage calculé est vraisemblable : sans le son de référence, ou avec une référence fausse, il enregistre une calibration fausse. Téléverser ensuite un autre programme.

:::

**Avant de le lancer** : il faut un **sonomètre de référence** et un son stable, joué par un haut-parleur, pas une voix. L'en-tête de l'exemple accepte un son pur ou un bruit, mais un bruit limité à une bande autour de 1 kHz est plus sûr (voir plus bas). Tenir le sonomètre à côté de la carte, lire le niveau du son en dB SPL, l'écrire dans la constante `REFERENCE_DB_SPL` en tête du croquis, puis téléverser le croquis sans changer le son. Dans l'exemple, cette constante vaut 70 dB SPL : le bouton **Essayer sur la carte** de cette page envoie cette version, qui ne convient qu'à un son mesuré à 70 dB SPL. Pour une autre valeur, modifier le croquis dans l'Arduino IDE avant de le téléverser.

La carte ne pondère pas le son, alors qu'un sonomètre réglé en dB(A) atténue les sons graves. Autour de 1 kHz, la pondération A change peu le niveau : prendre un bruit limité à une bande autour de 1 kHz, et pas un son pur, dont les réflexions de la pièce faussent la comparaison. Les conseils pour étalonner et le résultat d'un étalonnage sur une V1c sont dans [Ce que vaut l'estimation](/docs/software/arduino/explorer/son/microphone/niveau#ce-que-vaut-lestimation).

**Ce qu'on observe** : au démarrage, le programme écrit dans la console la référence, puis mesure le niveau sonore pendant 5 secondes. Il écrit la moyenne mesurée et le décalage calculé, enregistre ce décalage, relit la zone, l'applique et mesure de nouveau pendant 5 secondes : la moyenne affichée après la calibration doit être proche de la référence. Par exemple (valeurs données pour l'exemple) :

```text
Reference: 70.0 dB SPL. Measuring for 5 s, keep the sound steady...
  before: 67.3 dB SPL -> offset +2.7 dB

Calibration saved.

Verification (after reload), measuring for 5 s...
  after: 70.0 dB SPL
```

[![Un haut-parleur joue un son régulier, mesuré à 70 dB. La carte lit 67.3 dB : le décalage est +2.7 dB. Après la calibration, elle lit 70.0 dB.](/img/diagrams/pilote-config-microphone-arduino.svg)](pathname:///img/diagrams/pilote-config-microphone-arduino.svg)

Le décalage est écrit avec son signe, `+` ou `-`, et un chiffre après le point. Si aucune fenêtre n'a donné de niveau pendant la vérification, la dernière ligne devient `after: no level measured`. Le programme ne fait plus rien ensuite.

Le programme s'arrête sans rien écrire dans la zone dans ces cas, et le message remplace la suite de la sortie :

- `No microphone: no answer` : le microphone n'envoie aucun son ; la bibliothèque écrit avant ce message `E10` (voir [Microphone](../steami-board/batterie-son/microphone.md)) ;
- `The microphone stopped.` : juste après le démarrage, `steamiImp34dt05()` n'a pas rendu le driver partagé, parce que le microphone ne tourne plus et ne redémarre pas ;
- `No level measured: nothing saved.`, après la ligne `Reference:` : aucune fenêtre n'a donné de niveau pendant les 5 secondes de mesure ;
- les messages de `openConfig()`, décrits dans [Les précautions des exemples](./ecriture.md#les-précautions-des-exemples).

Dans ces cas, l'ancienne calibration du microphone reste dans la zone. Contrairement aux autres exemples de calibration, celui-ci ne s'arrête pas quand `Steami.begin()` ne reconnaît pas la release : le microphone est le même sur toutes les releases.

Le programme s'arrête aussi, après avoir affiché le décalage calculé, quand l'enregistrement échoue : `saveConfig()` affiche alors la raison, et dit si la zone est intacte ou si elle a pu être effacée (voir [Les précautions des exemples](./ecriture.md#les-précautions-des-exemples)). Après un échec qui a pu effacer la zone, téléverser [show_config](./lecture.md#show_config) pour vérifier son état.

Si la zone a été écrite mais ne peut pas être relue, le programme écrit `The config zone could not be read back.` à la place de la vérification ; si la zone relue n'a pas de calibration du microphone, `The config zone read back holds no microphone calibration.`

```cpp file=.external/arduino-steami/examples/STEAMI_CONFIG/calibrate_microphone/calibrate_microphone.ino

```

**Comment ça marche** : tout se passe dans `setup()`, et `loop()` est vide. Le programme attend la console comme [show_config](./lecture.md#show_config), appelle `Steami.begin()`, puis ouvre la zone avec `openConfig()`. Il règle la fenêtre du microphone à 200 ms avec `setWindow()` et le démarre avec `begin()`. Ce démarrage applique la calibration `mi` enregistrée par un essai précédent : le programme prend donc le driver partagé avec `steamiImp34dt05()`, lui retire tout décalage avec `setLevelOffset(0)`, et retire la calibration de la copie en mémoire avec `clearMicrophoneCalibration()`. Rien n'est encore écrit sur la carte.

La fonction `averageLevel()` lit `read()` à chaque fenêtre terminée (`levelReady()`) pendant 5 secondes, soit environ 25 fenêtres de 200 ms, et renvoie la moyenne de ces niveaux en dB SPL, ou `NAN` si aucune n'a donné de niveau. Le décalage vaut `référence − moyenne` : ajouté au niveau estimé, il donne celui du sonomètre. Le programme l'enregistre avec `setMicrophoneCalibration()` puis `saveConfig()`, relit la zone avec `load()`, applique au driver la calibration relue avec `applyMicrophoneCalibration()`, et refait la moyenne.

La vérification se fait avec le même son : elle montre que le décalage a été enregistré et appliqué, pas que la référence était juste. Un son qui change pendant la mesure, une voix ou un bruit de la pièce entrent dans la moyenne, et donc dans le décalage : refaire alors la calibration.

La classe `SteamiMicrophone` applique cette calibration au démarrage du microphone, pour tous ses objets ; `setOffset()` s'y ajoute, en mémoire seulement (voir [Le décalage et la calibration](/docs/software/arduino/explorer/son/microphone/reglages#le-décalage-et-la-calibration)). La bibliothèque MicroPython lit la même clé, sous la même forme : sur la même carte, une calibration enregistrée ici est aussi appliquée à ses programmes, et inversement.

<EssayerExemple
  id="STEAMI_CONFIG/calibrate_microphone"
  confirmation="Remplace la calibration du microphone enregistrée dans la zone de configuration de la carte par un décalage calculé pour un son de référence de 70 dB SPL, et réécrit les autres réglages de la zone. Recommence à chaque démarrage tant que le croquis reste sur la carte."
/>
