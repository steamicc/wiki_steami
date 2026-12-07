---
title: Arduino
sidebar_position: 5
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Arduino

La carte STeaMi se programme en C++ avec l'Arduino IDE. Elle fait partie des cartes officiellement prises en charge par le paquet **STM32 MCU based boards** de STMicroelectronics ([STM32duino](https://github.com/stm32duino/Arduino_Core_STM32)), sous le nom **STeaMi Board**.

- La LED RGB, les boutons A, B et MENU, le buzzer et le port série s'utilisent avec les fonctions Arduino standard, sans bibliothèque.
- Les autres composants (accéléromètre, magnétomètre, capteurs de distance, de pression, d'humidité et de lumière, microphone, D-PAD, jauge de batterie, écran) se pilotent avec des drivers. Ils sont réunis dans la bibliothèque **STeaMi** du gestionnaire de bibliothèques (développée dans [arduino-steami-lib](https://github.com/steamicc/arduino-steami-lib)).

:::info Support en cours de développement
Le support Arduino couvre les composants des trois releases, V1a, V1b et V1c. Le microphone est pris en charge avec le driver `SteamiIMP34DT05`, la classe par fonction `SteamiMicrophone` et sa calibration `mi` : voir [Capteurs](./capteurs/microphone) et [Exemples IMP34DT05](./exemples/imp34dt05).
:::

## Par où commencer

Les étapes suivent l'ordre du menu, le même qu'en [MicroPython](../micropython/).

1. [**Installation**](./installation) : installer l'[Arduino IDE](./outils/arduino-ide) avec la carte STeaMi, puis la bibliothèque STeaMi depuis le gestionnaire de bibliothèques, et comprendre le bus I²C interne.
   - Sans pouvoir installer de logiciel : [**Programmer sans installation**](./outils/codespace), depuis un navigateur, avec un GitHub Codespace.
2. [**Premier essai pas à pas**](./premier-essai) : envoyer un premier exemple sur la carte depuis une page du wiki, sans rien installer, et lire ce qu'il affiche.
3. [**Premiers programmes**](./premiers-programmes) : LED RGB, boutons et buzzer, sans bibliothèque.
4. [**Reconnaître la carte**](./carte) : comment la bibliothèque reconnaît la V1a, la V1b et la V1c, les calibrations et les messages.
5. [**Capteurs**](./capteurs) : pour chaque capteur, une page avec un programme minimal et sa classe par fonction, le même sur V1a, V1b et V1c (la V1c n'a ni lumière, ni couleur, ni gestes), puis avec le driver du composant.
6. [**Écran**](./ecran) : dessiner sur l'écran rond avec la classe `SteamiDisplay`, afficher des mesures, des jauges, une boussole, une montre, des visages, un graphe ou un menu avec `SteamiScreen`, ou utiliser le driver de l'écran.
7. [**Entrées et sorties**](./io) : les sept boutons et le D-PAD avec la classe `SteamiButtons`, puis avec le driver MCP23009E, la LED RGB avec `SteamiLed`, le buzzer, les pads de l'extenseur avec `SteamiPad` et les broches du connecteur edge.
8. [**Communication**](./communication) : Bluetooth Low Energy (bibliothèque STM32duinoBLE), bus I2C et SPI, liaisons série (UART).
9. [**Stockage**](./stockage) : écrire un fichier sur le disque USB **STeaMi** avec `SteamiUsbFile` ou le driver, et lire la zone de configuration du DAPLink.
10. [**Exemples à essayer**](./exemples/) : les exemples de la bibliothèque expliqués un par un et envoyés sur la carte depuis la page, sans rien installer.
11. [**Activités**](./activites/) : les programmes de micropython-steami-sample portés en Arduino (LED et servomoteur, son, jeux, consommation, Bluetooth, scénarios à plusieurs cartes, robot KS4034F), à envoyer sur la carte depuis la page, et les fiches pédagogiques du Wiki@LAB.

Pour aller plus loin :

- [**Éditeurs et outils**](./outils/) : l'[Arduino IDE](./outils/arduino-ide), la [programmation sans installation](./outils/codespace) et [PlatformIO](./outils/platformio), avec Visual Studio Code, pour des projets plus ambitieux.
- [**Mémoire, timers et veille**](./avance) : mémoire, timers et interruptions, attente du processeur (`__WFI()`), chien de garde, plusieurs tâches avec `millis()` (veille et horloge temps réel : non disponibles avec le cœur seul).
- [**Conventions API des drivers**](./conventions) : ce que les drivers ont en commun.
- [**Développer les drivers**](./contribuer) : compiler et tester la bibliothèque STeaMi, écrire de nouveaux drivers.

## État du support

### Sur toutes les releases

| Fonction                     | Composant | Comment                           | Exemples du driver |
| ---------------------------- | --------- | --------------------------------- | :----------------: |
| LED RGB, LED Bluetooth       | (aucun)   | Arduino standard (`digitalWrite`) |      (aucun)       |
| Boutons A, B et MENU         | (aucun)   | Arduino standard (`digitalRead`)  |      (aucun)       |
| Buzzer                       | (aucun)   | Arduino standard (`tone`)         |      (aucun)       |
| Port série USB               | DAPLink   | Arduino standard (`Serial`)       |      (aucun)       |
| Accéléromètre et gyroscope   | ISM330DL  | bibliothèque STeaMi               |         3          |
| Magnétomètre                 | LIS2MDL   | bibliothèque STeaMi               |         11         |
| Distance                     | VL53L1X   | bibliothèque STeaMi               |         6          |
| D-PAD                        | MCP23009E | bibliothèque STeaMi               |         5          |
| Jauge de batterie            | BQ27441   | bibliothèque STeaMi               |         5          |
| Bluetooth Low Energy         | STM32WB55 | bibliothèque STM32duinoBLE        |         6          |
| Microphone                   | IMP34DT05 | bibliothèque STeaMi               |         4          |
| Flash externe, configuration | DAPLink   | bibliothèque STeaMi               |         9          |

### Selon la release

<ReleaseTabs>
<Release releases="v1a v1b">

| Fonction                              | Composant | Comment             | Exemples du driver |
| ------------------------------------- | --------- | ------------------- | :----------------: |
| Pression                              | WSEN-PADS | bibliothèque STeaMi |         10         |
| Humidité et température               | WSEN-HIDS | bibliothèque STeaMi |         9          |
| Lumière, couleur, proximité et gestes | APDS-9960 | bibliothèque STeaMi |         5          |
| Écran OLED 128 × 128                  | SSD1327   | bibliothèque STeaMi |         16         |

</Release>
<Release releases="v1c">

| Fonction                          | Composant | Comment             | Exemples du driver |
| --------------------------------- | --------- | ------------------- | :----------------: |
| Pression, humidité et température | BME280    | bibliothèque STeaMi |         5          |
| Écran TFT couleur 240 × 240       | GC9A01    | bibliothèque STeaMi |         10         |
| Lumière, couleur et gestes        | (aucun)   | absent de la V1c    |      (aucun)       |

</Release>
</ReleaseTabs>

Le détail de chaque composant par langage est dans la [matrice de compatibilité](../compatibility).

## Voir aussi

- La même page [en MicroPython](../micropython/) et [en blocs](../blocs/).
- [Premiers pas avec mpremote](../getting-started) : découverte de la carte
- [Révisions de la carte](/docs/hardware/revisions) : différences entre V1a, V1b et V1c
- [arduino-steami-lib](https://github.com/steamicc/arduino-steami-lib) : dépôt des drivers Arduino
- [Documentation Arduino](https://docs.arduino.cc/) : référence du langage et de l'IDE
- [Tutoriels STM32duino](https://stm32python.gitlab.io/fr/docs/Stm32duino/) : exercices et ressources
- [Parité MicroPython / Arduino](../parite.md) : écarts entre les pages MicroPython et Arduino, recalculés à chaque build
