---
title: Pilotes bas niveau
sidebar_position: 2
description: Les pilotes MicroPython de la carte STeaMi, leurs exemples et les conventions qu'ils partagent.
---

# Pilotes bas niveau

La bibliothèque [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib) réunit les pilotes des composants de la carte et la couche `steami`, déjà inclus dans le firmware MicroPython, sauf les pilotes des capteurs propres aux V1a et V1b (`wsen-pads`, `wsen-hids`, `apds9960`), installés à part sur ces cartes (voir [Installer une bibliothèque](/docs/software/micropython/outils/mpremote/fichiers/bibliotheque#les-pilotes-des-v1a-et-v1b)). Un pilote bas niveau (driver dans les bibliothèques) s'adresse directement à un composant précis ; la couche `steami` choisit au contraire le composant de la carte pour chaque fonction (voir [Un programme, toutes les cartes, tous les langages](../../un-programme/index.md)). Ce tableau donne, pour chacun, ses exemples et son code source.

[![Pour lire une mesure, le programme utilise la classe par fonction, comme Temperature : elle choisit le composant, et le même programme marche sur toutes les cartes. Pour un réglage du composant, le programme utilise directement le pilote, comme bme280, sur les cartes qui portent ce composant. Dans les deux cas, c'est le pilote qui parle au composant par le bus I2C.](/img/diagrams/reference-deux-chemins.svg)](pathname:///img/diagrams/reference-deux-chemins.svg)

## Pilotes disponibles {#drivers-disponibles}

| Pilote                                                                                            | Composant                                                                       | Exemples                                                    | Code source                                                                                         |
| ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| [ism330dl](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/ism330dl)             | Accéléromètre/Gyroscope                                                         | [Voir les exemples](./exemples/ism330dl.md)                 | [README](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/ism330dl/README.md)       |
| [lis2mdl](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/lis2mdl)               | Magnétomètre                                                                    | [Voir les exemples](./exemples/lis2mdl.md)                  | [README](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/lis2mdl/README.md)        |
| [vl53l1x](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/vl53l1x)               | Distance ToF                                                                    | [Voir les exemples](./exemples/vl53l1x.md)                  | [README](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/vl53l1x/README.md)        |
| [wsen-pads](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/wsen-pads)           | Pression (V1a, V1b)                                                             | [Voir les exemples](./exemples/wsen-pads.md)                | [README](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/wsen-pads/README.md)      |
| [wsen-hids](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/wsen-hids)           | Humidité/Température (V1a, V1b)                                                 | [Voir les exemples](./exemples/wsen-hids.md)                | [README](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/wsen-hids/README.md)      |
| [apds9960](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/apds9960)             | Lumière/Geste (V1a, V1b)                                                        | [Voir les exemples](./exemples/apds9960.md)                 | [README](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/apds9960/README.md)       |
| [ssd1327](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/ssd1327)               | Écran OLED (V1a, V1b)                                                           | [Voir les exemples](./exemples/ssd1327.md)                  | [README](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/ssd1327/README.md)        |
| [mcp23009e](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/mcp23009e)           | Boutons/GPIO                                                                    | [Voir les exemples](./exemples/mcp23009e.md)                | [README](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/mcp23009e/README.md)      |
| [bq27441](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/bq27441)               | Jauge batterie                                                                  | [Voir les exemples](./exemples/bq27441.md)                  | [README](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/bq27441/README.md)        |
| [daplink_bridge](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/daplink_bridge) | Pont I2C du DAPLink (config zone, version du firmware)                          | [Voir les exemples](./exemples/daplink-bridge.md)           | [README](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/daplink_bridge/README.md) |
| [daplink_flash](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/daplink_flash)   | Fichier sur le disque USB (flash externe)                                       | [Voir les exemples](./exemples/daplink-flash.md)            | [README](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/daplink_flash/README.md)  |
| [steami_config](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami_config)   | Config persistante                                                              | [Voir les exemples](./exemples/steami-config/index.md)      | [README](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/steami_config/README.md)  |
| [gc9a01](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/gc9a01)                 | Écran rond TFT (V1c)                                                            | [Voir les exemples](./exemples/gc9a01.md)                   | [README](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/gc9a01/README.md)         |
| [steami_screen](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami_screen)   | Écran, même programme sur V1a, V1b et V1c (`steami.Screen`)                     | [Voir les exemples](./exemples/steami-board/ecran/index.md) | [README](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/steami_screen/README.md)  |
| [bme280](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/bme280)                 | Pression/Humidité/Température (V1c)                                             | [Voir les exemples](./exemples/bme280.md)                   | [README](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/bme280/README.md)         |
| [im34dt05](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/im34dt05)             | Microphone PDM (`steami.Microphone`)                                            | [Voir les exemples](./exemples/imp34dt05.md)                | [README](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/im34dt05/README.md)       |
| [jacdac](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/jacdac)                 | Modules Jacdac : lumière, anneau de LED, boutons, curseur, aimant (à installer) | [Modules Jacdac](../parcours/jacdac/index.md)               | [README](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/jacdac/README.md)         |
| [ble](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/ble)                       | (exemples seulement) Bluetooth avec les modules `bluetooth` et `aioble`         | [Voir les exemples](./exemples/ble.md)                      | [README](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/ble/README.md)            |
| [steami](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami)                 | Carte : détection de la release, fonctions communes (V1a, V1b, V1c)             | [Voir les exemples](./exemples/steami-board/index.md)       | [README](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/steami/README.md)         |

## Conventions de l'API des pilotes {#conventions-api-des-drivers}

Les pilotes partagent les mêmes noms de méthodes :

- **Construction** : `capteur = BME280(I2C("I2CINT"))`, avec le bus I²C interne de la carte.
- **Méthodes** : `device_id()`, `power_on()`, `power_off()`, `data_ready()`, `read()`.
- **Mesures** : `temperature()`, `pressure_hpa()`, `acceleration_g()`, avec l'unité en suffixe quand ce n'est pas l'unité usuelle.
- **Réveil** : lire un capteur en veille lance une mesure et en attend le résultat.
- **Calibration** : `set_temp_offset()` et `calibrate_temperature()` (deux points).

[**Voir les conventions détaillées →**](./conventions.md)

## Voir aussi

- [L'accueil MicroPython](../index.md) : par où commencer.
- La même page [en Arduino](../../arduino/reference/pilotes.md).
- La [matrice de compatibilité](../../reference/compatibility.md) : chaque composant dans chaque langage.
