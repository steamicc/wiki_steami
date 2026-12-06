---
title: Stockage
sidebar_position: 9
---

import TOCInline from '@theme/TOCInline';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Stockage : fichiers, disque USB et configuration

Un programme MicroPython peut garder des données d'un démarrage à l'autre à trois endroits de la carte STeaMi :

| Stockage                                                | Mémoire                                                                                                      | Taille                | Depuis le programme                | Depuis l'ordinateur                                      |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ | --------------------- | ---------------------------------- | -------------------------------------------------------- |
| [Fichiers de la carte](#les-fichiers-de-la-carte-flash) | flash interne du [STM32WB55](/docs/hardware/main-components/stm32wb55), qui exécute MicroPython              | 240 Ko                | `open()`, module `os`              | [Thonny](./outils/thonny), [mpremote](./outils/mpremote) |
| [Fichier du disque USB](#le-fichier-du-disque-usb)      | flash externe [W25Q64](/docs/hardware/main-components/w25q64), gérée par le DAPLink                          | 8 Mo, un seul fichier | `daplink_flash`                    | lecteur **STEAMI**, en lecture (le supprimer le vide)    |
| [Zone de configuration](#la-zone-de-configuration)      | flash interne du [STM32F103](/docs/hardware/main-components/stm32f103), qui exécute le [DAPLink](../daplink) | 1 Ko                  | `Steami.config()`, `steami_config` | aucun accès direct                                       |

Les fichiers de la carte servent aux programmes (`main.py`) et aux données du programme ; le fichier du disque USB, à un relevé de mesures que l'ordinateur ouvre comme un fichier ordinaire ; la zone de configuration, au code de révision de la carte, à son nom et aux [calibrations des capteurs](#les-calibrations-des-capteurs).

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

:::warning

Les programmes de cette page qui écrivent dans une mémoire flash ont le bouton **Essayer sur la carte**, mais celui-ci demande une confirmation qui dit ce qui sera modifié, car ils modifient la carte de façon durable : lire d'abord les mises en garde de leur section. Les programmes qui ne font que lire le lancent directement (voir [Essayer le code sur la carte](./essayer)).

:::

Les trois releases (V1a, V1b, V1c) ont le même STM32WB55, la même flash W25Q64 et le même STM32F103 : les exemples de cette page tournent sans changement sur chacune, sauf deux. Le programme qui écrit le code de révision ([Modifier la configuration](#modifier-la-configuration)) a une version par release, et les [calibrations de la température](#calibrer-la-température) changent de capteur d'une release à l'autre.

## Les fichiers de la carte (/flash)

MicroPython range ses fichiers dans un système de fichiers monté sous `/flash`, dans 240 Ko de la flash interne du STM32WB55 (à partir de l'adresse `0x08088000`, d'après le [script d'édition de liens de la carte](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/ports/stm32/boards/STEAM32_WB55RG/stm32wb55xg_steami.ld)). Au démarrage, MicroPython exécute `boot.py` puis `main.py` s'ils s'y trouvent (voir [Enregistrer un programme sur la carte](./essayer#enregistrer-un-programme-sur-la-carte)). Les drivers de la bibliothèque STeaMi ne prennent pas de place dans `/flash` : ils sont intégrés au firmware.

Ces fichiers ne sont pas visibles sur le lecteur **STEAMI** : ce lecteur, présenté par le DAPLink, ne montre que ses fichiers d'information (comme `DETAILS.TXT`) et le [fichier de la W25Q64](#le-fichier-du-disque-usb). Pour les voir depuis l'ordinateur, passer par Thonny ([Gérer les fichiers](./outils/thonny#gérer-les-fichiers)) ou par mpremote ([Lister les fichiers sur la carte](./outils/mpremote#lister-les-fichiers-sur-la-carte)).

### Lister les fichiers et la place libre

Ce programme ne modifie rien : il affiche le contenu de `/flash` et la place qui reste.

```python run
import os

print("Fichiers de /flash :", os.listdir("/flash"))

infos = os.statvfs("/flash")
taille = infos[1] * infos[2]  # taille d'un bloc × nombre de blocs
libre = infos[1] * infos[3]  # taille d'un bloc × blocs libres
print("Taille : {} Ko, libre : {} Ko".format(taille // 1024, libre // 1024))
```

Le système de fichiers garde pour lui une partie des 240 Ko : la taille affichée est un peu plus petite.

### Écrire un fichier

`open()` écrit un fichier comme sous Python sur un ordinateur. Ce programme ajoute dix mesures de température au fichier `/flash/mesures.csv`, une par seconde, avec la classe `Temperature` de la [couche `steami`](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami), qui choisit le capteur de la carte (BME280 sur une V1c, WSEN-HIDS sur une V1a ou une V1b) :

```python run confirm="Ajoute dix lignes au fichier /flash/mesures.csv"
from time import sleep

from steami import Temperature

temperature = Temperature()

with open("/flash/mesures.csv", "a") as fichier:  # "a" : ajouter à la fin
    for seconde in range(10):
        fichier.write("{};{:.2f}\n".format(seconde, temperature.read()))
        sleep(1)

print("10 mesures ajoutées à /flash/mesures.csv")
```

Avant de lancer un programme qui écrit dans `/flash` :

- **Le mode compte.** `"a"` ajoute les lignes à la fin du fichier ; `"w"` efface d'abord tout le fichier. Un programme lancé deux fois avec `"w"` perd le premier relevé.
- **Fermer le fichier.** Les données ne sont sûres qu'une fois le fichier fermé, ce que fait la sortie du bloc `with`. Une coupure d'alimentation ou un appui sur **Reset** pendant l'écriture peut laisser le fichier incomplet.
- **Écrire peu souvent.** Une page de flash ne supporte qu'un nombre limité d'effacements (de l'ordre de 10 000 pour le STM32WB55). Regrouper les mesures et écrire une ligne toutes les quelques secondes, pas à chaque tour d'une boucle rapide.
- **Ne pas remplacer `main.py` par erreur.** Écrire dans un fichier nommé `main.py` ou `boot.py` change ce que la carte exécute au démarrage.

### Relire un fichier

Ce programme ne fait que lire : il affiche le fichier écrit plus haut, ou un message s'il n'existe pas encore.

```python run
try:
    with open("/flash/mesures.csv") as fichier:
        for ligne in fichier:
            print(ligne.rstrip())
except OSError:
    print("Pas encore de fichier /flash/mesures.csv")
```

Pour copier le fichier sur l'ordinateur : `mpremote cp :mesures.csv .` (voir [mpremote](./outils/mpremote#copier-des-fichiers-sur-la-carte)), ou le menu **Fichiers** de [Thonny](./outils/thonny#gérer-les-fichiers). `mpremote rm :mesures.csv` le supprime.

Le bouton **Essayer sur la carte** dépose les fichiers annexes d'un programme dans un disque en mémoire vive, `/ram`, qui disparaît au redémarrage (voir [Un programme lancé sans être enregistré](./essayer#un-programme-lancé-sans-être-enregistré)). Rien de ce qui est écrit dans `/ram` ne survit à un redémarrage.

## Le fichier du disque USB

Le DAPLink, le second microcontrôleur de la carte, fait apparaître le lecteur **STEAMI** sur l'ordinateur. Il garde un seul fichier dans la flash externe W25Q64 de 8 Mo. Un programme MicroPython y ajoute des lignes avec la classe `UsbFile` de la couche `steami`, ou avec le driver [`daplink_flash`](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/daplink_flash), et l'ordinateur ouvre ensuite ce fichier depuis le lecteur, par exemple dans un tableur. Le driver passe par le pont [`daplink_bridge`](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/daplink_bridge), sur le bus I²C interne de la carte, `Steami.i2c()` ; `UsbFile` utilise ces mêmes drivers, partagés par `Steami.daplink_bridge()` et `Steami.daplink_flash()`. Le protocole entre les deux microcontrôleurs est décrit dans [DAPLink — Protocole I2C](../daplink#protocole-i2c).

### Écrire avec `UsbFile`

Cet exemple de la bibliothèque nomme le fichier `TEMP.CSV` et y ajoute une mesure de température toutes les 10 secondes, sans fin. Les lignes s'ajoutent à la suite du contenu existant, au format `secondes,température`, séparées par une virgule : par exemple `20,24.31`. Pour effacer le fichier et repartir avec l'en-tête `seconds,temperature_c`, maintenir le bouton A pendant le démarrage du programme : la console affiche alors `Button A held: erasing the file (up to about 20 s).`, puis `Erase failed: the file keeps its content.` si l'effacement échoue. Chaque ligne écrite est aussi affichée dans la console ; `Write failed (flash full?).` signale un échec d'écriture, et `No USB file:` suivi de la cause un pont qui ne répond pas, ce qui arrête le programme. Pour voir `TEMP.CSV` sur le lecteur, débrancher puis rebrancher la carte, puis l'ouvrir dans un tableur.

```python file=.external/micropython-steami-lib/lib/steami/examples/usb_file.py confirm="Renomme le fichier du disque USB en TEMP.CSV et y ajoute une ligne toutes les 10 s sans fin ; avec le bouton A tenu au démarrage, efface d'abord son contenu (jusqu'à 20 s)"

```

`UsbFile` fonctionne sur les trois releases, et ses trois méthodes **modifient la carte** : elles écrivent dans la flash externe, qui garde le fichier après un redémarrage.

- `set_name(nom, ext)` renomme le fichier, sans toucher à son contenu ; l'extension vaut `"CSV"` par défaut.
- `write_line(texte)` ajoute le texte et un retour à la ligne à la fin du fichier. L'écriture prend environ 6 ms par octet.
- `clear()` efface le contenu du fichier et garde son nom. Il attend la fin de l'effacement, environ 0,4 s pour un petit fichier et jusqu'à 20 s pour un fichier plein (5 min au plus), puis relit le début du fichier : il renvoie `True` seulement si l'effacement est confirmé.

Chacune renvoie `True` une fois faite, `False` si le pont du DAPLink ne répond pas ou si l'écriture a échoué (fichier plein). `UsbFile` ne lit pas le fichier : la lecture passe par le driver, ci-dessous. Ce qu'il faut savoir sur le fichier, son nom et son effacement est détaillé dans [Écrire dans le fichier](#écrire-dans-le-fichier).

### Lire le fichier

Cet exemple de la bibliothèque ([`read_file.py`](./exemples/daplink-flash#read_file)) affiche le nom et le contenu du fichier, sans le modifier :

```python file=.external/micropython-steami-lib/lib/daplink_flash/examples/read_file.py

```

La lecture demande un firmware DAPLink de mars 2026 ou plus récent : avec un firmware plus ancien, le fichier paraît vide au programme. Le [mettre à jour](../daplink#mise-à-jour-du-firmware) corrige le problème. `read()` lit le fichier par secteurs de 256 octets, avec une pause de 200 ms par secteur : compter environ une seconde par kilo-octet. `read(1000)` ne lit que les 1000 premiers octets.

### Écrire dans le fichier

Ce programme écrit dans le même fichier que celui de [`UsbFile`](#écrire-avec-usbfile), mais avec le driver `daplink_flash`, et s'arrête au bout de 30 secondes : il ajoute trente mesures de température au fichier, une par seconde, et le nomme `TEMP.CSV` :

```python run confirm="Renomme le fichier du disque USB en TEMP.CSV et y ajoute 31 lignes"
from time import sleep

from daplink_bridge import DaplinkBridge
from daplink_flash import DaplinkFlash
from steami import Steami, Temperature

fichier = DaplinkFlash(DaplinkBridge(Steami.i2c()))
fichier.set_filename("TEMP", "CSV")  # TEMP.CSV sur le lecteur STEAMI

temperature = Temperature()
fichier.write_line("secondes;temperature")
for seconde in range(30):
    fichier.write_line("{};{:.2f}".format(seconde, temperature.read()))
    sleep(1)

print("30 lignes ajoutées à TEMP.CSV")
```

Ce qu'il faut savoir sur ce fichier :

- **Un seul fichier.** `set_filename()` le renomme sans effacer son contenu : un autre programme écrit dans ce même fichier. Le nom compte 8 caractères au plus et l'extension 3 ; les minuscules deviennent des majuscules.
- **Les lignes s'ajoutent.** Chaque lancement du programme ajoute ses lignes après les précédentes, et le compteur repart à 0 : l'en-tête `secondes;temperature` sépare les séries. Le fichier peut atteindre 8 Mo moins 4 Ko (le dernier secteur de 4 Ko garde le nom) ; au-delà, `write()` lève une erreur `OSError`.
- **Voir le fichier à jour.** Le lecteur **STEAMI** montre le fichier tel qu'il était au démarrage du DAPLink, en lecture seule (mais le supprimer le vide, voir plus bas), et ne le montre pas s'il est vide. Pour voir les nouvelles lignes, débrancher le câble USB, et aussi la batterie si elle est branchée (elle garde le DAPLink alimenté), puis rebrancher. Le bouton **Reset** ne suffit pas.
- **Vider le fichier.** `fichier.clear_flash()` efface le contenu et garde le nom. L'appeler volontairement, et pas au début d'un programme qui démarre seul (`main.py`) : le relevé serait effacé à chaque démarrage. L'effacement prend de moins d'une seconde à une vingtaine de secondes selon la taille du fichier ; la commande suivante attend sa fin.

:::warning

Supprimer le fichier sur le lecteur **STEAMI**, ou le mettre à la corbeille, efface aussi son contenu dans la W25Q64 : le DAPLink voit la suppression et lance le même effacement que `clear_flash()`, le nom est gardé (voir `vfs_user_file_change_handler_hook` dans [`steami32.c`](https://github.com/steamicc/DAPLink/blob/release_letssteam/source/board/steami/steami32.c)). L'attribut lecture seule n'empêche pas la suppression : Linux la permet, Windows demande seulement une confirmation. Copier le fichier sur l'ordinateur avant de le supprimer du lecteur.

:::

`clear_flash()` ne touche ni aux fichiers de `/flash`, ni à la zone de configuration.

### Autres exemples du driver

Dans [lib/daplink_flash/examples](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/daplink_flash/examples), présentés un par un dans [Exemples DAPLINK_FLASH](./exemples/daplink-flash) :

| Exemple                                                  | Ce qu'il fait                                                                                                                                                                                     | Modifie la carte                                                                                          |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| [`flash_info.py`](./exemples/daplink-flash#flash_info)   | Affiche l'identifiant du pont, ses registres d'état et le nom du fichier                                                                                                                          | non                                                                                                       |
| [`read_file.py`](./exemples/daplink-flash#read_file)     | Affiche le fichier                                                                                                                                                                                | non                                                                                                       |
| [`write_csv.py`](./exemples/daplink-flash#write_csv)     | Nomme le fichier `DATA.CSV`, l'efface, puis y écrit quatre lignes                                                                                                                                 | **oui** : le fichier précédent est effacé                                                                 |
| [`sensor_log.py`](./exemples/daplink-flash#sensor_log)   | Nomme le fichier `SENSORS.CSV`, l'efface, y écrit 200 lignes simulées et les relit                                                                                                                | **oui** : le fichier précédent est effacé                                                                 |
| [`data_logger.py`](./exemples/daplink-flash#data_logger) | Nomme le fichier `LOG.CSV` s'il n'a pas de nom, affiche son premier kilo-octet, puis y ajoute toutes les 10 secondes une ligne : les secondes écoulées et la tension de la broche P3, de 0 à 1023 | **oui** : des lignes s'ajoutent au fichier, sans l'effacer                                                |
| [`erase_flash.py`](./exemples/daplink-flash#erase_flash) | Efface le fichier                                                                                                                                                                                 | **oui** : le fichier est effacé                                                                           |
| [`config_zone.py`](./exemples/daplink-flash#config_zone) | Teste la zone de configuration                                                                                                                                                                    | **oui** : efface **toute la zone de configuration** et le contenu du fichier du disque USB, voir plus bas |

## La zone de configuration

La zone de configuration est une page de 1 Ko de la flash interne du STM32F103, entre le bootloader et le firmware du DAPLink. Elle garde, au format JSON :

- le code de révision de la carte (`rev`), qui dit si c'est une V1a, une V1b ou une V1c (voir [Identifier sa version](/docs/hardware/revisions#identifier-sa-version)) ;
- le nom de la carte (`name`) ;
- les [calibrations des capteurs](#les-calibrations-des-capteurs) (`tc`, `cm`, `ca`, `mi`) ;
- un compteur de démarrages (`bc`).

Le détail du format est donné dans [DAPLink — Format JSON de la config zone](../daplink#format-json-de-la-config-zone). Les bibliothèques MicroPython et [Arduino](../arduino/carte#calibrations) lisent les mêmes clés : une calibration faite avec l'une sert à l'autre.

### Lire la configuration

`Steami.config()` renvoie la configuration de la carte, chargée au premier appel, ou `None` si le firmware DAPLink n'a pas de zone de configuration (les anciens firmwares) ou si la zone est illisible. Ce programme ne modifie rien :

```python run
from steami import Steami

Steami.begin()  # reconnaît la release, au besoin par la zone de configuration
config = Steami.config()
if config is None:
    print("Pas de zone de configuration : mettre à jour le DAPLink")
else:
    print("Nom de la carte :", config.board_name)
    print("Code de révision :", config.board_revision)
    print("Release :", Steami.release_name(), "- trouvée par :", Steami.origin())
```

`board_name` et `board_revision` valent `None` quand la zone ne contient pas ces valeurs. `Steami.origin()` vaut `config` quand la release vient du code de révision, `probe` quand elle a été reconnue à ses capteurs (voir le [README de `steami`](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/steami/README.md#release)).

L'exemple [`show_config.py`](./exemples/steami-config#show_config) de `steami_config` affiche toute la zone : révision décodée, nom, calibrations, compteur de démarrages et contenu brut. Il ne modifie rien :

```python file=.external/micropython-steami-lib/lib/steami_config/examples/show_config.py

```

Ce programme crée lui-même le pont et la configuration : `SteamiConfig(DaplinkBridge(I2C("I2CINT")))`. Sans la couche `steami`, appeler `bridge.has_config_zone()` avant `load()` sur une carte dont le DAPLink est ancien : sur ces firmwares, les commandes de la zone de configuration bloquent le pont (voir [DaplinkBridge](../daplink#daplinkbridge)). `Steami.config()` fait ce test.

### Modifier la configuration

:::danger

`save()` efface toute la zone de configuration, puis y écrit la copie que le programme a en mémoire : révision, nom, calibrations et compteur de démarrages. Avant un `save()` :

- lancer d'abord `show_config.py` et noter ce qu'il affiche. Une lecture ratée ressemble à une zone vide : `save()` effacerait alors les calibrations. Les programmes de cette page relisent donc la zone avec `load_strict()`, jusqu'à trois fois si elle paraît vide, et s'arrêtent avant `save()` quand elle est invalide ou qu'elle paraît vide alors que la carte y avait lu des réglages au démarrage. Une zone réellement vide est écrite : il n'y a rien à perdre (voir [Quand l'enregistrement échoue](#quand-lenregistrement-échoue)) ;
- ne pas interrompre le programme (bouton **Reset**, câble USB, **Arrêter**) pendant `save()` : entre l'effacement et l'écriture, la zone est vide.

:::

Les méthodes `set_…` et les affectations comme `config.board_name = "…"` ne changent que la copie en mémoire ; `save()` l'écrit dans la zone. Ce programme corrige le code de révision et le nom de la carte. Le code dépend de la release : reconnaître d'abord la carte avec [Identifier sa version](/docs/hardware/revisions#identifier-sa-version), puis prendre le programme de son onglet. Un code faux fait prendre la carte pour une autre release : sur une V1a ou une V1b enregistrée en `131`, `Temperature()` cherche le BME280 de la V1c et ne mesure plus rien.

<ReleaseTabs>
<Release releases="v1a">

```python run confirm="Réécrit toute la zone de configuration : code de révision 111 (V1a) et nom STeaMi-07"
from time import sleep_ms

from steami import Steami

config = Steami.config()
if config is None:
    print("Pas de zone de configuration : mettre à jour le DAPLink")
else:
    reglages_au_demarrage = not config.is_empty()  # lus par la carte au démarrage
    try:
        # Une lecture ratée ressemble à une zone vide : relire avant d'écrire.
        for essai in range(3):
            if essai:
                sleep_ms(200)
            config.load_strict()  # refuse un contenu qui n'est pas du JSON valide
            if not config.is_empty():
                break
    except ValueError:
        print("La zone ne contient pas de JSON valide : rien changé")
    else:
        if reglages_au_demarrage and config.is_empty():
            print("La zone paraît vide alors qu'elle avait des réglages : rien écrit")
        else:
            print("Avant :", config.board_revision, config.board_name)
            config.board_revision = 111  # V1a de série
            config.board_name = "STeaMi-07"
            config.save()  # réécrit toute la zone
            print("Enregistré")
```

Au démarrage suivant, `Steami.begin()` affiche `[STeaMi] Board V1a (read from the board config, revision 111)`.

</Release>
<Release releases="v1b">

```python run confirm="Réécrit toute la zone de configuration : code de révision 121 (V1b) et nom STeaMi-07"
from time import sleep_ms

from steami import Steami

config = Steami.config()
if config is None:
    print("Pas de zone de configuration : mettre à jour le DAPLink")
else:
    reglages_au_demarrage = not config.is_empty()  # lus par la carte au démarrage
    try:
        # Une lecture ratée ressemble à une zone vide : relire avant d'écrire.
        for essai in range(3):
            if essai:
                sleep_ms(200)
            config.load_strict()  # refuse un contenu qui n'est pas du JSON valide
            if not config.is_empty():
                break
    except ValueError:
        print("La zone ne contient pas de JSON valide : rien changé")
    else:
        if reglages_au_demarrage and config.is_empty():
            print("La zone paraît vide alors qu'elle avait des réglages : rien écrit")
        else:
            print("Avant :", config.board_revision, config.board_name)
            config.board_revision = 121  # V1b de série
            config.board_name = "STeaMi-07"
            config.save()  # réécrit toute la zone
            print("Enregistré")
```

Au démarrage suivant, `Steami.begin()` affiche `[STeaMi] Board V1b (read from the board config, revision 121)`.

</Release>
<Release releases="v1c">

```python run confirm="Réécrit toute la zone de configuration : code de révision 131 (V1c de série ; un prototype a le code 130) et nom STeaMi-07"
from time import sleep_ms

from steami import Steami

config = Steami.config()
if config is None:
    print("Pas de zone de configuration : mettre à jour le DAPLink")
else:
    reglages_au_demarrage = not config.is_empty()  # lus par la carte au démarrage
    try:
        # Une lecture ratée ressemble à une zone vide : relire avant d'écrire.
        for essai in range(3):
            if essai:
                sleep_ms(200)
            config.load_strict()  # refuse un contenu qui n'est pas du JSON valide
            if not config.is_empty():
                break
    except ValueError:
        print("La zone ne contient pas de JSON valide : rien changé")
    else:
        if reglages_au_demarrage and config.is_empty():
            print("La zone paraît vide alors qu'elle avait des réglages : rien écrit")
        else:
            print("Avant :", config.board_revision, config.board_name)
            config.board_revision = 131  # V1c de série
            config.board_name = "STeaMi-07"
            config.save()  # réécrit toute la zone
            print("Enregistré")
```

Au démarrage suivant, `Steami.begin()` affiche `[STeaMi] Board V1c (read from the board config, revision 131)`.

</Release>
</ReleaseTabs>

Ces programmes écrivent le code d'une carte de série. Un prototype a son propre code (`110`, `120` ou `130`, dans le même tableau). Le code de révision s'écrit une seule fois, par exemple par l'enseignant.

Les autres méthodes de `SteamiConfig` (calibrations, compteur de démarrages) sont listées dans [DAPLink — SteamiConfig](../daplink#steamiconfig) et dans le [README de `steami_config`](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/steami_config/README.md).

### Quand l'enregistrement échoue

`save()` fait d'abord les vérifications qui ne touchent pas la zone : la présence de la zone sur le firmware DAPLink, et la taille du texte JSON, qui doit rester sous 1024 octets. Elle efface ensuite la zone, puis l'écrit. En cas d'échec, elle lève une erreur `SteamiConfigSaveError` du module `steami_config`, une sorte d'`OSError`. Son attribut `reason` dit pourquoi, et son texte, `str(erreur)`, le dit en une phrase en anglais :

| `reason`                               | Texte de l'erreur                                                       | État de la zone              |
| -------------------------------------- | ----------------------------------------------------------------------- | ---------------------------- |
| `SteamiConfigSaveError.NO_CONFIG_ZONE` | `no DAPLink config zone, nothing written`                               | pas touchée                  |
| `SteamiConfigSaveError.TOO_LARGE`      | `the settings do not fit in the config zone, nothing written`           | pas touchée                  |
| `SteamiConfigSaveError.ERASE_FAILED`   | `the erase of the config zone failed, the zone may be partly erased`    | peut-être effacée en partie  |
| `SteamiConfigSaveError.WRITE_FAILED`   | `the write failed after the erase, the config zone is empty or partial` | vide, ou un texte JSON coupé |

L'attribut `zone_may_be_empty` vaut `True` pour les deux dernières : le code de révision, le nom et les calibrations enregistrés peuvent alors être perdus. La copie en mémoire les garde encore : appeler de nouveau `save()` avant la fin du programme peut les réécrire.

```python run confirm="Réécrit toute la zone de configuration : nom STeaMi-07"
from steami import Steami
from steami_config import SteamiConfigSaveError

config = Steami.config()
if config is None:
    print("Pas de zone de configuration : mettre à jour le DAPLink")
else:
    config.board_name = "STeaMi-07"
    for essai in range(3):
        try:
            config.save()
            print("Enregistré")
            break
        except SteamiConfigSaveError as erreur:
            print("Échec :", erreur)
            if not erreur.zone_may_be_empty:
                break  # la zone n'a pas été touchée : inutile de réessayer
```

Deux méthodes aident à ne pas écrire par-dessus une zone mal lue :

- `load()` relit la zone, mais un texte qui n'est pas du JSON valide lui donne une configuration vide, sans erreur : un `save()` effacerait ensuite tous les réglages. `load_strict()` relit la zone et lève une erreur `ValueError` quand elle ne contient pas un objet JSON valide ; la copie en mémoire reste alors telle qu'elle était. Une zone vide donne une configuration vide, sans erreur.
- `is_empty()` renvoie `True` quand la copie en mémoire n'a aucune valeur : une zone vide, mais aussi une lecture ratée. La tester avant un `save()`, et relire la zone si elle paraît vide sur une carte qui a des réglages.

Les [outils de calibration](#ce-que-vérifient-les-outils-de-calibration) suivent ces précautions.

## Les calibrations des capteurs

La zone de configuration peut garder une calibration pour plusieurs capteurs :

| Clé  | Contenu                                                                        | Capteur                                         | Mesures corrigées par `steami`                                      |
| ---- | ------------------------------------------------------------------------------ | ----------------------------------------------- | ------------------------------------------------------------------- |
| `tc` | gain `g` et décalage `o` de la température, par capteur (`bme`, `hid`, `pad`…) | BME280, WSEN-HIDS, WSEN-PADS, LIS2MDL, ISM330DL | `Temperature`                                                       |
| `ca` | décalages `ox`, `oy`, `oz` de l'accéléromètre, en g                            | ISM330DL                                        | `Accelerometer`                                                     |
| `cm` | décalages `hx`, `hy`, `hz` et échelles `sx`, `sy`, `sz` du magnétomètre        | LIS2MDL                                         | `Magnetometer` (décalages seuls), `Compass` (décalages et échelles) |
| `mi` | décalage `o` du niveau sonore, en dB                                           | IMP34DT05                                       | `Microphone`                                                        |

La température corrigée vaut `mesure × gain + décalage`.

### Une calibration appliquée sans rien faire

Les classes de la couche `steami` appliquent ces calibrations automatiquement, une fois par capteur, à leur démarrage (`begin()` ou première mesure), même quand la release est forcée : le programme n'a rien à faire. `Steami.print_info()` ajoute alors `, calibrated` à la ligne du capteur, par exemple `BME280 0x76 OK, calibrated`. Il n'a pas de ligne pour le microphone, qui n'est pas sur le bus I²C : `Steami.calibrated("IMP34DT05")` indique si la calibration `mi` a été appliquée (voir le programme de [Calibration](./capteurs#calibration)). Ce programme ne modifie rien : il fait une mesure avec trois classes, puis affiche l'état des capteurs.

```python run
from steami import Accelerometer, Magnetometer, Steami, Temperature

print("Température :", Temperature().read(), "°C")
print("Accélération :", Accelerometer().read())
print("Champ magnétique :", Magnetometer().read())
Steami.print_info()
```

Sans zone de configuration, ou sans calibration pour un capteur, les mesures ne changent pas. Un driver créé dans le programme, comme `BME280(I2C("I2CINT"))`, ne reçoit pas la calibration : pour des mesures calibrées, garder les classes de `steami`, ou le driver partagé (`Steami.bme280()`) après `Steami.calibrate(Chip.BME280)`. Les décalages de température de `mag` et `ism` ne sont appliqués par aucune classe : ils servent aux programmes qui lisent la température du LIS2MDL ou de l'ISM330DL avec leur driver et `config.apply_temperature_calibration(driver)`. Le décalage `mi` du microphone va au pilote partagé, `Steami.imp34dt05()` : tous les objets `Microphone` le lisent, et `Microphone.set_offset()` s'y ajoute.

Les outils de calibration sont dans [lib/steami_config/examples](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami_config/examples), présentés un par un dans [Exemples STEAMI_CONFIG](./exemples/steami-config). Ils **écrivent dans la zone de configuration** avec `save()` : lire les mises en garde de [Modifier la configuration](#modifier-la-configuration) avant de les lancer.

### Ce que vérifient les outils de calibration

Les quatre outils ouvrent puis enregistrent la zone avec les mêmes précautions que les exemples Arduino du même nom, et des messages en anglais presque identiques (voir [Exemples STEAMI_CONFIG](../arduino/exemples/steami-config#le-driver-en-bref)). Avant d'écrire :

1. sans zone de configuration, ils s'arrêtent. `calibrate_accelerometer.py`, `calibrate_magnetometer.py` et `calibrate_microphone.py` affichent `No config zone: update the DAPLink firmware of the board.` ; `calibrate_temperature.py` s'arrête sans rien afficher (voir [plus bas](#un-arrêt-sans-message)) ;
2. ils relisent la zone avec `load_strict()`, jusqu'à trois fois à 200 ms d'écart tant qu'elle paraît vide. Une zone qui ne contient pas de JSON valide les arrête avec `The config zone does not hold valid JSON: nothing changed.` : ils ne la réécrivent pas tant qu'elle n'a pas été effacée avec [`erase_config.py`](#effacer-la-zone-de-configuration) ;
3. si la zone paraît toujours vide alors que la carte y a trouvé des réglages au démarrage, ils s'arrêtent sans rien écrire : `The config zone reads empty, but the board read it at startup: nothing changed, reset the board and try again.` ;
4. une zone vide dès le démarrage est acceptée : `The config zone is empty: a new one is written.`

Pour enregistrer, ils appellent `save()`. Après un échec, ils affichent `Save failed:` suivi du texte de l'erreur et d'un point, par exemple `Save failed: the settings do not fit in the config zone, nothing written.` (voir [Quand l'enregistrement échoue](#quand-lenregistrement-échoue)) :

- si la zone n'a pas été touchée, ils ajoutent `The config zone was not changed: nothing saved.` et s'arrêtent ;
- si elle a pu être effacée, ils attendent 200 ms, affichent `Saving again...` et rappellent `save()`, trois essais en tout. Après trois échecs, ils affichent `The config zone may now be empty: the settings it held (board name, revision, calibrations) are lost and must be saved again. Run this example again; if it reports that the zone does not hold valid JSON, erase the zone first with the erase_config example.`

Chaque outil refuse aussi une mesure ratée, sans rien enregistrer :

| Outil                        | Message                                                                                                                          | Cause                                                                              |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `calibrate_temperature.py`   | aucun : le programme s'arrête sans rien afficher (voir [Un arrêt sans message](#un-arrêt-sans-message))                          | la release n'est pas reconnue, ou le capteur de référence ne répond pas            |
| `calibrate_accelerometer.py` | `The board is not lying flat, screen up: nothing saved.`, suivi de `It lies screen down: turn it over.` pour une carte retournée | la moyenne s'écarte de plus de 0,15 g de (0, 0, −1 g) sur un axe                   |
| `calibrate_magnetometer.py`  | `Acquisition failed: a reading of the LIS2MDL failed during the 12 s, …`                                                         | une lecture du LIS2MDL a échoué pendant l'acquisition                              |
| `calibrate_magnetometer.py`  | `The board was not turned enough on axis X: nothing saved, turn it in every direction. Run the example again.`                   | la plage d'un axe, deux fois son échelle, reste sous 200 LSB (axe `X`, `Y` ou `Z`) |
| `calibrate_microphone.py`    | `No microphone: no answer`                                                                                                       | le microphone n'envoie aucun son (`no memory` si la mémoire manque)                |
| `calibrate_microphone.py`    | `No level measured: nothing saved.`                                                                                              | `read()` a renvoyé `nan` pendant les 5 secondes de mesure                          |

Ces contrôles n'écartent que les mesures nettement fausses : une carte penchée de quelques degrés, encore dans la tolérance, ou un son qui change pendant la mesure du microphone, donnent une calibration enregistrée mais fausse.

#### Un arrêt sans message

`calibrate_temperature.py` donne ses trois messages d'arrêt à `raise SystemExit(...)` au lieu de les afficher : `No config zone: update the DAPLink firmware of the board.`, `Unknown board release: call Steami.begin("V1c") (or "V1b", "V1a").` et `The reference sensor bme280 does not answer.` (ou `wsen_hids`). Or le firmware de la carte n'affiche jamais le texte d'un `SystemExit` : dans le fork MicroPython, [`MICROPY_PYEXEC_ENABLE_EXIT_CODE_HANDLING`](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/py/mpconfig.h) vaut 0, et [`pyexec.c`](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/shared/runtime/pyexec.c) arrête alors le programme sans rien écrire. Dans ces trois cas, l'outil s'arrête donc sans explication : vérifier la zone de configuration, la release reconnue (`Steami.print_info()`), puis le capteur de référence. Les trois autres outils affichent leur message avant de s'arrêter. Le défaut est signalé dans [micropython-steami-lib#550](https://github.com/steamicc/micropython-steami-lib/issues/550).

### Calibrer la température

L'outil [`calibrate_temperature.py`](./exemples/steami-config#calibrate_temperature) prend un capteur de la carte comme référence et donne aux autres un décalage pour qu'ils mesurent comme lui. Laisser d'abord la carte quelques minutes à température stable, loin d'une source de chaleur (main, lampe, ordinateur). La référence dépend de la release :

<ReleaseTabs>
<Release releases="v1a v1b">

La référence est le WSEN-HIDS (clé `hid`, gain 1 et décalage 0). L'outil calcule un décalage pour le WSEN-PADS (`pad`), le LIS2MDL (`mag`) et l'ISM330DL (`ism`). Il retire aussi l'ancienne clé `hts`, que d'anciennes versions de l'outil écrivaient pour le WSEN-HIDS.

</Release>
<Release releases="v1c">

La référence est le BME280 (clé `bme`, gain 1 et décalage 0), seul capteur de température d'environnement de la V1c. L'outil calcule un décalage pour le LIS2MDL (`mag`) et l'ISM330DL (`ism`).

</Release>
</ReleaseTabs>

L'outil reconnaît la release avec `Steami.begin()` : le même fichier tourne sur les trois releases. Il s'arrête sans rien écrire si la release est inconnue ou si la carte n'a pas de zone de configuration.

```python file=.external/micropython-steami-lib/lib/steami_config/examples/calibrate_temperature.py confirm="Réécrit toute la zone de configuration : calibrations de température (gain 1 et décalages) des capteurs"

```

Cet outil ne corrige pas la référence elle-même : il aligne les capteurs de la carte entre eux. Pour corriger la référence d'après un thermomètre, enregistrer son gain et son décalage avec `config.set_temperature_calibration("bme280", gain, offset)` (ou `"wsen_hids"` sur une V1a ou une V1b), puis `config.save()`.

`Temperature.set_offset()` de la couche `steami` corrige aussi la mesure, mais seulement pour cet objet et jusqu'au redémarrage : rien n'est écrit dans la zone de configuration.

### Calibrer l'accéléromètre

L'outil [`calibrate_accelerometer.py`](./exemples/steami-config#calibrate_accelerometer) mesure les décalages de l'ISM330DL pendant que la carte est posée à plat, écran vers le haut, immobile. Il enregistre les décalages `ox`, `oy` et `oz` (clé `ca`), puis relit la zone et affiche cinq mesures corrigées. La carte doit rester immobile pendant les deux secondes d'attente et les deux secondes de mesure.

### Calibrer la boussole

L'outil [`calibrate_magnetometer.py`](./exemples/steami-config#calibrate_magnetometer) guide la calibration du LIS2MDL sur l'écran de la carte (`steami.Screen`, sur les trois releases) : appuyer sur **MENU**, puis tourner la carte dans toutes les directions pendant les 12 secondes d'acquisition. Il enregistre les décalages et les échelles (clé `cm`), puis relit la zone et affiche cinq caps.

`Compass.calibrate()` et `Magnetometer.calibrate()` de la couche `steami` font la même mesure, et gardent le résultat en mémoire jusqu'au redémarrage. Avec `save=True`, ils l'écrivent aussi sous la clé `cm`, avec les mêmes vérifications que cet outil : rien n'est écrit quand la carte n'a pas été assez tournée sur un axe, et les autres réglages de la zone sont gardés. L'exemple [`compass_calibration.py`](./exemples/steami-board#compasscalibration) le fait après un appui sur A (voir [Enregistrer la calibration](./capteurs/boussole#enregistrer-la-calibration)).

### Calibrer le microphone

L'outil [`calibrate_microphone.py`](./exemples/steami-config#calibrate_microphone) corrige l'[estimation du niveau sonore](./capteurs/microphone#ce-que-vaut-lestimation) d'après un sonomètre de référence. Il demande un son stable, joué par un haut-parleur, pas une voix. Son en-tête accepte un son pur ou un bruit, mais un bruit limité à une bande autour de 1 kHz est plus sûr (voir plus bas). Avec un sonomètre tenu à côté de la carte :

1. lire le niveau du son sur le sonomètre et l'écrire dans le programme, à la ligne `REFERENCE_DB_SPL = 70.0` ;
2. lancer le programme sans changer le son.

L'outil retire d'abord le décalage enregistré par un essai précédent, puis fait la moyenne de `read()` pendant 5 secondes, une fenêtre de 200 ms à la fois. Il enregistre l'écart entre la référence et cette moyenne, en dB, sous la clé `mi` : `{"mi": {"o": <décalage>}}`. Il relit ensuite la zone, applique le décalage relu et mesure de nouveau pendant 5 secondes : la moyenne affichée doit être proche de la référence.

La carte ne pondère pas le son, alors qu'un sonomètre réglé en dB(A) atténue les sons graves. Autour de 1 kHz, la pondération A change peu le niveau : prendre un bruit limité à une bande autour de 1 kHz, et pas un son pur, dont les réflexions de la pièce faussent la comparaison. Les conseils pour étalonner et le résultat d'un étalonnage sur une V1c sont dans [Ce que vaut l'estimation](./capteurs/microphone#ce-que-vaut-lestimation).

```python file=.external/micropython-steami-lib/lib/steami_config/examples/calibrate_microphone.py confirm="Réécrit toute la zone de configuration : décalage du microphone (clé mi) calculé d'après REFERENCE_DB_SPL"

```

La carte applique d'elle-même le décalage enregistré au pilote partagé, au premier usage du microphone : il vaut pour tous les objets `Microphone` et pour `Steami.imp34dt05()`. `Microphone.set_offset()` s'y ajoute, en mémoire seulement. Pour écrire un décalage connu sans l'outil, `config.set_microphone_calibration(-2.5)`, puis `config.save()`. `get_microphone_calibration()` renvoie `{"offset": -2.5}`, ou `None` quand la zone n'a pas de décalage `mi` utilisable ; `clear_microphone_calibration()` le retire de la copie en mémoire ; `apply_microphone_calibration(pilote)` l'applique à un pilote `IMP34DT05` et renvoie `False` quand il n'y en a pas.

La bibliothèque Arduino lit la même clé. Une bibliothèque Arduino trop ancienne ne la connaît pas : son `save()` ne réécrit que les champs qu'elle connaît, et un croquis Arduino qui enregistre la zone avec elle, comme un de ses exemples de calibration, efface le décalage `mi`. La mettre à jour avant d'enregistrer la zone depuis un croquis (voir [Bibliothèques STeaMi](../arduino/installation)).

### Programmes à éviter sur une carte calibrée

Ces exemples écrivent dans la zone de configuration sans calibrer :

- [`daplink_flash/examples/config_zone.py`](./exemples/daplink-flash#config_zone) efface **toute** la zone de configuration et y laisse des données de test : le code de révision, le nom et les calibrations sont perdus. Il efface aussi le contenu du [fichier du disque USB](#le-fichier-du-disque-usb) (son test 5 appelle la commande `CLEAR_FLASH`, celle de `clear_flash()`) : copier d'abord le relevé sur l'ordinateur ;
- [`steami_config/examples/populate_demo_config.py`](./exemples/steami-config#populate_demo_config) remplace toute la configuration par des valeurs fictives, réservées aux essais ;
- [`steami_config/examples/boot_counter.py`](./exemples/steami-config#boot_counter) ajoute 1 au compteur de démarrages et réécrit toute la zone à chaque lancement. Enregistré comme `main.py`, il réécrit la zone à chaque démarrage : la flash du STM32F103 ne supporte qu'un nombre limité d'effacements.

Avant de les lancer, noter ce qu'affiche `show_config.py` : les valeurs se réécrivent ensuite avec les méthodes `set_…` de `SteamiConfig`, puis `save()`.

### Effacer la zone de configuration

:::danger Cet outil efface toute la zone de configuration

Après un appui sur le bouton **A**, l'outil [`erase_config.py`](./exemples/steami-config#erase_config) efface **toute** la zone, et l'effacement est **définitif** : le code de révision, le nom de la carte, **toutes les calibrations** (température, accéléromètre, magnétomètre, microphone) et le compteur de démarrages sont perdus, et rien ne permet de les retrouver ensuite. Avant de le lancer, lancer `show_config.py` et noter ce qu'il affiche, pour pouvoir réécrire ces valeurs.

:::

Il sert quand un outil de calibration refuse la zone avec `The config zone does not hold valid JSON: nothing changed.`, par exemple après un enregistrement interrompu : les outils ne réécrivent pas une telle zone, et une fois la zone effacée, le prochain outil de calibration en écrit une nouvelle.

Le programme décrit d'abord ce qu'il va faire, puis attend un appui pendant 10 secondes :

- **A** : il affiche `Erasing the config zone...`, efface la zone, puis `Config zone erased: it is empty now. Run a calibrate_* example to write a new one.` ;
- **B**, ou tout autre bouton : `Cancelled: nothing erased.`, et la zone n'est pas touchée ;
- aucun appui : `No press for 10 s: nothing erased.`, et la zone n'est pas touchée.

Seul un nouvel appui compte : un appui fait avant l'attente est oublié, et un bouton déjà enfoncé doit d'abord être relâché. Sans zone de configuration, le programme s'arrête avec `No config zone: update the DAPLink firmware of the board.` Si l'effacement échoue, il affiche `The erase failed (…): the zone may be partly erased.` puis `Run this example again.`

```python file=.external/micropython-steami-lib/lib/steami_config/examples/erase_config.py confirm="Après un appui sur A, efface toute la zone de configuration : code de révision, nom et calibrations perdus"

```

Une fois la zone vide, la carte ne trouve plus de code de révision ni de calibration au démarrage : les classes de `steami` mesurent sans calibration, et `Steami.begin()` reconnaît la release d'après ses capteurs, ce qui ne distingue pas une V1a d'une V1b. Pour réécrire le code de révision et le nom, voir [Modifier la configuration](#modifier-la-configuration).

## Ce qui survit à une mise à jour

Chaque mémoire a son propre microcontrôleur : une mise à jour n'efface que la mémoire du microcontrôleur qu'elle reprogramme.

| Données                                   | Installation de MicroPython | Mise à jour du DAPLink (**MAINTENANCE**) | Flash SWD du STM32F103 avec effacement complet | `clear_flash()` ou fichier supprimé du lecteur **STEAMI** |
| ----------------------------------------- | --------------------------- | ---------------------------------------- | ---------------------------------------------- | --------------------------------------------------------- |
| Fichiers de `/flash` (`main.py`, relevés) | **effacés**                 | gardés                                   | gardés                                         | gardés                                                    |
| Fichier du disque USB (W25Q64)            | gardé                       | gardé                                    | gardé                                          | **contenu effacé**, nom gardé                             |
| Zone de configuration (calibrations)      | gardée                      | gardée                                   | **effacée**                                    | gardée                                                    |
| [Pile radio Bluetooth](../pile-radio)     | gardée                      | gardée                                   | gardée                                         | gardée                                                    |

- **Installation de MicroPython** (par le bouton du wiki, voir [Installation de MicroPython](./essayer#installation-de-micropython), ou en déposant le fichier `.hex` sur le lecteur **STEAMI**, voir [Installation du firmware](./installation)). Elle efface toute la flash du STM32WB55 avant d'écrire le firmware, sauf la pile radio : `main.py` et les autres fichiers de `/flash` disparaissent, et MicroPython crée un système de fichiers neuf au démarrage suivant. Le DAPLink fait cet effacement complet pour tout fichier déposé sur le lecteur ([`flash_manager.c`](https://github.com/steamicc/DAPLink/blob/release_letssteam/source/daplink/drag-n-drop/flash_manager.c) : la STeaMi n'active pas l'effacement page par page). Il en va de même quand un programme Arduino remplace MicroPython, ou pour la [vérification de la pile radio](../pile-radio) depuis le wiki. Copier d'abord les fichiers sur l'ordinateur, par exemple avec `mpremote cp :main.py .` ou avec [Thonny](./outils/thonny#gérer-les-fichiers).
- **Mise à jour du DAPLink** depuis le lecteur **MAINTENANCE** (voir [DAPLink — Mise à jour du firmware](../daplink#mise-à-jour-du-firmware)). Elle remplace le firmware d'interface du STM32F103 sans effacer la zone de configuration, placée hors de cette partie de la flash (voir [Architecture flash F103](../daplink#architecture-flash-f103)). Elle ne touche ni la flash du STM32WB55 ni la W25Q64.
- **Flash du STM32F103 par son port SWD**, avec effacement complet de la puce : installation initiale avec DapLink-EasyFlash (voir [DAPLink — Installation initiale](../daplink#installation-initiale-daplink-easyflash)), ou `mass_erase` d'OpenOCD, `pyocd erase --chip`, STM32CubeProgrammer, ST-LINK Utility. Parmi les mises à jour, seul ce flash vide la zone de configuration : le code de révision, le nom et les calibrations sont perdus. La sauvegarder d'abord, puis la réécrire une fois le DAPLink réinstallé (voir [DAPLink — Sauvegarder et réécrire la config zone](../daplink#sauvegarder-et-réécrire-la-config-zone)). Ce flash ne touche ni la flash du STM32WB55 ni la W25Q64.
- **Fichier supprimé du lecteur STEAMI** (ou mis à la corbeille). Le DAPLink efface alors le contenu du fichier dans la W25Q64, comme `clear_flash()` (voir [Écrire dans le fichier](#écrire-dans-le-fichier)). Copier d'abord le fichier sur l'ordinateur.

## Voir aussi

- [DAPLink](../daplink) : protocole I2C du pont, API de `daplink_bridge`, `daplink_flash` et `steami_config`, format de la zone de configuration
- [Arduino — Fichier sur le disque USB](../arduino/stockage#fichier-sur-le-disque-usb) et [Arduino — Calibrations](../arduino/carte#calibrations) : les mêmes mémoires en Arduino
- [Hardware — STM32F103](/docs/hardware/main-components/stm32f103) et [Flash W25Q64](/docs/hardware/main-components/w25q64)
- [Révisions de la carte](/docs/hardware/revisions#identifier-sa-version) : codes de révision
- Code source : [daplink_bridge](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/daplink_bridge), [daplink_flash](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/daplink_flash), [steami_config](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami_config), [steami](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami)

Exemples à essayer sur la carte : [Exemples DAPLINK_BRIDGE](./exemples/daplink-bridge), [Exemples DAPLINK_FLASH](./exemples/daplink-flash) et [Exemples STEAMI_CONFIG](./exemples/steami-config).
