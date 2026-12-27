---
title: Exemples STEAMI_CONFIG
sidebar_label: STEAMI_CONFIG (zone de configuration)
---

import TOCInline from '@theme/TOCInline';
import micropython from '@site/micropython.json';

# Exemples STEAMI_CONFIG : zone de configuration du DAPLink

La STeaMi a deux microcontrôleurs : le STM32WB55, qui exécute MicroPython, et le STM32F103, qui exécute le firmware [DAPLink](/docs/software/reference/daplink) et gère la liaison USB avec l'ordinateur. Le firmware DAPLink réserve dans la mémoire flash du STM32F103 une **zone de configuration** de 1 Ko, qui garde des informations propres à chaque carte : son code de révision, son nom, les calibrations de ses capteurs et un compteur de démarrages. Ces informations y sont écrites sous forme de texte JSON, et un programme MicroPython les lit par le [bus I²C interne](/docs/software/micropython/explorer/broches/i2c#bus-interne-i2c1), avec le driver `steami_config`.

![Le STM32WB55, qui exécute le programme, lit et écrit la zone de configuration par le bus I²C interne. Cette zone de 1 Ko se trouve dans le STM32F103, qui gère l'USB : elle garde le code de révision, le nom de la carte, les calibrations et un compteur de démarrages.](/img/diagrams/accueil-config.svg)

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

Comme la zone se trouve dans le STM32F103, et non dans le STM32WB55, elle ne change pas quand MicroPython est installé ou mis à jour, ni quand les fichiers de la carte sont effacés (voir [Ce qui survit à une mise à jour](/docs/software/micropython/explorer/fichiers#ce-qui-survit-à-une-mise-à-jour)). Le STM32F103 est présenté sur la page [STM32F103CBT6, microcontrôleur interface](/docs/hardware/main-components/stm32f103), et la façon dont sa mémoire flash est découpée, sur la page [Interface USB (DAPLink)](/docs/software/reference/daplink/flash-f103). La page [Stockage](/docs/software/micropython/explorer/fichiers/configuration) explique comment lire et modifier la zone dans un programme.

Les trois révisions relient le STM32F103 au [bus I²C interne](/docs/hardware/pin-mapping/internal-bus#bus-i2c-interne-i2c1). Les exemples accèdent à la zone de configuration par ce bus. Leur fonctionnement sur V1a reste à vérifier. La zone de configuration dépend aussi de la version du firmware DAPLink : les firmwares plus anciens n'en ont pas, et il faut alors [mettre à jour le firmware](/docs/software/preparer/mettre-a-jour-daplink#mise-à-jour-du-firmware). Une zone présente ne contient pas forcément tous les champs : d'après la page [Révisions de la carte](/docs/hardware/revisions#identifier-sa-version), les cartes déjà distribuées n'ont pas encore de code de révision.

Ces exemples sont ceux de la bibliothèque [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib), dans le dossier <a href={`https://github.com/steamicc/micropython-steami-lib/tree/${micropython.version}/lib/steami_config/examples`}><code>lib/steami_config/examples</code></a>, à la version suivie par le wiki. Chacun se lance depuis sa page avec le bouton **Essayer sur la carte** placé au-dessus de son code (voir [Premier essai pas à pas](/docs/software/micropython/demarrer/premier-essai)) : la console s'ouvre sous le programme. Ils écrivent leurs messages en anglais, puis s'arrêtent d'eux-mêmes. Ils n'utilisent pas l'écran : il garde l'image du programme précédent, ce n'est pas une panne. calibrate_temperature.py, calibrate_microphone.py, populate_demo_config.py et erase_config.py passent par la couche `steami`, qui écrit d'abord une ligne pour dire quelle release elle a reconnue, par exemple `[STeaMi] Board V1c (read from the board config, revision 131)`.

[show_config.py](./lecture.md#show_config) ne fait que lire la zone : son bouton le lance sans rien demander. Tous les autres **écrivent dans la zone de configuration**, et leur bouton ouvre d'abord un encart qui dit ce qui sera modifié ; l'exemple n'est lancé qu'après **Lancer quand même** (voir [Programmes qui modifient la carte](/docs/software/micropython/outils/essayer-sur-la-carte#programmes-qui-modifient-la-carte)) :

- trois exemples, [calibrate_temperature.py](./calibrations.md#calibrate_temperature), [calibrate_accelerometer.py](./calibrations.md#calibrate_accelerometer) et [calibrate_microphone.py](./calibrations.md#calibrate_microphone), mesurent un capteur puis **écrivent sa calibration dans la zone** : elle remplace celle qui y était enregistrée, et reste sur la carte après un redémarrage ou une coupure de l'alimentation. Ils n'enregistrent rien d'une mesure ratée, ni, pour l'accéléromètre, d'une carte nettement mal posée. Une mesure seulement faussée peut en revanche être enregistrée : les limites de ces contrôles sont données avec chaque exemple. La calibration du magnétomètre (la boussole) s'enregistre avec l'exemple [compass_calibration.py](/docs/software/micropython/reference/exemples/steami-board/mouvement/calibration-boussole) de la couche `steami` ;
- [boot_counter.py](./remplacer-effacer.md#boot_counter) ajoute 1 au compteur de démarrages et réécrit la zone ;
- [populate_demo_config.py](./remplacer-effacer.md#populate_demo_config) **remplace toute la zone** par des valeurs fictives, après une confirmation sur les boutons ;
- le dernier, [erase_config.py](./remplacer-effacer.md#erase_config), **efface toute la zone** après une confirmation sur les boutons : c'est le moyen de repartir d'une zone que les exemples de calibration refusent.

Lancé depuis sa page, un exemple tourne une seule fois, dans la mémoire vive de la carte, sans y être enregistré (voir [Un programme lancé sans être enregistré](/docs/software/micropython/outils/essayer-sur-la-carte#un-programme-lancé-sans-être-enregistré)) : il ne recommence pas au démarrage suivant. Ce qu'il a écrit dans la zone, en revanche, reste. Ne pas cliquer sur **Arrêter**, ni appuyer sur le bouton Reset de la carte, ni la débrancher pendant un enregistrement : entre l'effacement de la zone et son écriture, la zone est vide.

## Le pilote en bref {#le-driver-en-bref}

Les exemples utilisent deux drivers : `daplink_bridge`, qui parle au STM32F103 par le bus I²C, et `steami_config`, qui lit et écrit la zone de configuration à travers lui.

- `DaplinkBridge(I2C("I2CINT"))` crée le driver du pont sur le bus I²C interne de la carte, où le STM32F103 répond à l'adresse `0x3B`. `SteamiConfig(bridge)` crée le driver de la zone de configuration, qui passera par ce pont. Créer ces objets ne touche pas la carte : le pont n'est interrogé qu'au premier appel qui lit ou écrit (voir [DaplinkBridge](/docs/software/reference/daplink/api-micropython#daplinkbridge)).
- `bridge.has_config_zone()` renvoie `True` quand le firmware DAPLink a une zone de configuration. Les firmwares qui n'en ont pas se bloquent quand ils reçoivent une commande de la zone : la méthode ne leur en envoie pas, et un programme doit l'appeler avant de lire ou d'écrire la zone. Elle renvoie aussi `False` quand le STM32F103 ne répond pas sur le bus.
- `config.load()` lit le texte de la zone et le décode. Le STM32F103 envoie la zone par blocs de 256 octets, et le driver s'arrête au premier octet `0xFF`, la valeur d'une mémoire flash effacée, qui marque la fin du texte. Une zone vide donne une configuration vide. Un texte qui n'est pas du JSON valide donne aussi une configuration vide, sans erreur. Une erreur de bus lève `OSError`.
- `config.load_strict()` lit la zone comme `load()`, mais lève `ValueError` quand elle ne contient pas un objet JSON valide ; la copie en mémoire reste alors telle qu'elle était.
- `config.is_empty()` renvoie `True` quand la copie en mémoire n'a aucun champ : une zone vide, mais aussi une lecture ratée.
- `board_revision`, `board_name`, `get_boot_count()`, `get_temperature_calibration(capteur)`, `get_magnetometer_calibration()`, `get_accelerometer_calibration()` et `get_microphone_calibration()` ne lisent plus rien sur la carte : elles donnent la copie faite par `load()`. Chacune renvoie la valeur du champ, un dictionnaire pour les calibrations, ou `None` quand le champ n'est pas dans la zone.

Le texte de la zone est court : chaque champ a une clé de quelques lettres. Dans `tc`, chaque capteur a sa propre clé : `mag` pour le LIS2MDL, `ism` pour l'ISM330DL, `hid` pour le WSEN-HIDS, `pad` pour le WSEN-PADS et `bme` pour le BME280. La clé `hts`, lue et écrite sous le nom `hts221`, est une clé historique : d'anciens outils de calibration y rangeaient la calibration du capteur d'humidité à l'adresse `0x5F`, qui est le WSEN-HIDS. Aucune carte STeaMi ne porte de HTS221. Les bibliothèques MicroPython et Arduino lisent et écrivent les mêmes clés : une calibration faite avec l'une sert à l'autre.

| Clé    | Contenu                                                                               | Lecture                            |
| ------ | ------------------------------------------------------------------------------------- | ---------------------------------- |
| `rev`  | code de révision de la carte, un nombre entier                                        | `board_revision`                   |
| `name` | nom de la carte, un texte                                                             | `board_name`                       |
| `bc`   | compteur de démarrages, un entier                                                     | `get_boot_count()`                 |
| `tc`   | calibrations de température, une par capteur : gain `g` et décalage `o`               | `get_temperature_calibration(nom)` |
| `cm`   | calibration du magnétomètre : décalages `hx`, `hy`, `hz` et échelles `sx`, `sy`, `sz` | `get_magnetometer_calibration()`   |
| `ca`   | calibration de l'accéléromètre : décalages `ox`, `oy`, `oz`, en g                     | `get_accelerometer_calibration()`  |
| `mi`   | calibration du microphone : décalage `o` du niveau, en dB                             | `get_microphone_calibration()`     |

Par exemple, une zone qui contient `{"rev":131,"name":"STeaMi-01","tc":{"bme":{"g":1,"o":-0.5}}}` donne un code de révision, un nom et une calibration de température pour le BME280, et rien d'autre. Le format complet est décrit dans [DAPLink : Format JSON de la config zone](/docs/software/reference/daplink/api-micropython#format-json-de-la-config-zone).

La couche `steami` lit elle-même la zone : `Steami.config()` renvoie la `SteamiConfig` de la carte, chargée au premier appel avec `load()`, ou `None` quand le firmware DAPLink n'a pas de zone de configuration ou que le pont ne répond pas. `Steami.begin()` y lit le code de révision pour reconnaître la release, et les classes de `steami` y prennent les calibrations de leurs capteurs à leur démarrage (voir [Une calibration appliquée sans rien faire](/docs/software/micropython/explorer/fichiers/calibrations#une-calibration-appliquée-sans-rien-faire)).

Le driver sait aussi écrire la zone. Ses fonctions d'écriture, les erreurs de `save()` et les précautions que prennent les exemples avant et après un enregistrement, avec les fonctions communes `open_config()` et `save_config()`, sont décrites dans [Écrire dans la zone](./ecriture.md).

## show_config.py {#show_config}

show_config.py lit la zone et affiche chacun de ses champs, sans rien écrire. Il est décrit dans [Lire la zone](./lecture.md#show_config).

## calibrate_temperature.py {#calibrate_temperature}

calibrate_temperature.py aligne les capteurs de température de la carte sur un capteur de référence et enregistre leurs calibrations. Il est décrit dans [Calibrer les capteurs](./calibrations.md#calibrate_temperature).

## calibrate_accelerometer.py {#calibrate_accelerometer}

calibrate_accelerometer.py mesure les décalages de l'accéléromètre, carte à plat, et les enregistre. Il est décrit dans [Calibrer les capteurs](./calibrations.md#calibrate_accelerometer).

## calibrate_microphone.py {#calibrate_microphone}

calibrate_microphone.py compare le niveau sonore mesuré à celui d'un sonomètre de référence et enregistre l'écart. Il est décrit dans [Calibrer les capteurs](./calibrations.md#calibrate_microphone).

## boot_counter.py {#boot_counter}

boot_counter.py ajoute 1 au compteur de démarrages et réécrit toute la zone. Il est décrit dans [Réécrire ou effacer toute la zone](./remplacer-effacer.md#boot_counter).

## populate_demo_config.py {#populate_demo_config}

populate_demo_config.py remplace toute la zone par des valeurs fictives, après une confirmation sur les boutons. Il est décrit dans [Réécrire ou effacer toute la zone](./remplacer-effacer.md#populate_demo_config).

## erase_config.py {#erase_config}

erase_config.py efface toute la zone, après une confirmation sur les boutons. Il est décrit dans [Réécrire ou effacer toute la zone](./remplacer-effacer.md#erase_config).
