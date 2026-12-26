---
title: Fichier du disque USB
sidebar_position: 2
description: "Écrire des mesures dans un fichier et l'ouvrir sur l'ordinateur."
---

import { AccueilCartes } from '@site/src/components/AccueilSection';
import EssayerExemple from '@site/src/components/EssayerExemple';

export const cartes = [
{
titre: 'Un journal de mesures',
texte: 'Écrire 200 lignes de mesures simulées, les relire et en calculer les statistiques.',
image: '/img/diagrams/daplink-usb.svg',
alt: "Schéma de l'interface USB de la carte et de son disque",
lien: '/docs/software/arduino/explorer/fichiers/disque-usb/journal',
},
];

# Fichier du disque USB

![Un personnage écrit sur une grande feuille ; la même page apparaît sur l'ordinateur relié par un câble](/img/software/explorer/disque-usb-banniere.webp)

Le DAPLink, le second microcontrôleur de la carte qui fait apparaître le disque USB **STeaMi**, garde un seul fichier dans la mémoire flash externe de 8 Mo. Un programme peut y ajouter des lignes de texte, par exemple un relevé de mesures au format CSV, que l'ordinateur ouvre ensuite comme un fichier ordinaire. Il y écrit avec la classe `SteamiUsbFile`, ou avec le pilote `SteamiDaplinkFlash`.

<AccueilCartes cartes={cartes} />

## Écrire avec `SteamiUsbFile`

Cet exemple de la bibliothèque, **Fichier → Exemples → STeaMi → STEAMI_BOARD → UsbFile** dans l'Arduino IDE, **modifie la carte** : il nomme le fichier `TEMP.CSV`, l'efface, puis y écrit une mesure de température toutes les 5 secondes pendant une minute. Ses messages sont en anglais.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/UsbFile/UsbFile.ino

```

Cet exemple se téléverse depuis la page [Exemples STEAMI_BOARD](/docs/software/arduino/reference/exemples/steami-board/carte/fichier-usb), qui le présente en détail.

[![Écrire une ligne l'ajoute à la fin du fichier ; renommer garde le contenu ; effacer fait perdre tout le contenu et garde le nom. Débrancher puis rebrancher la carte pour voir le changement](/img/diagrams/fichiers-disque-usb.svg)](pathname:///img/diagrams/fichiers-disque-usb.svg)

`SteamiUsbFile` fonctionne sur les trois releases, par le pont du DAPLink que partage la carte (`Steami.daplinkBridge()`). Trois de ses méthodes **modifient la carte** : elles écrivent dans la flash externe, qui garde le fichier après un redémarrage et un nouveau téléversement.

- `setName(nom, ext)` renomme le fichier, sans toucher à son contenu ; l'extension vaut `"CSV"` par défaut. Elle renvoie `false` pour un nom que le disque refuse (un espace en tête, ou l'un des caractères `"*+,./:;<=>?[\]|`).
- `writeLine(texte)` ajoute le texte et un retour à la ligne à la fin du fichier. L'écriture prend environ 6 ms par octet. Elle renvoie `false` quand le texte n'a pas été écrit en entier : fichier plein, par exemple.
- `clear()` efface le contenu du fichier et garde son nom. Il attend la fin de l'effacement, environ 0,4 s pour un petit fichier et jusqu'à 20 s pour un fichier plein (5 min au plus), puis relit le début du fichier : il renvoie `true` seulement si l'effacement est confirmé.

Les trois renvoient `false` si le pont du DAPLink ne répond pas. La zone de configuration, avec le nom de la carte et ses calibrations, n'est pas touchée.

Ce croquis nomme le fichier `MESURES.CSV`, efface son contenu, puis y ajoute la température toutes les 2 secondes et l'écrit aussi dans le moniteur série. Chaque démarrage repart donc d'un fichier vide. Le lecteur **STEAMI** ne montre le nouveau contenu, et le nouveau nom, qu'après un redémarrage de la carte : voir « Voir le fichier à jour » plus bas.

```cpp file=.external/arduino-steami-sample/examples/stockage/usb/usb.ino

```

<EssayerExemple
  id="stockage/usb"
  source="sample"
  confirmation="Renomme le fichier du disque USB de la carte en MESURES.CSV, efface son contenu, puis y ajoute la température toutes les 2 secondes dans la mémoire flash externe"
/>

### Essayer le fichier vidé au démarrage

1. Copier d'abord le fichier du lecteur **STEAMI** sur l'ordinateur s'il compte : ce croquis **efface tout son contenu**. Téléverser le croquis : une fois le fichier vidé, le moniteur série écrit une température toutes les 2 secondes, par exemple `25.11`.
2. Appuyer sur le bouton **Reset** : le croquis efface les lignes déjà écrites et recommence.
3. Pour garder le relevé, téléverser un croquis qui n'écrit pas dans le fichier, par exemple celui de [Lire la configuration](../configuration.md#lire-la-configuration). Sinon, le rebranchement relance ce croquis, qui efface le relevé.
4. Débrancher le câble USB, et aussi la batterie si elle est branchée, puis rebrancher : le lecteur montre `MESURES.CSV`. L'ouvrir avec un éditeur de texte ou un tableur.

### Le contenu du fichier

Le fichier contient ensuite une température par ligne, avec deux décimales :

```text
25.11
25.12
25.13
```

La température écrite dans le fichier et dans le moniteur est la même valeur, lue une seule fois par tour.

## Écrire avec le pilote {#écrire-avec-le-driver}

Ce croquis écrit dans le même fichier avec le pilote `SteamiDaplinkFlash`, sans l'effacer : un en-tête `secondes` à chaque démarrage, puis, toutes les 10 secondes, le nombre de secondes écoulées depuis le démarrage. Il ne lit aucun capteur. Pilote : bibliothèque STeaMi.

```cpp file=.external/arduino-steami-sample/examples/stockage/fichier-disque-usb/fichier-disque-usb.ino

```

<EssayerExemple
  id="stockage/fichier-disque-usb"
  source="sample"
  confirmation="Renomme le fichier du disque USB de la carte en MESURES.CSV et y ajoute une ligne toutes les 10 secondes dans la mémoire flash externe, à chaque démarrage du programme. Les lignes déjà écrites restent."
/>

### Essayer l'ajout

1. Téléverser le croquis et regarder le moniteur série : il écrit `0`, puis environ `10`, `20`, `30`, une valeur toutes les 10 secondes. Le fichier reçoit les mêmes lignes.
2. Appuyer sur le bouton **Reset** : le compteur repart de 0. Les anciennes lignes restent dans le fichier, et un nouvel en-tête `secondes` les sépare des suivantes.
3. Débrancher le câble USB, et aussi la batterie si elle est branchée, puis rebrancher : le lecteur **STEAMI** montre `MESURES.CSV` avec toutes les séries. Le croquis redémarre aussi et commence une nouvelle série.

### Les règles du fichier

Ce qu'il faut savoir sur ce fichier :

- **Un seul fichier.** `setFilename()` le renomme sans effacer son contenu : un autre programme (comme l'exemple **data_logger**) écrit dans ce même fichier. Le nom compte 8 caractères au plus et l'extension 3, sans espace ni point ; les minuscules deviennent des majuscules.
- **Les lignes s'ajoutent.** Chaque démarrage du programme (téléversement, bouton Reset, rebranchement) ajoute ses lignes après les précédentes, et le compteur repart à 0 : l'en-tête `secondes` sépare les séries.
- **Voir le fichier à jour.** Le disque USB montre le fichier tel qu'il était au démarrage du DAPLink. Pour voir les nouvelles lignes, débrancher le câble USB, et aussi la batterie si elle est branchée (elle garde le DAPLink alimenté), puis rebrancher. Le bouton Reset ne suffit pas.
- **Vider le fichier.** `fichier.clearFlash()` efface le contenu et garde le nom. L'appeler volontairement, par exemple à l'appui sur un bouton, et pas dans `setup()` : le relevé serait effacé à chaque démarrage. L'effacement prend de moins d'une seconde à une vingtaine de secondes selon la taille du fichier.

L'exemple **STeaMi → DAPLINK_FLASH → data_logger** relit aussi le fichier depuis le programme. La lecture demande un firmware DAPLink de mars 2026 ou plus récent : avec un firmware plus ancien, le fichier paraît vide au programme. Le [mettre à jour](/docs/software/preparer/mettre-a-jour-daplink#mise-à-jour-du-firmware) corrige le problème.

La release du firmware DAPLink se lit avec `SteamiDaplinkBridge::firmwareVersion()` et `firmwareReleaseName()`, à partir de la release 2026-11-29.5 du DAPLink : voir l'exemple **STeaMi → DAPLINK_BRIDGE → firmware_version**. Avec un firmware plus ancien, les deux fonctions renvoient `false`.
