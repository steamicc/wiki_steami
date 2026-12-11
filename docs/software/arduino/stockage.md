---
title: Stockage
sidebar_position: 9
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import TOCInline from '@theme/TOCInline';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Stockage

Les croquis de cette page, sauf l'exemple **UsbFile** de la bibliothèque, viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), où chacun est compilé pour la STeaMi. Ils y sont republiés sous licence GPL-3.0. Le bouton **Essayer sur la carte** au-dessus du croquis envoie sur la carte le programme compilé.

Avant de commencer, installer la bibliothèque STeaMi : voir [Avant de commencer](./capteurs/index.md#avant-de-commencer) sur la page Capteurs.

<TOCInline toc={toc} minHeadingLevel={2} maxHeadingLevel={3} />

## Les fichiers de la carte (/flash)

En MicroPython, la flash interne du microcontrôleur principal garde un petit système de fichiers (`/flash`). Il n'a pas d'équivalent en Arduino : le cœur STM32duino de la carte n'a pas de système de fichiers. Pour garder un fichier d'un démarrage à l'autre, le programme Arduino a le [fichier du disque USB](#fichier-sur-le-disque-usb) ci-dessous.

## Le fichier du disque USB {#fichier-sur-le-disque-usb}

Le DAPLink, le second microcontrôleur de la carte qui fait apparaître le disque USB **STeaMi**, garde un seul fichier dans la mémoire flash externe de 8 Mo. Un programme peut y ajouter des lignes de texte, par exemple un relevé de mesures au format CSV, que l'ordinateur ouvre ensuite comme un fichier ordinaire. Il y écrit avec la classe `SteamiUsbFile`, ou avec le driver `SteamiDaplinkFlash`.

### Écrire avec `SteamiUsbFile`

Cet exemple de la bibliothèque, **Fichier → Exemples → STeaMi → STEAMI_BOARD → UsbFile** dans l'Arduino IDE, **modifie la carte** : il nomme le fichier `TEMP.CSV`, l'efface, puis y écrit une mesure de température toutes les 5 secondes pendant une minute. Ses messages sont en anglais.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/UsbFile/UsbFile.ino

```

Cet exemple se téléverse depuis la page [Exemples STEAMI_BOARD](./exemples/steami-board/carte/fichier-usb.md), qui le présente en détail.

`SteamiUsbFile` fonctionne sur les trois releases, par le pont du DAPLink que partage la carte (`Steami.daplinkBridge()`). Ses trois méthodes **modifient la carte** : elles écrivent dans la flash externe, qui garde le fichier après un redémarrage et un nouveau téléversement.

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

Le fichier contient ensuite une température par ligne, avec deux décimales :

```text
25.11
25.12
25.13
```

La température écrite dans le fichier et dans le moniteur est la même valeur, lue une seule fois par tour.

### Écrire avec le driver

Ce croquis fait de même avec le driver `SteamiDaplinkFlash`, sans effacer le fichier. Driver : bibliothèque STeaMi.

```cpp file=.external/arduino-steami-sample/examples/stockage/fichier-disque-usb/fichier-disque-usb.ino

```

<EssayerExemple
  id="stockage/fichier-disque-usb"
  source="sample"
  confirmation="Renomme le fichier du disque USB de la carte en MESURES.CSV et y ajoute une ligne toutes les 10 secondes dans la mémoire flash externe, à chaque démarrage du programme. Les lignes déjà écrites restent."
/>

Ce qu'il faut savoir sur ce fichier :

- **Un seul fichier.** `setFilename()` le renomme sans effacer son contenu : un autre programme (comme l'exemple **data_logger**) écrit dans ce même fichier. Le nom compte 8 caractères au plus et l'extension 3, sans espace ni point ; les minuscules deviennent des majuscules.
- **Les lignes s'ajoutent.** Chaque démarrage du programme (téléversement, bouton Reset, rebranchement) ajoute ses lignes après les précédentes, et le compteur repart à 0 : l'en-tête `secondes` sépare les séries.
- **Voir le fichier à jour.** Le disque USB montre le fichier tel qu'il était au démarrage du DAPLink. Pour voir les nouvelles lignes, débrancher le câble USB, et aussi la batterie si elle est branchée (elle garde le DAPLink alimenté), puis rebrancher. Le bouton Reset ne suffit pas.
- **Vider le fichier.** `fichier.clearFlash()` efface le contenu et garde le nom. L'appeler volontairement, par exemple à l'appui sur un bouton, et pas dans `setup()` : le relevé serait effacé à chaque démarrage. L'effacement prend de moins d'une seconde à une vingtaine de secondes selon la taille du fichier.

L'exemple **STeaMi → DAPLINK_FLASH → data_logger** relit aussi le fichier depuis le programme. La lecture demande un firmware DAPLink de mars 2026 ou plus récent : avec un firmware plus ancien, le fichier paraît vide au programme. Le [mettre à jour](../preparer/mettre-a-jour-daplink.md#mise-à-jour-du-firmware) corrige le problème.

La release du firmware DAPLink se lit avec `SteamiDaplinkBridge::firmwareVersion()` et `firmwareReleaseName()`, à partir de la release 2026-11-29.5 du DAPLink : voir l'exemple **STeaMi → DAPLINK_BRIDGE → firmware_version**. Avec un firmware plus ancien, les deux fonctions renvoient `false`.

## La zone de configuration

La zone de configuration est une page de 1 Ko de la flash interne du STM32F103, le second microcontrôleur de la carte, entre le bootloader et le firmware du DAPLink. Elle garde, au format JSON :

- le code de révision de la carte, qui dit si c'est une V1a, une V1b ou une V1c (voir [Identifier sa version](/docs/hardware/revisions#identifier-sa-version)) ;
- le nom de la carte ;
- les [calibrations des capteurs](#les-calibrations-des-capteurs) ;
- un compteur de démarrages.

Le détail du format est donné dans [DAPLink : Format JSON de la config zone](../reference/daplink.md#format-json-de-la-config-zone). Les bibliothèques [MicroPython](../micropython/stockage.md#la-zone-de-configuration) et Arduino lisent les mêmes clés : une calibration faite avec l'une sert à l'autre. Driver : bibliothèque STeaMi, classe `SteamiConfig`.

### Lire la configuration

`Steami.config()` renvoie la configuration de la carte, lue au premier appel comme en MicroPython, ou `nullptr` si le firmware DAPLink n'a pas de zone de configuration (les anciens firmwares) ou si la zone est illisible. D'après la documentation de la bibliothèque, elle marche aussi quand la release a été forcée (à confirmer sur la carte). Ce programme ne modifie rien :

```cpp file=.external/arduino-steami-sample/examples/stockage/lire-configuration/lire-configuration.ino

```

<EssayerExemple id="stockage/lire-configuration" source="sample" />

`boardName()` et `boardRevision()` renvoient `false` quand la zone ne contient pas cette valeur. `Steami.origin()` vaut `SteamiOrigin::CONFIG` quand la release vient du code de révision, `SteamiOrigin::PROBE` quand elle a été reconnue à ses capteurs, `SteamiOrigin::NONE` quand la release est inconnue, et `SteamiOrigin::FORCED_RUNTIME` ou `SteamiOrigin::FORCED_DEFINE` quand elle a été forcée (voir [Comment la carte est reconnue](./carte.md#comment-la-carte-est-reconnue)).

L'exemple **STeaMi → STEAMI_CONFIG → show_config** affiche toute la zone : révision décodée, nom, calibrations et compteur de démarrages. Il ne modifie rien. Ce programme crée lui-même le pont et la configuration (`SteamiConfig config(bridge)`) ; sans la classe `Steami`, il faut appeler `bridge.hasConfigZone()` avant `load()` sur une carte dont le DAPLink est ancien : sur ces firmwares, les commandes de la zone de configuration bloquent le pont. `Steami.config()` fait ce test.

### Modifier la configuration

:::danger

`save()` efface toute la zone de configuration, puis y écrit la copie que le programme a en mémoire : révision, nom, calibrations et compteur de démarrages. Avant un `save()` :

- lancer d'abord le programme de [lecture](#lire-la-configuration), ou **show_config**, et noter ce qu'il affiche. Avec `Steami.config()`, une lecture ratée renvoie `nullptr` et les programmes de cette page s'arrêtent avant `save()`. Avec un `SteamiConfig` créé à la main, comme dans **show_config**, une lecture ratée ressemble à une zone vide : `save()` effacerait alors les calibrations ;
- ne pas interrompre le programme (bouton **Reset**, câble USB, téléversement) pendant `save()` : entre l'effacement et l'écriture, la zone est vide.

:::

`setBoardRevision()`, `setBoardName()` et les autres méthodes `set…` ne changent que la copie en mémoire ; `save()` l'écrit dans la zone et renvoie `false` si l'écriture échoue. Ce programme corrige le code de révision et le nom de la carte. Le code dépend de la release : reconnaître d'abord la carte avec [Identifier sa version](/docs/hardware/revisions#identifier-sa-version), puis prendre le programme de son onglet. Un code faux fait prendre la carte pour une autre release : sur une V1a ou une V1b enregistrée en `131`, `SteamiTemperature` cherche le BME280 de la V1c et ne mesure plus rien.

<ReleaseTabs>
<Release releases="v1a">

```cpp file=.external/arduino-steami-sample/examples/stockage/modifier-configuration-v1a/modifier-configuration-v1a.ino

```

<EssayerExemple id="stockage/modifier-configuration-v1a" source="sample" confirmation="Réécrit toute la zone de configuration : code de révision 111 (V1a) et nom STeaMi-07" />

Au démarrage suivant, `Steami.begin()` affiche `[STeaMi] Board V1a (read from the board config, revision 111)`.

</Release>
<Release releases="v1b">

```cpp file=.external/arduino-steami-sample/examples/stockage/modifier-configuration-v1b/modifier-configuration-v1b.ino

```

<EssayerExemple id="stockage/modifier-configuration-v1b" source="sample" confirmation="Réécrit toute la zone de configuration : code de révision 121 (V1b) et nom STeaMi-07" />

Au démarrage suivant, `Steami.begin()` affiche `[STeaMi] Board V1b (read from the board config, revision 121)`.

</Release>
<Release releases="v1c">

```cpp file=.external/arduino-steami-sample/examples/stockage/modifier-configuration-v1c/modifier-configuration-v1c.ino

```

<EssayerExemple id="stockage/modifier-configuration-v1c" source="sample" confirmation="Réécrit toute la zone de configuration : code de révision 131 (V1c de série ; un prototype a le code 130) et nom STeaMi-07" />

Au démarrage suivant, `Steami.begin()` affiche `[STeaMi] Board V1c (read from the board config, revision 131)`.

</Release>
</ReleaseTabs>

Ces programmes écrivent le code d'une carte de série. Un prototype a son propre code (`110`, `120` ou `130`, dans le même tableau). Le code de révision s'écrit une seule fois, par exemple par l'enseignant.

Les autres méthodes de `SteamiConfig` (calibrations, compteur de démarrages) sont listées dans [DAPLink : SteamiConfig](../reference/daplink.md#steamiconfig).

### Quand l'enregistrement échoue

`save()` fait d'abord les vérifications qui ne touchent pas la zone : la présence de la zone sur le firmware DAPLink, et la taille du texte JSON, qui doit rester sous 1024 octets. Elle efface ensuite la zone, puis l'écrit. En cas d'échec, elle renvoie `false` : les bibliothèques Arduino n'utilisent pas d'exceptions. `lastSaveError()` dit alors pourquoi, avec une valeur de `SteamiConfig::SaveError`, et `SteamiConfig::saveErrorText()` la traduit en une phrase en anglais :

| `lastSaveError()`                         | Texte de `saveErrorText()`                                              | État de la zone              |
| ----------------------------------------- | ----------------------------------------------------------------------- | ---------------------------- |
| `SteamiConfig::SaveError::NO_CONFIG_ZONE` | `no DAPLink config zone, nothing written`                               | pas touchée                  |
| `SteamiConfig::SaveError::TOO_LARGE`      | `the settings do not fit in the config zone, nothing written`           | pas touchée                  |
| `SteamiConfig::SaveError::ERASE_FAILED`   | `the erase of the config zone failed, the zone may be partly erased`    | peut-être effacée en partie  |
| `SteamiConfig::SaveError::WRITE_FAILED`   | `the write failed after the erase, the config zone is empty or partial` | vide, ou un texte JSON coupé |

`SteamiConfig::saveErrorMayHaveEmptiedZone()` renvoie `true` pour les deux dernières : le code de révision, le nom et les calibrations enregistrés peuvent alors être perdus. La copie en mémoire les garde encore : appeler de nouveau `save()` avant la fin du programme peut les réécrire. Ce programme essaie jusqu'à trois fois, et s'arrête dès que la zone n'a pas été touchée.

```cpp file=.external/arduino-steami-sample/examples/stockage/echec-enregistrement/echec-enregistrement.ino

```

<EssayerExemple id="stockage/echec-enregistrement" source="sample" confirmation="Réécrit toute la zone de configuration : nom STeaMi-07" />

Deux précautions évitent d'écrire par-dessus une zone mal lue :

- `load()` relit la zone et renvoie `false` quand elle ne contient pas un objet JSON valide. Contrairement au `load_strict()` de MicroPython, qui garde la copie en mémoire telle qu'elle était, `load()` la vide dans ce cas : un `save()` effacerait ensuite tous les réglages. Une zone vide donne une configuration vide, avec `true`.
- `isEmpty()` renvoie `true` quand la copie en mémoire n'a aucune valeur : une zone vide, mais aussi une lecture ratée. La tester avant un `save()`, et relire la zone si elle paraît vide sur une carte qui a des réglages.

## Les calibrations des capteurs

La zone de configuration peut garder une calibration pour plusieurs capteurs : la température (`tc`, gain et décalage par capteur), l'accéléromètre (`ca`), la boussole (`cm`) et le microphone (`mi`). Les clés et leur sens sont les mêmes qu'en [MicroPython](../micropython/stockage.md#les-calibrations-des-capteurs). Écrire une calibration et les outils pour la mesurer : voir [Reconnaître la carte](./carte.md#calibrations) et les exemples **STeaMi → STEAMI_CONFIG**. Ils **écrivent dans la zone de configuration** avec `save()` : lire les mises en garde de [Modifier la configuration](#modifier-la-configuration) avant de les lancer. L'activité [Calibrer les capteurs](./activites/calibration.md) explique la démarche, capteur par capteur.

### Une calibration appliquée sans rien faire

Les classes de mesure (`SteamiTemperature`, `SteamiAccelerometer`, `SteamiMagnetometer`…) appliquent ces calibrations automatiquement, une fois par composant, dans `begin()` ou à la première mesure, même quand la release est forcée : le programme n'a rien à faire. `Steami.printInfo()` ajoute alors `, calibrated` à la ligne du composant, par exemple `BME280 0x76 OK, calibrated`. Il n'a pas de ligne pour le microphone, qui n'est pas sur le bus I²C : `Steami.calibrated(SteamiChip::IMP34DT05)` indique si la calibration `mi` a été appliquée. Ce programme ne modifie rien : il fait une mesure avec trois classes, puis affiche l'état des composants.

```cpp file=.external/arduino-steami-sample/examples/stockage/calibration-appliquee/calibration-appliquee.ino

```

<EssayerExemple id="stockage/calibration-appliquee" source="sample" />

Sans zone de configuration, ou sans calibration pour un composant, les mesures ne changent pas. Un driver créé dans le programme, comme `SteamiBME280 bme(Steami.wire())`, ne reçoit pas la calibration : pour des mesures calibrées, garder les classes de mesure, ou le driver partagé (`Steami.bme280()`) après `Steami.calibrate(SteamiChip::BME280)`.

Exemples à essayer sur la carte : [Exemples DAPLINK_BRIDGE](./exemples/daplink-bridge.md), [Exemples DAPLINK_FLASH](./exemples/daplink-flash.md) et [Exemples STEAMI_CONFIG](./exemples/steami-config.md).

## Voir aussi

- La même page [en MicroPython](../micropython/stockage.md) et [en blocs](../blocs/stockage.md).
