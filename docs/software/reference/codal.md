---
title: CODAL et MakeCode
sidebar_label: CODAL et MakeCode
sidebar_position: 3
---

# CODAL et MakeCode

CODAL (Component Oriented Device Abstraction Layer) est un environnement d'exécution en C++, créé par l'université de Lancaster pour la carte micro:bit. MakeCode, l'éditeur de blocs de Microsoft, compile ses programmes avec CODAL.

:::note CODAL ou MakeCode ?
MakeCode convient à la classe, comme [Vittascience](../blocs/index.md), [MicroPython](../micropython/index.md) et [Arduino](../arduino/index.md). Programmer directement avec CODAL s'adresse aux personnes qui développent déjà en C++.
:::

## MakeCode, l'éditeur en ligne

[makecode.steami.cc](https://makecode.steami.cc/) s'ouvre dans le navigateur, sans installation ni compte. Il permet de :

- programmer la carte en **blocs** ou en **JavaScript**, et passer de l'un à l'autre ;
- commander l'écran, les boutons, les LED et le buzzer, lire les capteurs, et envoyer des messages par radio à d'autres cartes ;
- essayer le programme sur une **carte simulée**, puis l'envoyer à la vraie carte par USB ;
- ajouter les blocs des **modules Jacdac** avec des extensions ;
- partir d'un exemple, puis enregistrer ou partager son projet.

Les blocs de la carte sont en français ; ceux des modules Jacdac sont encore en anglais. Un programme MakeCode remplace MicroPython sur la carte : voir [Télécharger sur la carte](../blocs/outils/makecode/telecharger.md). Les pages [MakeCode](../blocs/outils/makecode/index.md) présentent l'éditeur pas à pas.

## Ce que CODAL gère

Les pilotes des composants viennent de la bibliothèque Arduino de la carte, [arduino-steami-lib](https://github.com/steamicc/arduino-steami-lib/blob/main/codal/README.md) : un programme CODAL utilise les mêmes classes qu'un croquis. L'objet `Steami` reconnaît la version de la carte et choisit le bon capteur et le bon écran.

| Élément                                          | Cartes   | Géré |
| ------------------------------------------------ | -------- | :--: |
| LED, boutons et D-PAD                            | Toutes   |  ✅  |
| Température, humidité et pression (BME280)       | V1c      |  ✅  |
| Température et humidité (WSEN-HIDS)              | V1a, V1b |  ✅  |
| Pression (WSEN-PADS)                             | V1a, V1b |  ✅  |
| Lumière, couleur et geste (APDS-9960)            | V1a, V1b |  ✅  |
| Distance (VL53L1X)                               | Toutes   |  ✅  |
| Accéléromètre et gyroscope (ISM330DLC)           | Toutes   |  ✅  |
| Boussole (LIS2MDL)                               | Toutes   |  ✅  |
| Microphone (IMP34DT05)                           | Toutes   |  ✅  |
| Écran couleur (GC9A01)                           | V1c      |  ✅  |
| Écran OLED (SSD1327)                             | V1a, V1b |  ✅  |
| Jauge de batterie (BQ27441)                      | Toutes   |  ✅  |
| Fichier du disque USB et configuration (DAPLink) | Toutes   |  ✅  |
| Modules Jacdac                                   | Toutes   |  ✅  |
| Radio entre cartes (`SteamiRadio`)               | Toutes   |  ✅  |

« Géré » veut dire que le pilote existe et se compile. La radio demande la [pile radio Bluetooth](../preparer/pile-radio/index.md), comme en Arduino. Les exemples passent tous par l'objet `Steami`. Les essais qui restent à faire sur la carte sont listés dans [codal-steami-samples#30](https://github.com/steamicc/codal-steami-samples/issues/30).

## Essayer un exemple

La compilation demande seulement [Docker](https://www.docker.com/) et `git`. Le README de [codal-steami-samples](https://github.com/steamicc/codal-steami-samples#build-a-sample) donne les commandes. Elles produisent un fichier `STM32.hex`, à copier sur le disque USB `STeaMi`.

L'exemple à lire en premier est [`meteo`](https://github.com/steamicc/codal-steami-samples/blob/main/samples/environnement/meteo/meteo.cpp) : le même programme envoie sur le port série la température, l'humidité et la pression, sur une V1a, une V1b ou une V1c.

## Dépôts

| Dépôt                                                                                          | Contenu                                             |
| ---------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| [codal-steami-samples](https://github.com/steamicc/codal-steami-samples)                       | Exemples pour la carte                              |
| [codal-steami](https://github.com/steamicc/codal-steami)                                       | Environnement pour compiler, téléverser et déboguer |
| [codal-stm32-STEAM32_WB55RG](https://github.com/steamicc/codal-stm32-STEAM32_WB55RG)           | Description de la carte : broches, bus, compilation |
| [arduino-steami-lib](https://github.com/steamicc/arduino-steami-lib/blob/main/codal/README.md) | Pilotes et objet `Steami`, partagés avec Arduino    |
| [codal-stm32](https://github.com/letssteam/codal-stm32)                                        | Support des microcontrôleurs STM32                  |
| [makecode-steami](https://github.com/steamicc/makecode-steami)                                 | Éditeur MakeCode de la carte                        |

## Voir aussi

- [Compatibilité par composant](./compatibility.md) : MicroPython et Arduino, composant par composant
- [Révisions de la carte](/docs/hardware/revisions) : différences entre la V1a, la V1b et la V1c
