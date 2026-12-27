---
title: Exemples à essayer
sidebar_label: Exemples
sidebar_position: 3
---

# Exemples à essayer sur la carte

La bibliothèque STeaMi est livrée avec des exemples, rangés par composant (dans l'Arduino IDE : **Fichier → Exemples → STeaMi**). Ces pages les reprennent un par un, pour comprendre ce que fait chacun et comment il se sert du driver de son composant. Pour chaque exemple, on trouve :

- **Ce qu'on observe** sur la carte, et ce qu'il faut faire pour que l'exemple réagisse ;
- **Matériel**, quand l'exemple demande plus que la carte ;
- le code complet de l'exemple ;
- **Comment ça marche** : les fonctions du driver qu'il appelle et ce qu'elles montrent du composant ;
- un bouton pour l'envoyer sur la carte depuis la page.

![Une page d'exemple se lit de haut en bas : ce qu'on observe et le geste à faire, le bouton Essayer sur la carte (envoyer l'exemple), le code complet, puis l'explication des fonctions qu'il appelle.](/img/diagrams/accueil-exemple-arduino.svg)

Il n'y a rien à installer ni à compiler : chaque exemple est déjà compilé, et le programme envoyé correspond exactement au code affiché, issu de la même version de la bibliothèque. Les pages se lisent aussi sans carte.

## Essayer un exemple

Pour un premier essai, le guide [Premier essai pas à pas](../../demarrer/premier-essai.md) montre chaque étape en images, et la page [Le bouton Essayer sur la carte](../../outils/essayer-sur-la-carte.md) décrit le bouton en détail. En résumé, avec **Chrome** ou **Edge** sur un ordinateur :

1. Brancher la carte à l'ordinateur avec un câble USB qui transporte les données (certains câbles ne servent qu'à la charge).
2. Au-dessus du code, cliquer sur **Essayer sur la carte**. La première fois, le navigateur ouvre une fenêtre de connexion : choisir **STeaMi CMSIS-DAP**, puis cliquer sur **Connexion**. La carte n'est choisie qu'une fois : tous les exemples de la page s'essaient ensuite sans recommencer et, même après un rechargement de la page, la carte déjà autorisée est reprise sans la fenêtre de choix, tant qu'elle est la seule STeaMi autorisée qui est branchée. Pour essayer une autre carte, débrancher d'abord celle-ci. La carte est libérée en passant à une page sans exemple à essayer, ou tout de suite avec le bouton **Déconnecter** : un Codespace ou l'Arduino IDE peut alors s'en servir.
3. Quand le message « Programme téléversé. » apparaît, la carte redémarre et exécute l'exemple. La console série s'ouvre sous le code et affiche ce que le programme écrit.

L'exemple remplace le programme qui était sur la carte, MicroPython compris : pour revenir à MicroPython, réinstaller son firmware (voir [Installation du firmware MicroPython](/docs/software/micropython/demarrer/installation)).

Avec un navigateur qui ne sait pas parler à la carte par USB (Firefox, Safari), le bouton est remplacé par un lien **Télécharger le .bin** : copier ce fichier sur le lecteur **STEAMI** de la carte, comme décrit dans [Glisser le fichier sur le lecteur STEAMI](../../outils/codespace/lecteur.md). La page ne peut pas afficher la console dans ce cas : pour lire ce qu'écrit l'exemple, ouvrir le moniteur série de l'Arduino IDE à 115200 bauds.

Si Chrome ou Edge n'arrive pas à se connecter à la carte, un message d'erreur s'affiche au-dessus du code, suivi du lien **Télécharger le .bin** : glisser ce fichier sur le lecteur **STEAMI**, comme avec Firefox. C'est le cas quand l'USB est bloqué sur un poste géré, ou sous Linux sans règle `udev` pour la carte (voir [Envoyer le programme sur la carte](../../outils/codespace/televerser.md)).

Pour modifier un exemple, l'ouvrir dans un [Codespace](../../outils/codespace/index.md), où la bibliothèque et ses exemples sont déjà installés, ou dans l'[Arduino IDE](../../outils/arduino-ide.md), après avoir installé la [bibliothèque STeaMi](../../demarrer/installation.md).

## Les composants

Les composants dépendent de la release de la carte (voir [Révisions de la carte](/docs/hardware/revisions)).

### Sur la V1c

La V1c est la carte diffusée aujourd'hui. Elle a les composants communs aux trois releases, plus le BME280 et l'écran GC9A01.

| Composant                                 | Ce que montrent les exemples                                                      | Cartes                                                |
| ----------------------------------------- | --------------------------------------------------------------------------------- | ----------------------------------------------------- |
| [VL53L1X](./vl53l1x.md)                   | distance par temps de vol                                                         | V1a, V1b, V1c                                         |
| [BME280](./bme280.md)                     | pression, humidité et température                                                 | V1c                                                   |
| [GC9A01](./gc9a01.md)                     | écran TFT rond, couleur, 240 × 240                                                | V1c                                                   |
| [STEAMI_BOARD](./steami-board/index.md)   | classes par fonction, qui choisissent le composant présent sur la carte           | V1a, V1b, V1c (lumière, couleur et gestes : V1a, V1b) |
| [ISM330DL](./ism330dl.md)                 | accéléromètre et gyroscope                                                        | V1a, V1b, V1c                                         |
| [LIS2MDL](./lis2mdl.md)                   | magnétomètre et boussole                                                          | V1a, V1b, V1c                                         |
| [BQ27441](./bq27441.md)                   | jauge de batterie                                                                 | V1a, V1b, V1c                                         |
| [MCP23009E](./mcp23009e.md)               | D-PAD (boutons directionnels)                                                     | V1a, V1b, V1c                                         |
| [IMP34DT05](./imp34dt05.md)               | microphone : niveau sonore et fréquence                                           | V1a, V1b, V1c                                         |
| [BLE](./ble.md)                           | Bluetooth Low Energy                                                              | V1a, V1b, V1c                                         |
| [JACDAC](../../parcours/jacdac/index.md)  | modules du kit Jacdac A de KittenBot, à brancher sur la carte                     | V1c ; V1b à confirmer                                 |
| [DAPLINK_BRIDGE](./daplink-bridge.md)     | pont I²C du DAPLink : identifiant, zone de configuration, release du firmware     | V1c ; V1b non vérifiée ; V1a à confirmer              |
| [DAPLINK_FLASH](./daplink-flash.md)       | fichier gardé par le DAPLink dans sa mémoire flash, visible sur le lecteur STEAMI | V1c ; V1b non vérifiée ; V1a à confirmer              |
| [STEAMI_CONFIG](./steami-config/index.md) | zone de configuration du DAPLink (révision, calibrations)                         | V1b, V1c ; V1a à confirmer                            |

### Sur les V1a et V1b seulement

| Composant                   | Ce que montrent les exemples                   | Cartes   |
| --------------------------- | ---------------------------------------------- | -------- |
| [SSD1327](./ssd1327.md)     | écran OLED rond, 16 niveaux de gris, 128 × 128 | V1a, V1b |
| [APDS9960](./apds9960.md)   | lumière, couleur, proximité et gestes          | V1a, V1b |
| [WSEN-HIDS](./wsen-hids.md) | humidité et température                        | V1a, V1b |
| [WSEN-PADS](./wsen-pads.md) | pression                                       | V1a, V1b |

## Pour aller plus loin

Les croquis plus complets, stations météo, journaux de mesures ou jeux, ont chacun leur page dans [Explorer la carte](/docs/software/arduino/explorer) ou dans [Projets](/docs/software/arduino/projets). La page de chaque composant cite ceux qui s'en servent.
