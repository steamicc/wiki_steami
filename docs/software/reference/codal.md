---
title: CODAL et MakeCode
sidebar_label: CODAL et MakeCode
sidebar_position: 3
---

# CODAL et MakeCode

:::caution Support en cours de reprise
Pour programmer la carte en classe, choisir [MicroPython](../micropython/index.md), [Arduino](../arduino/index.md) ou les [blocs](../blocs/index.md), avec Vittascience ou [MakeCode](../blocs/outils/makecode/index.md). CODAL s'adresse aujourd'hui aux personnes qui développent en C++ et acceptent des changements fréquents.
:::

CODAL (Component Oriented Device Abstraction Layer) est un environnement d'exécution en C++, créé par l'université de Lancaster pour la carte micro:bit. MakeCode, l'éditeur de blocs de Microsoft, compile ses programmes avec CODAL. L'éditeur de la carte est en ligne sur [makecode.steami.cc](https://makecode.steami.cc/).

## Ce qui fonctionne

Les pilotes des composants viennent de la bibliothèque Arduino de la carte, [arduino-steami-lib](https://github.com/steamicc/arduino-steami-lib/blob/main/codal/README.md) : un programme CODAL utilise les mêmes classes qu'un croquis. L'objet `Steami` reconnaît la version de la carte et choisit le bon capteur et le bon écran.

| Élément                                          | Cartes   |  Géré   |
| ------------------------------------------------ | -------- | :-----: |
| LED, boutons et D-PAD                            | Toutes   |   ✅    |
| Température, humidité et pression (BME280)       | V1c      |   ✅    |
| Température et humidité (WSEN-HIDS)              | V1a, V1b |   ✅    |
| Pression (WSEN-PADS)                             | V1a, V1b |   ✅    |
| Lumière, couleur et geste (APDS-9960)            | V1a, V1b |   ✅    |
| Distance (VL53L1X)                               | Toutes   |   ✅    |
| Accéléromètre et gyroscope (ISM330DLC)           | Toutes   |   ✅    |
| Boussole (LIS2MDL)                               | Toutes   |   ✅    |
| Microphone (IMP34DT05)                           | Toutes   |   ✅    |
| Écran couleur (GC9A01)                           | V1c      |   ✅    |
| Écran OLED (SSD1327)                             | V1a, V1b |   ✅    |
| Jauge de batterie (BQ27441)                      | Toutes   |   ✅    |
| Fichier du disque USB et configuration (DAPLink) | Toutes   |   ✅    |
| Modules Jacdac                                   | Toutes   |   ✅    |
| Radio entre cartes (`SteamiRadio`)               | Toutes   | À venir |

« Géré » veut dire que le pilote existe et se compile. Les exemples passent tous par l'objet `Steami`. Les essais qui restent à faire sur la carte sont listés dans [codal-steami-samples#30](https://github.com/steamicc/codal-steami-samples/issues/30).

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
