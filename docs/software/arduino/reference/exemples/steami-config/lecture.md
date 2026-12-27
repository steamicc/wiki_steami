---
title: 'Exemples STEAMI_CONFIG : lire la zone'
sidebar_position: 1
sidebar_label: 'Lire la zone'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

# Exemples STEAMI_CONFIG : lire la zone

## show_config {#show_config}

**Ce qu'on observe** : au démarrage, le programme écrit une seule fois dans la console le contenu de la zone de configuration, un champ par ligne. Chaque champ absent de la zone est suivi de `(not set)`. Par exemple, avec la zone donnée en exemple dans [Le pilote en bref](./index.md#le-driver-en-bref) :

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

[![Le programme lit la zone de configuration, gardée par le DAPLink, et écrit la révision, le nom de la carte et ses calibrations. Un champ absent est suivi de not set ou de none.](/img/diagrams/pilote-config-lire-arduino.svg)](pathname:///img/diagrams/pilote-config-lire-arduino.svg)

Avec une zone vide, chaque champ affiche `(not set)`. Le programme ne fait plus rien ensuite. Si la console reste vide, ou pour relire la zone, appuyer sur le bouton Reset de la carte.

Si la carte ne peut pas être lue, une seule ligne s'affiche, à la place des autres :

- `DAPLink bridge not detected.` : le STM32F103 n'a pas répondu sur le bus I²C, ou pas avec l'identifiant attendu ;
- `This board's DAPLink firmware has no config zone: update it.` : le firmware DAPLink n'a pas de zone de configuration, ou n'a pas répondu clairement au test de `config.begin()` ; le [mettre à jour](/docs/software/preparer/mettre-a-jour-daplink#mise-à-jour-du-firmware) ;
- `The config zone does not hold valid JSON.` : la zone contient un texte que le driver ne sait pas décoder.

```cpp file=.external/arduino-steami/examples/STEAMI_CONFIG/show_config/show_config.ino

```

**Comment ça marche** : tout se passe dans `setup()`, et `loop()` est vide. Le programme prévoit d'abord d'attendre la console série, au plus 2 secondes (`while (!Serial && millis() < 2000)`), une précaution utile sur les cartes à port USB natif. Sur la STeaMi, `Serial` passe par le DAPLink et se déclare prêt dès `Serial.begin()` : la boucle s'arrête aussitôt, le programme n'attend pas, et une console ouverte après le démarrage peut manquer ses lignes. Il franchit ensuite trois étapes, chacune pouvant arrêter le programme avec son message : `bridge.begin()` pour joindre le STM32F103, `config.begin()` pour s'assurer que son firmware a une zone de configuration, puis `config.load()` pour lire et décoder la zone. Il interroge enfin chaque champ, et écrit `(not set)` quand la fonction renvoie `false`.

Le code de révision est un nombre à trois chiffres : les centaines donnent la génération, les dizaines la release (1 pour a, 2 pour b, 3 pour c) et les unités l'indice du schéma, 0 pour un prototype (voir [Identifier sa version](/docs/hardware/revisions#identifier-sa-version)). La fonction `printRevision()` de l'exemple fait ce décodage elle-même : `131` s'affiche `131 (V1c, index 1)` et `130` s'affiche `130 (V1c, prototype)`. Un nombre qui n'est pas de la génération 1 ou dont la release n'est pas a, b ou c est suivi de `(unknown code)`, comme le `3` écrit par d'anciens exemples.

Les calibrations de température sont demandées pour les six capteurs que le driver connaît, quelle que soit la release de la carte. Le programme désigne chaque capteur par une constante du driver, comme `STEAMI_CONFIG_SENSOR_BME280`, qui vaut `"bme280"` : c'est ce nom qui s'affiche. Dans la zone, le même capteur est rangé sous une clé plus courte, `bme` ; le driver fait la correspondance. Le gain et le décalage s'affichent avec quatre décimales ; la température corrigée vaut `mesure × gain + décalage`.

Les décalages du magnétomètre sont en valeurs brutes du capteur et s'affichent avec deux décimales, comme ses échelles. Les décalages de l'accéléromètre, en g, s'affichent avec quatre décimales. Pour ces deux calibrations, une valeur qui manque dans la zone prend sa valeur neutre : 0 pour un décalage, 1 pour une échelle.

Une lecture ratée en cours de route, par exemple un bloc qui n'arrive pas, arrête la lecture sans signaler d'erreur. Si rien n'a été lu, la zone paraît vide, et chaque champ affiche `(not set)`. Si la lecture s'arrête au milieu du texte, celui-ci ne finit en général plus par `}` et le message `The config zone does not hold valid JSON.` s'affiche ; mais sur une zone longue, lue en plusieurs blocs, la coupure peut tomber juste après un `}` intérieur, et seuls les derniers champs disparaissent alors, sans message d'erreur. Une zone qui semble vide sur une carte calibrée, ou à laquelle manquent des calibrations attendues, mérite donc une seconde lecture, avec le bouton Reset, avant toute écriture.

La bibliothèque STeaMi n'écrit pas d'elle-même le compteur de démarrages `bc` : il n'apparaît que si un programme l'a écrit. Parmi les exemples, seuls [boot_counter](./remplacer-effacer.md#boot_counter), qui l'augmente de 1 avec `incrementBootCount()` puis `save()`, et [populate_demo_config](./remplacer-effacer.md#populate_demo_config), qui le met à 42, l'écrivent.

L'exemple show_config n'a pas de ligne pour la calibration du microphone (`mi`) : elle n'apparaît pas dans sa sortie, même quand la zone la contient. `getMicrophoneCalibration()` la lit dans un programme (voir [calibrate_microphone](./calibrations.md#calibrate_microphone)).

<EssayerExemple id="STEAMI_CONFIG/show_config" />
