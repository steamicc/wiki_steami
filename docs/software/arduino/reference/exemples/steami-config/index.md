---
title: Exemples STEAMI_CONFIG
sidebar_label: STEAMI_CONFIG (configuration du DAPLink)
---

import TOCInline from '@theme/TOCInline';

# Exemples STEAMI_CONFIG : zone de configuration du DAPLink

La STeaMi a deux microcontrôleurs : le STM32WB55, qui exécute les programmes, et le STM32F103, qui exécute le firmware [DAPLink](/docs/software/reference/daplink) et gère la liaison USB avec l'ordinateur. Le firmware DAPLink réserve dans la mémoire flash du STM32F103 une **zone de configuration** de 1 Ko, qui garde des informations propres à chaque carte : son code de révision, son nom et les calibrations de ses capteurs. Ces informations y sont écrites sous forme de texte JSON, et le programme de la carte les lit par le bus I²C interne.

![Le STM32WB55, qui exécute le programme, lit et écrit la zone de configuration par le bus I²C interne. Cette zone de 1 Ko se trouve dans le STM32F103, qui gère l'USB : elle garde le code de révision, le nom de la carte, les calibrations et un compteur de démarrages.](/img/diagrams/accueil-config.svg)

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

Comme la zone se trouve dans le STM32F103, et non dans le STM32WB55, elle ne change pas quand un nouveau programme est téléversé, MicroPython compris. Le STM32F103 est présenté sur la page [STM32F103CBT6, microcontrôleur interface](/docs/hardware/main-components/stm32f103), et la façon dont sa mémoire flash est découpée, sur la page [Interface USB (DAPLink)](/docs/software/reference/daplink/flash-f103).

Les trois révisions relient le STM32F103 au [bus I²C interne](/docs/hardware/pin-mapping/internal-bus#bus-i2c-interne-i2c1). Les exemples accèdent à la zone de configuration par ce bus. Leur fonctionnement sur V1a reste à vérifier. Sur une carte où le STM32F103 ne répond pas sur ce bus, chaque exemple écrit `DAPLink bridge not detected.` La zone de configuration, elle, dépend de la version du firmware DAPLink : les firmwares plus anciens n'en ont pas, et il faut alors [mettre à jour le firmware](/docs/software/preparer/mettre-a-jour-daplink#mise-à-jour-du-firmware). Une zone présente ne contient pas forcément tous les champs : d'après la page [Révisions de la carte](/docs/hardware/revisions#identifier-sa-version), les cartes déjà distribuées n'ont pas encore de code de révision.

Ces exemples sont ceux de la bibliothèque STeaMi, dans **Fichier → Exemples → STeaMi → STEAMI_CONFIG** de l'Arduino IDE. Ils écrivent leurs messages en anglais, sur le moniteur série à 115200 bauds. Ils n'utilisent pas l'écran : il garde l'image laissée par le programme précédent, ce n'est pas une panne. La bibliothèque se sert elle-même de cette zone : elle y lit le code de révision pour reconnaître la carte (voir [Comment la carte est reconnue](../../../explorer/avance/carte/index.md#comment-la-carte-est-reconnue)), et les classes par fonction y prennent les calibrations de leurs capteurs (voir [Calibrations](../../../explorer/avance/carte/index.md#calibrations)). Ici, les exemples accèdent à la zone directement : avec le driver `SteamiConfig`, ou, pour erase_config, avec le seul driver du pont.

[show_config](./lecture.md#show_config) ne fait que lire la zone. Trois exemples, [calibrate_temperature](./calibrations.md#calibrate_temperature), [calibrate_accelerometer](./calibrations.md#calibrate_accelerometer) et [calibrate_microphone](./calibrations.md#calibrate_microphone), mesurent un capteur puis **écrivent sa calibration dans la zone** : elle remplace celle qui y était enregistrée, et reste sur la carte après un nouveau téléversement ou une coupure de l'alimentation. Ils n'enregistrent rien d'une mesure ratée (erreur de lecture, ou aucun niveau sonore pour le microphone), ni, pour l'accéléromètre, d'une carte nettement mal posée. Une mesure seulement faussée peut en revanche être enregistrée : les limites de ces contrôles sont données avec chaque exemple. La calibration du magnétomètre (la boussole) s'enregistre avec l'exemple [CompassCalibration](/docs/software/arduino/reference/exemples/steami-board/mouvement/calibration-boussole) de la classe `SteamiCompass`. Deux autres exemples écrivent aussi dans la zone : [boot_counter](./remplacer-effacer.md#boot_counter) ajoute 1 au compteur de démarrages à chaque démarrage de la carte, et [populate_demo_config](./remplacer-effacer.md#populate_demo_config) **remplace toute la zone** par des valeurs fictives, après une confirmation sur les boutons. Le dernier, [erase_config](./remplacer-effacer.md#erase_config), **efface toute la zone** après une confirmation sur les boutons : c'est le moyen de repartir d'une zone que les exemples qui écrivent refusent.

## Le pilote en bref {#le-driver-en-bref}

Les exemples utilisent deux drivers : `SteamiDaplinkBridge`, qui parle au STM32F103 par le bus I²C, et `SteamiConfig`, qui lit et écrit la zone de configuration à travers lui.

- `SteamiDaplinkBridge bridge(Steami.wire());` crée le driver du pont sur le [bus I²C interne](../../../explorer/broches/i2c/index.md#le-bus-ic-interne) de la carte, où le STM32F103 répond à l'adresse `0x3B`. `SteamiConfig config(bridge);` crée le driver de la zone de configuration, qui passera par ce pont.
- `bridge.begin()` vérifie que le STM32F103 répond sur le bus, puis lit son identifiant, qui doit valoir `0x4C`. Sinon, il renvoie `false`.
- `config.begin()` refait ce contrôle, puis vérifie que le firmware DAPLink possède une zone de configuration. Les firmwares qui n'en ont pas se bloquent quand ils reçoivent une commande de configuration accompagnée de paramètres : le driver ne leur en envoie donc jamais. Il leur demande à la place une opération sans risque, la lecture du secteur 0 de la mémoire flash externe, avec un numéro de secteur sur deux octets. Un firmware récent la fait sans erreur ; un firmware sans zone de configuration n'attend qu'un octet pour ce numéro et signale une erreur. Un firmware qui annonce la commande GET_VERSION dans son registre d'état (release 2026-11-29.5 et suivantes) a toujours la zone : le driver ne lui envoie pas cette lecture (voir [Exemples DAPLINK_BRIDGE](../daplink-bridge.md#le-driver-en-bref)). Si la réponse n'est pas un « pas d'erreur » net, `config.begin()` renvoie `false`.
- `config.load()` lit le texte de la zone et le décode. Le STM32F103 envoie la zone par blocs, et le driver s'arrête au premier octet `0xFF`, la valeur d'une mémoire flash effacée, qui marque la fin du texte. Le driver garde ensuite en mémoire, dans l'objet `config`, chaque champ trouvé. Une zone vide n'est pas une erreur : `load()` renvoie `true`, sans aucun champ. `load()` renvoie `false` si le texte ne commence pas par `{` ou ne finit pas par `}`, ou si une calibration de température n'a pas ses deux valeurs. Une entrée `mi` sans décalage `o` numérique est au contraire ignorée, sans erreur : les autres champs sont lus.
- `boardRevision()`, `boardName()`, `bootCount()`, `getTemperatureCalibration()`, `getMagnetometerCalibration()`, `getAccelerometerCalibration()` et `getMicrophoneCalibration()` ne lisent plus rien sur la carte : elles donnent la copie faite par `load()`. Chacune renvoie `true` et remplit la variable passée en paramètre quand le champ est dans la zone, et `false` sinon, sans toucher à cette variable.

Le texte de la zone est court : chaque champ a une clé de quelques lettres. Dans `tc`, chaque capteur a sa propre clé : `mag` pour le LIS2MDL, `ism` pour l'ISM330DL, `hid` pour le WSEN-HIDS, `pad` pour le WSEN-PADS et `bme` pour le BME280. La clé `hts`, lue et écrite sous le nom `hts221`, est une clé historique : d'anciens outils de calibration y rangeaient la calibration du capteur d'humidité à l'adresse `0x5F`, qui est le WSEN-HIDS. Aucune carte STeaMi ne porte de HTS221. La section [Calibrations](../../../explorer/avance/carte/index.md#calibrations) de la page Reconnaître la carte indique quelles calibrations les classes par fonction appliquent.

| Clé    | Contenu                                                                               | Fonction de lecture             |
| ------ | ------------------------------------------------------------------------------------- | ------------------------------- |
| `rev`  | code de révision de la carte, un nombre entier                                        | `boardRevision()`               |
| `name` | nom de la carte, un texte                                                             | `boardName()`                   |
| `bc`   | compteur de démarrages, un entier positif ou nul                                      | `bootCount()`                   |
| `tc`   | calibrations de température, une par capteur : gain `g` et décalage `o`               | `getTemperatureCalibration()`   |
| `cm`   | calibration du magnétomètre : décalages `hx`, `hy`, `hz` et échelles `sx`, `sy`, `sz` | `getMagnetometerCalibration()`  |
| `ca`   | calibration de l'accéléromètre : décalages `ox`, `oy`, `oz`, en g                     | `getAccelerometerCalibration()` |
| `mi`   | calibration du microphone : décalage `o` du niveau, en dB                             | `getMicrophoneCalibration()`    |

MicroPython écrit la clé `mi` sous la même forme, par exemple `"mi":{"o":2.5}`.

Par exemple, une zone qui contient `{"rev":131,"name":"STeaMi-01","tc":{"bme":{"g":1,"o":-0.5}}}` donne un code de révision, un nom et une calibration de température pour le BME280, et rien d'autre.

Le driver sait aussi écrire la zone. Ses fonctions d'écriture, les erreurs de `save()` et les précautions que prennent les exemples avant et après un enregistrement, avec les fonctions communes `openConfig()` et `saveConfig()`, sont décrites dans [Écrire dans la zone](./ecriture.md).

## show_config {#show_config}

show_config lit la zone et affiche chacun de ses champs, sans rien écrire. Il est décrit dans [Lire la zone](./lecture.md#show_config).

## calibrate_temperature {#calibrate_temperature}

calibrate_temperature aligne les capteurs de température de la carte sur un capteur de référence et enregistre leurs calibrations. Il est décrit dans [Calibrer les capteurs](./calibrations.md#calibrate_temperature).

## calibrate_accelerometer {#calibrate_accelerometer}

calibrate_accelerometer mesure les décalages de l'accéléromètre, carte à plat, et les enregistre. Il est décrit dans [Calibrer les capteurs](./calibrations.md#calibrate_accelerometer).

## calibrate_microphone {#calibrate_microphone}

calibrate_microphone compare le niveau sonore mesuré à celui d'un sonomètre de référence et enregistre l'écart. Il est décrit dans [Calibrer les capteurs](./calibrations.md#calibrate_microphone).

## boot_counter {#boot_counter}

boot_counter ajoute 1 au compteur de démarrages et réécrit toute la zone. Il est décrit dans [Réécrire ou effacer toute la zone](./remplacer-effacer.md#boot_counter).

## populate_demo_config {#populate_demo_config}

populate_demo_config remplace toute la zone par des valeurs fictives, après une confirmation sur les boutons. Il est décrit dans [Réécrire ou effacer toute la zone](./remplacer-effacer.md#populate_demo_config).

## erase_config {#erase_config}

erase_config efface toute la zone, après une confirmation sur les boutons. Il est décrit dans [Réécrire ou effacer toute la zone](./remplacer-effacer.md#erase_config).
