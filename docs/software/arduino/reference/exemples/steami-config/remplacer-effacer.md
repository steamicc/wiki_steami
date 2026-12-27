---
title: 'Exemples STEAMI_CONFIG : réécrire ou effacer toute la zone'
sidebar_position: 4
sidebar_label: 'Réécrire ou effacer toute la zone'
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import TOCInline from '@theme/TOCInline';

# Exemples STEAMI_CONFIG : réécrire ou effacer toute la zone

<TOCInline toc={toc} maxHeadingLevel={2} />

## boot_counter {#boot_counter}

:::warning Cet exemple écrit dans la zone de configuration à chaque démarrage

À chaque démarrage de la carte (après le téléversement, avec le bouton Reset ou au rebranchement), il ajoute 1 au compteur de démarrages (clé `bc`) et **réécrit toute la zone** : les autres champs sont réécrits tels qu'ils ont été lus (voir les réserves de [Les précautions des exemples](./ecriture.md#les-précautions-des-exemples)). Chaque enregistrement efface la zone avant de l'écrire, et la mémoire flash du STM32F103 ne supporte qu'un nombre limité d'effacements : ne pas laisser l'exemple sur la carte, téléverser ensuite un autre programme, comme le demande l'en-tête de l'exemple.

:::

**Ce qu'on observe** : au démarrage, après la ligne `[STeaMi] Board …` que `Steami.begin()` écrit pour dire quelle release elle a reconnue, le programme écrit le compteur dans la console :

```text
Boot count: 1
```

[![Chaque démarrage de la carte ajoute 1 au compteur : Boot count: 1, puis Boot count: 2. Le nombre est gardé même carte débranchée.](/img/diagrams/pilote-config-compteur-arduino.svg)](pathname:///img/diagrams/pilote-config-compteur-arduino.svg)

Le nombre augmente de 1 à chaque démarrage : appuyer sur le bouton Reset pour le voir grandir. Sur une zone sans compteur, il vaut 1 ; sur une zone vide, la ligne `The config zone is empty: a new one is written.` le précède. Le compteur ne compte que les démarrages faits pendant que l'exemple est sur la carte. [show_config](./lecture.md#show_config) l'affiche aussi, sur sa ligne `Boot count:`. Le programme ne fait plus rien ensuite.

Le programme s'arrête sans rien écrire dans la zone, et sans la ligne `Boot count:`, sur les messages d'erreur de `openConfig()`, décrits dans [Les précautions des exemples](./ecriture.md#les-précautions-des-exemples). Comme calibrate_microphone, il ne s'arrête pas quand `Steami.begin()` ne reconnaît pas la release : le compteur n'en dépend pas.

Le programme s'arrête aussi, sans afficher le compteur, quand l'enregistrement échoue : `saveConfig()` affiche alors la raison, et dit si la zone est intacte ou si elle a pu être effacée (voir [Les précautions des exemples](./ecriture.md#les-précautions-des-exemples)). Après un échec qui a pu effacer la zone, téléverser [show_config](./lecture.md#show_config) pour vérifier son état.

```cpp file=.external/arduino-steami/examples/STEAMI_CONFIG/boot_counter/boot_counter.ino

```

**Comment ça marche** : tout se passe dans `setup()`, et `loop()` est vide. Le programme attend la console comme [show_config](./lecture.md#show_config), appelle `Steami.begin()` sans tester son résultat, puis ouvre la zone avec `openConfig()`. `incrementBootCount()` ajoute 1 au compteur dans la copie en mémoire, en le comptant à 0 s'il manque, et `saveConfig()` réécrit toute la zone avec cette copie. Le nombre affiché vient de `bootCount()`, qui lit la copie en mémoire : le programme ne relit pas la zone après l'enregistrement.

D'après son en-tête, c'est la version Arduino de l'exemple MicroPython [boot_counter.py](/docs/software/micropython/reference/exemples/steami-config/remplacer-effacer#boot_counter), avec les mêmes étapes et le même message. Il y ajoute les précautions de `openConfig()` et de `saveConfig()`, que l'exemple MicroPython ne prend pas : celui-ci lit une zone sans JSON valide comme une zone vide, et la remplace par le seul compteur. Les deux exemples utilisent la même clé `bc` : sur la même carte, ils augmentent le même compteur.

<EssayerExemple
  id="STEAMI_CONFIG/boot_counter"
  confirmation="Ajoute 1 au compteur de démarrages (clé bc) dans la zone de configuration de la carte et réécrit les autres réglages de la zone. Recommence à chaque démarrage tant que le croquis reste sur la carte, et chaque enregistrement efface puis réécrit la mémoire flash du STM32F103."
/>

## populate_demo_config {#populate_demo_config}

:::danger Cet exemple remplace toute la zone de configuration

Après un appui sur le bouton **A**, il **remplace toute la zone** par des valeurs fictives, réservées aux essais et aux démonstrations : le code de révision, le nom de la carte, **toutes les calibrations enregistrées** (température, accéléromètre, magnétomètre, microphone) et le compteur de démarrages sont perdus, et rien ne permet de les retrouver ensuite. Avant de le lancer, téléverser [show_config](./lecture.md#show_config) et noter ce qu'il affiche, pour pouvoir réécrire ces valeurs.

:::

Les valeurs écrites ne sont pas neutres : les classes par fonction les appliquent ensuite comme de vraies calibrations (voir [Calibrations](../../../explorer/avance/carte/index.md#calibrations)), et leurs mesures de température, d'accélération et de champ magnétique sont faussées. Le code de révision écrit, `131`, est celui d'une V1c. `Steami.begin()` lit la release dans la zone avant d'interroger les capteurs (voir [Comment la carte est reconnue](../../../explorer/avance/carte/index.md#comment-la-carte-est-reconnue)) : une V1a ou une V1b est ensuite prise pour une V1c, et les classes par fonction y cherchent les composants de la V1c (voir [Quel composant pour quelle fonction](/docs/software/arduino/explorer/avance/carte/classes#quel-composant-pour-quelle-fonction)), jusqu'à ce que la zone soit effacée avec [erase_config](#erase_config) ou qu'un bon code de révision y soit écrit (voir [Corriger le code de révision](/docs/software/arduino/explorer/avance/carte/messages#corriger-le-code-de-révision)).

**Ce qu'on observe** : au démarrage, après la ligne `[STeaMi] Board …` de `Steami.begin()`, le programme lit la zone, puis écrit dans la console ce qu'il va faire et attend un appui pendant 10 secondes :

```text
=== Populate the config zone with demo values ===

This replaces the whole DAPLink config zone with fictitious values: the board name and revision, the calibrations and the boot counter are lost.
The board then applies the demo calibrations to its sensors and reads revision 131 (V1c) from the zone.
Press A within 10 s to write them; B (or no press) cancels.
```

[![Le programme demande une confirmation. Le bouton A remplace la zone par des valeurs de démonstration. Le bouton B annule, et sans appui pendant 10 secondes rien n'est écrit.](/img/diagrams/pilote-config-demo-arduino.svg)](pathname:///img/diagrams/pilote-config-demo-arduino.svg)

La suite dépend du bouton :

- **A** : le programme remplace la zone, puis écrit `Demo config written. Run show_config to verify.` ;
- **B**, **MENU** ou un bouton du D-PAD : `Cancelled: nothing written.`, et la zone n'est pas touchée ;
- aucun appui pendant 10 secondes : `No press for 10 s: nothing written.`, et la zone n'est pas touchée.

Le programme ne fait plus rien ensuite. Tant que l'exemple reste sur la carte, chaque démarrage (bouton Reset, rebranchement) pose de nouveau la question, et rien n'est écrit sans appui sur **A** : téléverser ensuite un autre programme. Après l'écriture, [show_config](./lecture.md#show_config) affiche les valeurs de démonstration :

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

Le programme s'arrête sans rien écrire dans la zone, avant de poser la question, sur les messages d'erreur de `openConfig()`, décrits dans [Les précautions des exemples](./ecriture.md#les-précautions-des-exemples). Il ne s'arrête pas quand `Steami.begin()` ne reconnaît pas la release : les valeurs de démonstration n'en dépendent pas.

Le programme s'arrête aussi, après l'appui sur **A**, quand l'enregistrement échoue : `saveConfig()` affiche alors la raison, et dit si la zone est intacte ou si elle a pu être effacée (voir [Les précautions des exemples](./ecriture.md#les-précautions-des-exemples)). Après un échec qui a pu effacer la zone, téléverser [show_config](./lecture.md#show_config) pour vérifier son état.

```cpp file=.external/arduino-steami/examples/STEAMI_CONFIG/populate_demo_config/populate_demo_config.ino

```

**Comment ça marche** : tout se passe dans `setup()`, et `loop()` est vide. Le programme attend la console comme [show_config](./lecture.md#show_config), appelle `Steami.begin()` sans tester son résultat, puis ouvre la zone avec `openConfig()`, comme les exemples de calibration, bien qu'il la remplace ensuite entièrement : une zone sans JSON valide est donc refusée (l'effacer d'abord avec [erase_config](#erase_config)), comme une zone qui paraît vide alors que la carte y avait lu des champs.

Il démarre ensuite les boutons avec `SteamiButtons` ; d'après le commentaire du code, **A**, **B** et **MENU** fonctionnent même si le D-PAD ne répond pas. Il attend un appui avec `buttons.waitForPress(10000)`, comme [erase_config](#erase_config) : seul un nouvel appui compte, et tout autre bouton que **A** annule.

Après **A**, la fonction `setDemoValues()` vide la copie en mémoire avec `clear()` : tous les champs lus par `openConfig()`, calibration du microphone comprise, en disparaissent. Elle y met ensuite les valeurs de démonstration, puis `saveConfig()` remplace toute la zone par cette copie :

- le code de révision `131` et le nom `STeaMi Demo Board` ;
- une calibration de température (gain / décalage) pour cinq capteurs : BME280 1,01 / −0,5, LIS2MDL 0,99 / +0,2, ISM330DL 1 / 0, WSEN-HIDS 1,02 / −0,3 et WSEN-PADS 0,98 / +0,4 ;
- une calibration du magnétomètre : décalages 10,5, −3,2 et 1,7, échelles 1,02, 0,97 et 1,05 ;
- une calibration de l'accéléromètre : décalages 0,01, −0,02 et 0,03 g ;
- un compteur de démarrages à 42.

L'exemple n'écrit ni calibration du microphone ni clé historique `hts`. Il ne relit pas la zone après l'enregistrement : son dernier message renvoie à show_config.

D'après son en-tête, c'est la version Arduino de l'exemple MicroPython [populate_demo_config.py](/docs/software/micropython/reference/exemples/steami-config/remplacer-effacer#populate_demo_config), avec les mêmes valeurs, la même confirmation et les mêmes messages, et les précautions de `openConfig()` et de `saveConfig()` en plus.

<EssayerExemple
  id="STEAMI_CONFIG/populate_demo_config"
  confirmation="Après un appui sur le bouton A, remplace toute la zone de configuration de la carte par des valeurs fictives : code de révision 131 (V1c), nom STeaMi Demo Board, calibrations de démonstration et compteur de démarrages à 42. Les valeurs précédentes, calibration du microphone comprise, sont perdues. La question revient à chaque démarrage tant que le croquis reste sur la carte."
/>

## erase_config {#erase_config}

:::danger Cet exemple efface toute la zone de configuration

Après un appui sur le bouton **A**, il efface **toute** la zone, et l'effacement est **définitif** : le code de révision, le nom de la carte, **toutes les calibrations enregistrées** (température, accéléromètre, magnétomètre, microphone) et le compteur de démarrages sont perdus, et rien ne permet de les retrouver ensuite. Avant de le lancer, téléverser [show_config](./lecture.md#show_config) et noter ce qu'il affiche, pour pouvoir réécrire ces valeurs.

:::

**Quand s'en servir** : quand un exemple qui écrit dans la zone (calibration, boot_counter ou populate_demo_config) la refuse avec `The config zone does not hold valid JSON: nothing changed.`, par exemple après un enregistrement interrompu (voir [Les précautions des exemples](./ecriture.md#les-précautions-des-exemples)). Ces exemples ne réécrivent pas une telle zone ; une fois la zone effacée, le prochain d'entre eux en écrit une nouvelle.

**Ce qu'on observe** : au démarrage, le programme écrit dans la console ce qu'il va faire, puis attend un appui pendant 10 secondes :

```text
=== Erase the config zone ===

This erases the whole DAPLink config zone: the board name and revision, the calibrations and the boot counter are lost.
Press A within 10 s to erase it; B (or no press) cancels.
```

[![Le programme demande une confirmation. Le bouton A efface la zone de configuration. Le bouton B annule, et sans appui pendant 10 secondes rien n'est effacé.](/img/diagrams/pilote-config-effacer-arduino.svg)](pathname:///img/diagrams/pilote-config-effacer-arduino.svg)

La suite dépend du bouton :

- **A** : le programme écrit `Erasing the config zone...`, efface la zone, puis écrit `Config zone erased: it is empty now. Run a calibrate_* example to write a new one.` ;
- **B**, **MENU** ou un bouton du D-PAD : `Cancelled: nothing erased.`, et la zone n'est pas touchée ;
- aucun appui pendant 10 secondes : `No press for 10 s: nothing erased.`, et la zone n'est pas touchée.

Le programme ne fait plus rien ensuite. Tant que l'exemple reste sur la carte, chaque démarrage (bouton Reset, rebranchement) pose de nouveau la question, et rien n'est effacé sans appui sur **A** : téléverser ensuite un autre programme, par exemple un exemple de calibration.

Le programme s'arrête sans rien effacer dans ces cas, et le message remplace la suite de la sortie :

- `Unknown board release: call Steami.begin(SteamiRelease::V1C) (or V1B, V1A).` : `Steami.begin()` n'a pas reconnu la carte ;
- `DAPLink bridge not detected.` : le STM32F103 n'a pas répondu sur le bus I²C ;
- `No config zone: update the DAPLink firmware of the board.`, après la ligne de titre : le firmware DAPLink n'a pas de zone de configuration ; le [mettre à jour](/docs/software/preparer/mettre-a-jour-daplink#mise-à-jour-du-firmware).

Si l'effacement échoue sur le bus I²C, le programme écrit `The erase failed: the zone may be partly erased.` puis `Run this sketch again.` : appuyer sur Reset et confirmer de nouveau avec **A**.

```cpp file=.external/arduino-steami/examples/STEAMI_CONFIG/erase_config/erase_config.ino

```

**Comment ça marche** : tout se passe dans `setup()`, et `loop()` est vide. Le programme attend la console comme [show_config](./lecture.md#show_config) et appelle `Steami.begin()`. Il n'utilise pas `SteamiConfig` : il n'a rien à lire ni à réécrire, et passe directement par le driver du pont, `SteamiDaplinkBridge`. Il vérifie le pont avec `bridge.begin()`, démarre les boutons avec `SteamiButtons`, puis vérifie la présence de la zone avec `bridge.hasConfigZone()`, le même test que `config.begin()`.

Il attend ensuite un appui avec `buttons.waitForPress(10000)`, qui renvoie le bouton appuyé, ou `SteamiButton::NONE` au bout de 10 secondes. Seul un nouvel appui compte : un appui fait avant cette attente est oublié, et un bouton déjà enfoncé doit d'abord être relâché. Tout autre bouton que **A** annule. Après **A**, `bridge.clearConfig()` efface la zone ; le programme n'y écrit rien d'autre.

Une fois la zone vide, la bibliothèque ne trouve plus de code de révision ni de calibration au démarrage : les classes par fonction mesurent sans calibration (voir [Calibrations](../../../explorer/avance/carte/index.md#calibrations)), et `Steami.begin()` reconnaît la carte d'après ses capteurs, ce qui ne distingue pas une V1a d'une V1b (voir [Comment la carte est reconnue](../../../explorer/avance/carte/index.md#comment-la-carte-est-reconnue)). Pour réécrire le code de révision et le nom, voir [Corriger le code de révision](/docs/software/arduino/explorer/avance/carte/messages#corriger-le-code-de-révision).

<EssayerExemple
  id="STEAMI_CONFIG/erase_config"
  confirmation="Après un appui sur le bouton A, efface toute la zone de configuration de la carte : code de révision, nom, toutes les calibrations et compteur de démarrages. L'effacement est définitif."
/>
