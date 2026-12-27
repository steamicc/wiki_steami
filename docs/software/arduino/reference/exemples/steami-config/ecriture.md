---
title: 'Exemples STEAMI_CONFIG : écrire dans la zone'
sidebar_position: 2
sidebar_label: 'Écrire dans la zone'
---

# Exemples STEAMI_CONFIG : écrire dans la zone

Cette page complète [Le pilote en bref](./index.md#le-driver-en-bref) : elle décrit comment le driver enregistre la zone, et les précautions que prennent les exemples qui y écrivent.

## Les fonctions d'écriture

Le driver sait aussi écrire la zone. Les exemples de calibration, boot_counter et populate_demo_config s'en servent, show_config non :

- `setTemperatureCalibration(capteur, gain, décalage)`, `setAccelerometerCalibration(ox, oy, oz)`, `setMagnetometerCalibration(hx, hy, hz, sx, sy, sz)` et `setMicrophoneCalibration(décalage)` changent un champ dans la copie gardée en mémoire, en remplaçant la valeur qu'il avait. `clearTemperatureCalibration(capteur)` retire la calibration de température d'un capteur, et `clearMicrophoneCalibration()` celle du microphone. Rien n'est encore écrit sur la carte.
- `setBoardRevision(code)`, `setBoardName(nom)` et `setBootCount(nombre)` changent de même le code de révision, le nom et le compteur de démarrages. `incrementBootCount()` ajoute 1 au compteur, en le comptant à 0 s'il manque, et renvoie la nouvelle valeur. `clear()` retire tous les champs de la copie, qui est alors celle d'une zone vide. Ces fonctions non plus n'écrivent rien sur la carte.
- `save()` efface toute la zone, puis y réécrit **tous** les champs gardés en mémoire, ceux que `load()` a lus comme ceux qui viennent d'être changés. La zone est en mémoire flash, qui ne se réécrit pas sans être effacée : `save()` ne peut pas savoir, avant d'effacer, que l'écriture réussira. Elle fait donc d'abord toutes les vérifications qui ne touchent pas la zone : le pont, la présence de la zone sur le firmware DAPLink, et la taille du texte, qui doit rester sous 1024 octets, la taille de la zone. `save()` ne réécrit que les champs que le driver connaît (ceux du [tableau des clés](./index.md#le-driver-en-bref)) : toute autre clé déposée dans la zone par un autre outil disparaît. Un programme compilé avec une bibliothèque trop ancienne pour connaître `mi`, comme un ancien exemple de calibration, efface donc la calibration du microphone en enregistrant.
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

## Les précautions des exemples

[![En haut, le programme lit la zone avec load(), change le nom dans la copie en mémoire, puis appelle save() : la révision et les calibrations sont conservées. En bas, le programme n'a pas lu la zone : la copie ne contient que le nouveau nom, et save() fait disparaître la révision et les calibrations. save() efface toute la zone, puis réécrit toute la copie.](/img/diagrams/reference-ecrire-zone-arduino.svg)](pathname:///img/diagrams/reference-ecrire-zone-arduino.svg)

Comme `save()` réécrit toute la zone, un programme qui change un seul champ doit d'abord lire la zone avec `load()`, sinon il efface les autres. Le risque vient d'une lecture ratée : elle ne signale pas d'erreur et laisse une zone qui paraît vide (voir [show_config](./lecture.md#show_config)). Les quatre exemples de calibration, boot_counter et populate_demo_config ouvrent donc la zone avec la même fonction, `openConfig()`, qui prend ses précautions :

1. elle vérifie le pont avec `bridge.begin()`, puis la présence de la zone avec `config.begin()`, et sinon écrit `DAPLink bridge not detected.` ou `No config zone: update the DAPLink firmware of the board.` ;
2. elle lit la zone avec `load()`, et jusqu'à trois fois, 200 ms d'écart, tant que la zone paraît vide ; un texte qui n'est pas du JSON valide arrête l'exemple avec `The config zone does not hold valid JSON: nothing changed.` : la zone reste alors telle quelle, et ces exemples ne la réécrivent pas tant qu'elle n'a pas été effacée avec [erase_config](./remplacer-effacer.md#erase_config) ;
3. si la zone paraît toujours vide alors que la configuration de la carte, celle que renvoie `Steami.config()`, a des champs, elle arrête l'exemple, sans rien écrire, avec `The config zone reads empty, but the board read it at startup: nothing changed, reset the board and try again.` ;
4. sinon, une zone vide est acceptée, avec le message `The config zone is empty: a new one is written.`

`Steami.config()` lit la zone au premier appel, puis renvoie la même copie. Dans ces exemples, `Steami.begin()` l'a déjà lue pour reconnaître la carte (voir [Comment la carte est reconnue](../../../explorer/avance/carte/index.md#comment-la-carte-est-reconnue)) : l'étape 3 compare donc la nouvelle lecture à celle du démarrage. Quand la release est forcée, `Steami.begin()` ne lit pas la zone, et `Steami.config()` la lit à ce moment.

Ces précautions ne couvrent pas une lecture coupée juste après un `}` intérieur, qui perd les derniers champs sans paraître vide (voir [show_config](./lecture.md#show_config)) : `save()` les effacerait. Sur une carte qui a déjà des réglages, téléverser d'abord show_config et vérifier que tout s'affiche.

Ces six exemples enregistrent ensuite avec une autre fonction commune, `saveConfig()` :

1. elle appelle `save()` ; en cas d'échec, elle écrit, après une ligne vide, `Save failed:` suivi d'une espace, du texte de `saveErrorText()` et d'un point, par exemple `Save failed: the settings do not fit in the config zone, nothing written.` ;
2. si la zone n'a pas été touchée (`NO_CONFIG_ZONE` ou `TOO_LARGE`), elle ajoute `The config zone was not changed: nothing saved.` et l'exemple s'arrête ;
3. si la zone a pu être effacée (`ERASE_FAILED` ou `WRITE_FAILED`), elle attend 200 ms, écrit `Saving again...` et rappelle `save()`, avec la copie toujours en mémoire, trois essais en tout ; dès qu'un essai réussit, l'exemple continue normalement ;
4. après trois échecs, elle écrit `The config zone may now be empty: the settings it held (board name, revision, calibrations) are lost and must be saved again. Run this sketch again; if it reports that the zone does not hold valid JSON, erase the zone first with the erase_config example.` et l'exemple s'arrête.

D'après le code, relancer l'exemple après ce dernier message n'enregistre que ce qu'il écrit lui-même (sa calibration, le compteur de démarrages ou les valeurs de démonstration) : le code de révision, le nom et les autres calibrations perdus sont à réécrire par un programme (voir [Corriger le code de révision](/docs/software/arduino/explorer/avance/carte/messages#corriger-le-code-de-révision)), d'après ce que show_config affichait avant. Couper l'alimentation ou appuyer sur Reset pendant un enregistrement peut aussi laisser la zone vide ou coupée.

Les exemples calibrate_temperature, calibrate_accelerometer et erase_config commencent par `Steami.begin()`, qui reconnaît la release de la carte. S'il n'y arrive pas, ils écrivent `Unknown board release: call Steami.begin(SteamiRelease::V1C) (or V1B, V1A).` et ne font rien d'autre. calibrate_microphone appelle aussi `Steami.begin()`, mais continue sur une release inconnue : le microphone est le même sur toutes les releases. boot_counter et populate_demo_config continuent de même : le compteur et les valeurs de démonstration ne dépendent pas de la release. show_config, lui, ne l'appelle pas. Pour écrire un code de révision ou une calibration par son propre programme, voir [Corriger le code de révision](/docs/software/arduino/explorer/avance/carte/messages#corriger-le-code-de-révision).
