---
title: API MicroPython
sidebar_position: 3
---

import micropython from '@site/micropython.json';

# API MicroPython

Trois modules de [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib) parlent au DAPLink. `DaplinkBridge` gère la liaison I2C ; `DaplinkFlash` et `SteamiConfig` passent par lui :

[![steami_config enregistre les réglages et daplink_flash écrit le fichier. Tous deux passent par daplink_bridge, le pont, qui parle au STM32F103 (DAPLink) par le bus I2C, à l'adresse 0x3B. Les réglages vont dans la zone de configuration, 1 Ko de la mémoire du STM32F103 ; le fichier va dans la mémoire flash W25Q64 et se voit sur le disque USB STeaMi.](/img/diagrams/reference-daplink-modules.svg)](pathname:///img/diagrams/reference-daplink-modules.svg)

## DaplinkBridge

Le pont gère toute la communication I2C avec le STM32F103 : identification, version du firmware, registres d'état et d'erreur, et accès à la config zone (1 Ko).

```python run
from machine import I2C
from daplink_bridge import DaplinkBridge

i2c = I2C("I2CINT")
bridge = DaplinkBridge(i2c)

print("WHO_AM_I:", hex(bridge.device_id()))
print("Config zone :", bridge.has_config_zone())
```

| Méthode                            | Description                                                                |
| ---------------------------------- | -------------------------------------------------------------------------- |
| `DaplinkBridge(i2c, address=0x3B)` | Créer le pont sur le bus I2C                                               |
| `device_id()`                      | Retourne WHO_AM_I (0x4C)                                                   |
| `firmware_version()`               | Retourne `(release, date)`, ou `None` si la version est inconnue           |
| `firmware_release_name()`          | Retourne `"AAAA-MM-JJ.N"`, `"dev"` pour un build local, ou `None`          |
| `busy()`                           | Retourne True si le pont est occupé                                        |
| `has_config_zone()`                | Retourne True si le firmware DAPLink a la config zone                      |
| `clear_config()`                   | Effacer la config zone                                                     |
| `write_config(data, offset=0)`     | Écrire dans la config zone (bytes ou str, offset de 0 à 1023)              |
| `read_config()`                    | Lire la config zone (octets jusqu'au premier 0xFF, `b""` si elle est vide) |

Les anciens firmwares DAPLink n'ont pas de config zone et se bloquent sur les commandes de configuration. Appeler `has_config_zone()` avant `read_config()`, `write_config()` ou `clear_config()`. Une fois connu, le résultat est gardé en mémoire et le test ne repasse pas sur le bus ; un pont qui ne répond pas (occupé, pas de réponse) donne False et sera testé de nouveau au prochain appel. `SteamiConfig` ne fait pas ce test lui-même.

L'exemple <a href={`https://github.com/steamicc/micropython-steami-lib/blob/${micropython.version}/lib/daplink_bridge/examples/bridge_info.py`}><code>bridge_info.py</code></a> de la bibliothèque affiche ce que rapporte le pont : son adresse, WHO_AM_I, l'indicateur d'occupation, le registre d'erreur, la présence de la config zone, puis le texte qu'elle contient (le JSON de `SteamiConfig` sur une carte configurée), avec un point à la place de chaque octet non imprimable. Il ne fait que lire, et ne lit pas la config zone d'un firmware qui ne l'a pas. C'est l'équivalent du croquis Arduino [bridge_info](../../arduino/reference/exemples/daplink-bridge.md#bridge_info).

### Lire la version du firmware

`firmware_version()` renvoie un tuple de deux entiers, `(release, date)` : le numéro N de la release `AAAA-MM-JJ.N` et la date `AAAAMMJJ`, par exemple `(5, 20261129)` pour la release 2026-11-29.5. Un firmware compilé localement donne `(0, 0)`. `firmware_release_name()` en fait le nom de la release, `"2026-11-29.5"`, ou `"dev"` quand le numéro vaut 0. Pour comparer deux releases, comparer le numéro, pas la date.

Les deux méthodes renvoient `None` avec un firmware antérieur à 2026-11-29.5, qui n'a pas la commande GET_VERSION, et quand le pont ne répond pas : erreur de bus, pont toujours occupé après 500 ms, réponse sans la marque `STM1` (voir [Commande GET_VERSION](./protocole-i2c.md#commande-get_version)). Un résultat connu est gardé en mémoire, la version comme l'absence de la commande : le bus n'est lu qu'au premier appel. Un pont qui n'a pas répondu est interrogé de nouveau à l'appel suivant.

L'exemple [`firmware_version.py`](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/daplink_bridge/examples/firmware_version.py) de la bibliothèque affiche la release, ou explique que le firmware est trop ancien :

```python file=.external/micropython-steami-lib/lib/daplink_bridge/examples/firmware_version.py

```

D'après le code de l'exemple, la console affiche avec la release 2026-11-29.5 :

```text
=== DAPLink firmware ===
Release:  2026-11-29.5
Number:   5
Date:     20261129
```

Avec un firmware compilé localement, les trois lignes donnent `dev`, `0` et `0`. Avec un firmware plus ancien, ou si le pont ne répond pas, l'exemple écrit `Version unknown: this DAPLink firmware is older than the`, `I2C version command (GET_VERSION), or the bridge did not answer.` puis `Update the DAPLink firmware to read its release here.` (voir [Mettre à jour l'interface USB](../../preparer/mettre-a-jour-daplink.md#mise-à-jour-du-firmware)).

## DaplinkFlash

`DaplinkFlash` gère le fichier de la flash externe W25Q64, que l'ordinateur voit sur le disque USB.

```python run
from machine import I2C
from daplink_bridge import DaplinkBridge
from daplink_flash import DaplinkFlash

i2c = I2C("I2CINT")
bridge = DaplinkBridge(i2c)
flash = DaplinkFlash(bridge)
print("Fichier courant :", flash.get_filename())  # lecture seule
```

| Méthode                   | Description                       |
| ------------------------- | --------------------------------- |
| `DaplinkFlash(bridge)`    | Créer le driver sur un pont       |
| `set_filename(name, ext)` | Définir le fichier (format 8.3)   |
| `get_filename()`          | Retourne (name, ext)              |
| `clear_flash()`           | Effacer toute la flash W25Q64     |
| `write(data)`             | Écrire des données (bytes ou str) |
| `write_line(text)`        | Écrire une ligne (texte + \\n)    |
| `read_sector(sector)`     | Lire un secteur de 256 octets     |
| `read(length=None)`       | Lire le fichier courant           |

`clear_flash()` n'efface pas la config zone, qui se trouve dans la flash interne du STM32F103.

## Exemple : écrire des données CSV

```python file=.external/micropython-steami-lib/lib/daplink_flash/examples/write_csv.py confirm="Efface le contenu du fichier du disque USB, le renomme DATA.CSV et y écrit 4 lignes : contenu précédent effacé définitivement"

```

L'exemple lit l'identifiant du pont (`WHO_AM_I`), nomme le fichier `DATA.CSV`, l'efface, attend 500 ms, puis y écrit un en-tête et trois lignes de mesures (`temperature`, `humidity`, `pressure`, séparées par des points-virgules). Il relit ensuite le fichier et affiche son contenu en anglais dans la console. Les valeurs sont des exemples fixes, sans lecture de capteur.

Les données sont ensuite accessibles via USB Mass Storage en branchant la carte à un ordinateur.

## SteamiConfig

```python run
from machine import I2C
from daplink_bridge import DaplinkBridge
from steami_config import SteamiConfig

i2c = I2C("I2CINT")
bridge = DaplinkBridge(i2c)
config = SteamiConfig(bridge)

if bridge.has_config_zone():
    config.load()
    if config.is_empty():
        print("Config zone empty: the board is detected by probing")
    else:
        print(f"Board: {config.board_name}")
        print(f"Revision: {config.board_revision}")
else:
    print("DAPLink sans config zone : mettre à jour le firmware")
```

| Propriété / Méthode                                  | Description                                     |
| ---------------------------------------------------- | ----------------------------------------------- |
| `SteamiConfig(bridge)`                               | Créer la config sur un pont                     |
| `load()`                                             | Charger la config depuis la flash               |
| `load_strict()`                                      | Charger, mais `ValueError` si le JSON est faux  |
| `is_empty()`                                         | `True` quand la copie en mémoire est vide       |
| `save()`                                             | Sauvegarder (`SteamiConfigSaveError` si échec)  |
| `board_revision`                                     | Code de révision (int ou None)                  |
| `board_name`                                         | Nom de la carte (str ou None)                   |
| `set_temperature_calibration(sensor, gain, offset)`  | Stocker la calibration température              |
| `get_temperature_calibration(sensor)`                | Lire la calibration température                 |
| `apply_temperature_calibration(sensor_instance)`     | Appliquer la calibration à un capteur           |
| `set_magnetometer_calibration(hard_iron_x, …)`       | Stocker la calibration du LIS2MDL (6 valeurs)   |
| `get_magnetometer_calibration()`                     | Lire la calibration du LIS2MDL                  |
| `apply_magnetometer_calibration(lis2mdl_instance)`   | Appliquer la calibration au LIS2MDL             |
| `set_accelerometer_calibration(ox, oy, oz)`          | Stocker les décalages de l'accéléromètre (en g) |
| `get_accelerometer_calibration()`                    | Lire les décalages de l'accéléromètre           |
| `apply_accelerometer_calibration(ism330dl_instance)` | Appliquer les décalages à l'ISM330DL            |
| `set_microphone_calibration(offset)`                 | Stocker le décalage du microphone (en dB)       |
| `get_microphone_calibration()`                       | Lire le décalage du microphone (dict ou None)   |
| `clear_microphone_calibration()`                     | Retirer le décalage du microphone               |
| `apply_microphone_calibration(imp34dt05_instance)`   | Appliquer le décalage à l'IMP34DT05             |
| `set_boot_count(count)`                              | Fixer le compteur de démarrages                 |
| `get_boot_count()`                                   | Lire le compteur de démarrages (int ou None)    |
| `increment_boot_count()`                             | Ajouter 1 au compteur de démarrages             |

Les méthodes `set_*` et `increment_boot_count()` ne modifient que la copie en mémoire : `save()` l'écrit dans la config zone. Le code de révision est décrit dans [Révisions de la carte](../../../hardware/revisions.md#identifier-sa-version).

### Capteurs supportés pour la calibration température

| Clé   | Capteur                                          |
| ----- | ------------------------------------------------ |
| `mag` | LIS2MDL                                          |
| `ism` | ISM330DL                                         |
| `hid` | WSEN-HIDS                                        |
| `pad` | WSEN-PADS                                        |
| `bme` | BME280                                           |
| `hts` | WSEN-HIDS (ancienne clé, lue pour compatibilité) |

La clé `hts` vient d'anciens outils de calibration, qui rangeaient sous ce nom la calibration du capteur d'humidité à l'adresse `0x5F`. Ce capteur est le WSEN-HIDS : aucune carte STeaMi ne porte de HTS221. `steami_config` lit et écrit toujours cette clé sous le nom `hts221`, pour relire les zones déjà écrites. Le driver [`steami`](../../micropython/reference/pilotes.md#drivers-disponibles) s'en sert pour le WSEN-HIDS quand la clé `hid` manque ou ne contient que la calibration neutre (gain 1, décalage 0).

### Format JSON de la config zone

```json
{
  "rev": 131,
  "name": "STeaMi-01",
  "tc": { "hid": { "g": 1.0, "o": -0.5 }, "pad": { "g": 1.0, "o": -1.73 } },
  "cm": { "hx": 12.3, "hy": -5.1, "hz": 0.8, "sx": 1.01, "sy": 0.98, "sz": 1.0 },
  "ca": { "ox": 0.01, "oy": -0.02, "oz": 0.03 },
  "mi": { "o": -2.5 },
  "bc": 0
}
```

| Clé    | Contenu                                                                  |
| ------ | ------------------------------------------------------------------------ |
| `rev`  | Code de révision de la carte                                             |
| `name` | Nom de la carte                                                          |
| `tc`   | Calibration température par capteur : gain `g`, offset `o`               |
| `cm`   | Calibration du magnétomètre : hard-iron `hx/hy/hz`, soft-iron `sx/sy/sz` |
| `ca`   | Décalages de l'accéléromètre en g : `ox/oy/oz`                           |
| `mi`   | Décalage du niveau sonore du microphone, en dB : `o`                     |
| `bc`   | Compteur de démarrages                                                   |
