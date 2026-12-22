---
title: Exemples à essayer
sidebar_label: Exemples
sidebar_position: 3
---

<!-- cspell:ignore aioble -->

# Exemples à essayer sur la carte

La bibliothèque [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib) est livrée avec des exemples, rangés par composant (dans le dépôt : `lib/<pilote>/examples/`). Ces pages les reprennent un par un, pour comprendre ce que fait chacun et comment il se sert du pilote de son composant. Pour chaque exemple, on trouve :

- **Ce qu'on observe** sur la carte, et ce qu'il faut faire pour que l'exemple réagisse ;
- **Matériel**, quand l'exemple demande plus que la carte ;
- le code complet de l'exemple ;
- **Comment ça marche** : les fonctions du pilote qu'il appelle et ce qu'elles montrent du composant ;
- un bouton pour le lancer sur la carte depuis la page.

Il n'y a rien à installer à la main : les pilotes sont déjà dans le firmware MicroPython de la carte, et le code affiché vient de la version de la bibliothèque gelée dans le firmware que le wiki propose d'installer. Les pages se lisent aussi sans carte.

## Essayer un exemple

Pour un premier essai, le guide [Premier essai pas à pas](../../demarrer/premier-essai.md) montre chaque étape en images, et la page [Premier essai pas à pas](../../demarrer/premier-essai.md) décrit le bouton en détail. En résumé, avec **Chrome** ou **Edge** sur un ordinateur :

1. Brancher la carte à l'ordinateur avec un câble USB qui transporte les données (certains câbles ne servent qu'à la charge).
2. Fermer Thonny ou `mpremote` s'ils sont ouverts : ils occupent la carte.
3. Au-dessus du code d'un exemple, cliquer sur **Essayer sur la carte**. Le navigateur ouvre une fenêtre de connexion : choisir **STeaMi CMSIS-DAP**, puis cliquer sur **Connexion**. La carte n'est choisie qu'une fois : tous les exemples de la page s'essaient ensuite sans recommencer et, même après un rechargement de la page, la carte déjà autorisée est reprise sans la fenêtre de choix, tant qu'elle est la seule STeaMi autorisée qui est branchée.
4. Le wiki vérifie la carte, propose d'installer MicroPython s'il manque ou s'il est trop ancien (voir [Installer MicroPython, si la carte le demande](../../demarrer/premier-essai.md#3-installer-micropython-si-la-carte-le-demande)), puis lance l'exemple. La console s'ouvre sous l'exemple et affiche ce qu'il écrit avec `print()`.
5. Cliquer sur **Arrêter** pour interrompre l'exemple. Lancer un autre exemple de la page arrête d'abord celui qui tourne. Le bouton **Déconnecter** libère la carte : Thonny, `mpremote` ou un Codespace peut alors s'en servir.

L'exemple tourne dans la mémoire vive de la carte, sans être enregistré : le `main.py` de la carte et ses fichiers ne sont pas touchés, et la carte retrouve son propre programme au prochain démarrage (voir [Un programme lancé sans être enregistré](../../demarrer/premier-essai.md#un-programme-lancé-sans-être-enregistré)). Seuls quelques exemples modifient la carte de façon durable : ils demandent une confirmation (voir [Exemples qui modifient la carte](#exemples-qui-modifient-la-carte)).

Avec un navigateur qui ne sait pas parler à la carte par USB (Firefox, Safari), le bouton est remplacé par un renvoi vers [Thonny](../../outils/thonny/index.md) et [mpremote](../../outils/mpremote/index.md) : copier l'exemple dans Thonny, ou l'enregistrer dans un fichier et le lancer avec `mpremote run`. Un exemple sans bouton se lance de la même façon.

Si le bouton ne fonctionne pas, la page [Dépannage du bouton Essayer sur la carte](../../demarrer/premier-essai.md#dépannage) donne les causes connues : carte absente de la fenêtre de connexion, accès refusé sous Linux sans règle `udev`, carte occupée par un autre onglet ou par un autre outil.

Pour modifier un exemple, le copier dans [Thonny](../../outils/thonny/premiers-pas.md#2-lancer-un-premier-programme), ou l'enregistrer dans un fichier et le lancer avec [mpremote](../../outils/mpremote/commandes.md#run--lancer-un-fichier). Pour qu'il démarre seul à chaque mise sous tension, l'enregistrer sur la carte sous le nom `main.py` (voir [Un programme lancé sans être enregistré](../../demarrer/premier-essai.md#un-programme-lancé-sans-être-enregistré)).

## Les composants

Les composants dépendent de la release de la carte (voir [Révisions de la carte](/docs/hardware/revisions)). La colonne **Module** donne le nom à importer dans un programme.

### Sur la V1c

La V1c est la carte diffusée aujourd'hui. Elle a les composants communs aux trois releases, plus le BME280 et l'écran GC9A01.

| Composant                                      | Module                | Ce que montrent les exemples                                                      | Cartes                                                |
| ---------------------------------------------- | --------------------- | --------------------------------------------------------------------------------- | ----------------------------------------------------- |
| [VL53L1X](./vl53l1x.md)                        | `vl53l1x`             | distance par temps de vol                                                         | V1a, V1b, V1c                                         |
| [BME280](./bme280.md)                          | `bme280`              | pression, humidité et température                                                 | V1c                                                   |
| [GC9A01](./gc9a01.md)                          | `gc9a01`              | écran TFT rond, couleur, 240 × 240                                                | V1c                                                   |
| [STEAMI_BOARD](./steami-board/index.md)        | `steami`              | classes par fonction, qui choisissent le composant présent sur la carte           | V1a, V1b, V1c (lumière, couleur et gestes : V1a, V1b) |
| [STEAMI_SCREEN](./steami-board/ecran/index.md) | `steami_screen`       | textes, jauges, graphiques et menus, sur l'écran de chaque release                | V1a, V1b, V1c                                         |
| [ISM330DL](./ism330dl.md)                      | `ism330dl`            | accéléromètre et gyroscope                                                        | V1a, V1b, V1c                                         |
| [LIS2MDL](./lis2mdl.md)                        | `lis2mdl`             | magnétomètre et boussole                                                          | V1a, V1b, V1c                                         |
| [BQ27441](./bq27441.md)                        | `bq27441`             | jauge de batterie                                                                 | V1a, V1b, V1c                                         |
| [MCP23009E](./mcp23009e.md)                    | `mcp23009e`           | D-PAD (boutons directionnels)                                                     | V1a, V1b, V1c                                         |
| [IMP34DT05](./imp34dt05.md)                    | `im34dt05`            | microphone : niveau sonore et fréquence                                           | V1a, V1b, V1c                                         |
| [BLE](./ble.md)                                | `aioble`, `bluetooth` | Bluetooth Low Energy                                                              | V1a, V1b, V1c                                         |
| [DAPLINK_BRIDGE](./daplink-bridge.md)          | `daplink_bridge`      | pont I²C du DAPLink : identifiant, zone de configuration, release du firmware     | V1c ; V1b non vérifiée ; V1a à confirmer              |
| [DAPLINK_FLASH](./daplink-flash.md)            | `daplink_flash`       | fichier gardé par le DAPLink dans sa mémoire flash, visible sur le lecteur STEAMI | V1c ; V1b non vérifiée ; V1a à confirmer              |
| [STEAMI_CONFIG](./steami-config/index.md)      | `steami_config`       | zone de configuration du DAPLink (révision, calibrations)                         | V1b, V1c ; V1a à confirmer                            |

Le pilote du microphone s'appelle `im34dt05` dans la bibliothèque MicroPython, sans le « p » du nom du composant. La page [STEAMI_SCREEN](./steami-board/ecran/index.md) n'a pas de jumelle côté Arduino : la bibliothèque Arduino range ses exemples d'écran sous [GC9A01](/docs/software/arduino/reference/exemples/gc9a01) et [SSD1327](/docs/software/arduino/reference/exemples/ssd1327).

### Sur les V1a et V1b seulement

| Composant                   | Module      | Ce que montrent les exemples                   | Cartes   |
| --------------------------- | ----------- | ---------------------------------------------- | -------- |
| [SSD1327](./ssd1327.md)     | `ssd1327`   | écran OLED rond, 16 niveaux de gris, 128 × 128 | V1a, V1b |
| [APDS9960](./apds9960.md)   | `apds9960`  | lumière, couleur, proximité et gestes          | V1a, V1b |
| [WSEN-HIDS](./wsen-hids.md) | `wsen_hids` | humidité et température                        | V1a, V1b |
| [WSEN-PADS](./wsen-pads.md) | `wsen_pads` | pression                                       | V1a, V1b |

Sur une V1c, les exemples de l'APDS-9960, du WSEN-HIDS et du WSEN-PADS s'arrêtent sur une erreur : ces capteurs n'y sont pas montés. Les exemples qui utilisent directement le pilote `ssd1327` sont réservés aux V1a et V1b ; pour dessiner sur l'écran de chaque release, passer par `steami.Screen` (voir [STEAMI_SCREEN](./steami-board/ecran/index.md)).

## Exemples qui modifient la carte

Quelques exemples écrivent ou effacent une mémoire de la carte qui survit au redémarrage :

- la **flash externe du DAPLink**, qui contient le fichier visible sur le lecteur **STEAMI** ;
- la **zone de configuration** du DAPLink, qui garde la révision de la carte et ses calibrations.

Ces exemples gardent le bouton, mais le clic ouvre d'abord un encart qui dit ce qui sera modifié. L'exemple n'est lancé qu'après **Lancer quand même** ; **Annuler** l'abandonne sans rien envoyer à la carte. Avant de lancer un exemple qui touche la zone de configuration, noter ce qu'affiche `show_config.py` (page [STEAMI_CONFIG](./steami-config/index.md)), pour pouvoir réécrire les valeurs ensuite.

| Page                                      | Exemples                                                                                                                                      | Ce qui est modifié                                                                                                                               |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| [STEAMI_CONFIG](./steami-config/index.md) | `calibrate_accelerometer.py`, `calibrate_microphone.py`, `calibrate_temperature.py`                                                           | zone de configuration : une calibration y est enregistrée                                                                                        |
| [STEAMI_CONFIG](./steami-config/index.md) | `boot_counter.py`                                                                                                                             | zone de configuration : le compteur de démarrages y est réécrit                                                                                  |
| [STEAMI_CONFIG](./steami-config/index.md) | `populate_demo_config.py`, `erase_config.py`                                                                                                  | zone de configuration : remplacée par des valeurs de démonstration, ou effacée, après un appui sur le bouton A                                   |
| [DAPLINK_FLASH](./daplink-flash.md)       | `erase_flash.py`                                                                                                                              | flash externe effacée                                                                                                                            |
| [DAPLINK_FLASH](./daplink-flash.md)       | `write_csv.py`, `sensor_log.py`, `data_logger.py`                                                                                             | flash externe : un fichier y est écrit, après effacement (`data_logger.py` ajoute ses lignes sans effacer)                                       |
| Capteurs                                  | `weather_station.py` de [BME280](./bme280.md) et de [WSEN-PADS](./wsen-pads.md)                                                               | flash externe : des mesures sont ajoutées au fichier, qui n'est jamais effacé                                                                    |
| Capteurs                                  | `field_logger.py` de [LIS2MDL](./lis2mdl.md), `data_logger.py` de [WSEN-HIDS](./wsen-hids.md), `battery_logger.py` de [BQ27441](./bq27441.md) | flash externe : des mesures sont ajoutées au fichier, effacé d'abord seulement si `EFFACER_AU_DEMARRAGE` vaut `True` (`False` dans les exemples) |
| Capteurs                                  | `sound_logger.py` de [IMP34DT05](./imp34dt05.md)                                                                                              | flash externe : des mesures sont ajoutées au fichier, effacé d'abord si le bouton A est maintenu au lancement                                    |

Les autres exemples lisent les composants, dessinent sur l'écran ou écrivent dans la console, sans rien enregistrer sur la carte.
