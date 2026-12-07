---
title: MicroPython
sidebar_position: 3
---

# MicroPython

MicroPython est le langage le mieux supporté sur la carte STeaMi, avec 17 drivers couvrant tous les capteurs et périphériques.

## Par où commencer

Les étapes suivent l'ordre du menu, le même qu'en [Arduino](../arduino/).

1. [**Installation**](./installation) : flasher le firmware MicroPython sur la carte STeaMi ; les drivers de la bibliothèque y sont déjà inclus.
2. [**Premier essai pas à pas**](./premier-essai) : lancer un premier programme du wiki sur la carte depuis le navigateur, et lire ce qu'il affiche.
3. [**Premiers programmes**](./premiers-programmes) : LED RGB, boutons et buzzer par leurs broches, avec `machine.Pin`.
4. [**Essayer sur la carte**](./essayer) : le bouton qui lance un programme du wiki sur la carte depuis la page, sans rien installer.
5. [**Reconnaître la carte**](./carte) : comment la couche `steami` reconnaît la V1a, la V1b et la V1c, et le programme qui l'affiche.
6. [**Capteurs**](./capteurs) : une page par fonction (mouvement, boussole, distance, température, humidité et pression, lumière, batterie, microphone), avec la couche `steami` puis le pilote du composant.
7. [**Écran**](./ecran) : dessiner, écrire et afficher des widgets avec `steami.Screen`, le même programme sur V1a, V1b et V1c.
8. [**Entrées et sorties**](./io) : boutons et D-PAD avec `steami.Buttons`, LED RGB avec `steami.Led`, buzzer, pads de l'expandeur avec `steami.Pad` et broches du connecteur edge (GPIO, ADC, PWM).
9. [**Communication**](./communication) : Bluetooth, bus I2C et SPI, liaisons série (UART).
10. [**Stockage**](./stockage) : fichiers de la carte, fichier du disque USB avec `steami.UsbFile`, zone de configuration et calibrations.
11. [**Exemples à essayer**](./exemples/) : les exemples de la bibliothèque expliqués un par un et lancés sur la carte depuis la page, sans rien installer.
12. [**Activités**](./activites/) : les programmes de micropython-steami-sample (LED et servomoteur, son, jeux, consommation, Bluetooth, scénarios à plusieurs cartes, robot KS4034F) et les fiches pédagogiques du Wiki@LAB.

Pour aller plus loin :

- [**Éditeurs et outils**](./outils/) : écrire un programme et l'envoyer sur la carte avec [mpremote](./outils/mpremote), en ligne de commande (recommandé), [Thonny](./outils/thonny), éditeur graphique avec REPL intégré, ou [Vittascience](./outils/vittascience), éditeur en ligne en MicroPython ou en blocs (voir aussi la section [Blocs](../blocs/)).
- [**Mémoire, timers et veille**](./avance) : mémoire et code gelé, timers et interruptions, `native` et `viper`, mise en veille, horloge, chien de garde, `asyncio`.
- [**Conventions API des drivers**](./conventions) : ce que les drivers ont en commun.

## Drivers disponibles

| Driver                                                                                            | Composant                                                           | Exemples                                       | Code source                                                                                         |
| ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- | ---------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| [ism330dl](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/ism330dl)             | Accéléromètre/Gyroscope                                             | [Voir les exemples](./exemples/ism330dl)       | [README](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/ism330dl/README.md)       |
| [lis2mdl](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/lis2mdl)               | Magnétomètre                                                        | [Voir les exemples](./exemples/lis2mdl)        | [README](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/lis2mdl/README.md)        |
| [vl53l1x](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/vl53l1x)               | Distance ToF                                                        | [Voir les exemples](./exemples/vl53l1x)        | [README](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/vl53l1x/README.md)        |
| [wsen-pads](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/wsen-pads)           | Pression (V1a, V1b)                                                 | [Voir les exemples](./exemples/wsen-pads)      | [README](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/wsen-pads/README.md)      |
| [wsen-hids](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/wsen-hids)           | Humidité/Température (V1a, V1b)                                     | [Voir les exemples](./exemples/wsen-hids)      | [README](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/wsen-hids/README.md)      |
| [apds9960](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/apds9960)             | Lumière/Geste (V1a, V1b)                                            | [Voir les exemples](./exemples/apds9960)       | [README](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/apds9960/README.md)       |
| [ssd1327](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/ssd1327)               | Écran OLED (V1a, V1b)                                               | [Voir les exemples](./exemples/ssd1327)        | [README](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/ssd1327/README.md)        |
| [mcp23009e](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/mcp23009e)           | Boutons/GPIO                                                        | [Voir les exemples](./exemples/mcp23009e)      | [README](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/mcp23009e/README.md)      |
| [bq27441](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/bq27441)               | Jauge batterie                                                      | [Voir les exemples](./exemples/bq27441)        | [README](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/bq27441/README.md)        |
| [daplink_bridge](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/daplink_bridge) | Pont I2C du DAPLink (config zone, version du firmware)              | [Voir les exemples](./exemples/daplink-bridge) | [README](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/daplink_bridge/README.md) |
| [daplink_flash](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/daplink_flash)   | Fichier sur le disque USB (flash externe)                           | [Voir les exemples](./exemples/daplink-flash)  | [README](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/daplink_flash/README.md)  |
| [steami_config](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami_config)   | Config persistante                                                  | [Voir les exemples](./exemples/steami-config)  | [README](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/steami_config/README.md)  |
| [gc9a01](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/gc9a01)                 | Écran rond TFT (V1c)                                                | [Voir les exemples](./exemples/gc9a01)         | [README](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/gc9a01/README.md)         |
| [steami_screen](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami_screen)   | Écran, même programme sur V1a, V1b et V1c (`steami.Screen`)         | [Voir les exemples](./exemples/steami-screen)  | [README](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/steami_screen/README.md)  |
| [bme280](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/bme280)                 | Pression/Humidité/Température (V1c)                                 | [Voir les exemples](./exemples/bme280)         | [README](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/bme280/README.md)         |
| [im34dt05](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/im34dt05)             | Microphone PDM (`steami.Microphone`)                                | [Voir les exemples](./exemples/imp34dt05)      | [README](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/im34dt05/README.md)       |
| [steami](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami)                 | Carte : détection de la release, fonctions communes (V1a, V1b, V1c) | [Voir les exemples](./exemples/steami-board)   | [README](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/steami/README.md)         |

## Conventions API des drivers

Tous les drivers suivent des [**conventions standardisées**](./conventions) (issues [#56 à #82](https://github.com/steamicc/micropython-steami-lib/issues?q=is%3Aissue+is%3Aclosed+label%3Arefactoring)) :

- **Initialisation** : `sensor = Driver(i2c)` avec `i2c = I2C("I2CINT")`
- **Méthodes** : `device_id()`, `power_on()`, `power_off()`, `read()`, `data_ready()`
- **Mesures** : `temperature()`, `pressure_hpa()`, `acceleration_g()`, `<mesure>_raw()`
- **Réveil automatique** : si le capteur est en power-down, le driver déclenche une mesure one-shot à la lecture
- **Calibration** : `set_temp_offset()`, `calibrate_temperature()` (deux points)

[**Voir les conventions détaillées →**](./conventions)

## Voir aussi

- La même page [en Arduino](../arduino/) et [en blocs](../blocs/).
- [Premiers pas avec mpremote](../getting-started) : premier programme
- [Interface USB (DAPLink)](../daplink) : flash externe et config persistante
- [Stockage](./stockage) : fichiers de la carte, fichier du disque USB, zone de configuration et calibrations
- [Code source](https://github.com/steamicc/micropython-steami-lib) : tous les drivers
- [Activités STeaMi sur le Wiki@LAB](https://wiki.labaixbidouille.com/projets/inovmicro-exao) : fiches pédagogiques MicroPython et ExAO du LAB (projet I-NOVMICRO #2)
- [Parité MicroPython / Arduino](../parite.md) : écarts entre les pages MicroPython et Arduino, recalculés à chaque build
