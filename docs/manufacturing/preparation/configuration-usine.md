---
title: 6. Configuration d'usine
sidebar_position: 6
---

import TOCInline from '@theme/TOCInline';

# 6. Configuration d'usine

La configuration d'usine est rangée dans la **config zone** du STM32F103 : une page de 1 Ko de sa flash interne, à 0x0800BC00, entre le bootloader et le firmware DAPLink. Elle survit aux mises à jour du DAPLink par le lecteur **MAINTENANCE** et à celles de MicroPython. Un flash du STM32F103 par SWD avec effacement complet de la puce la vide, comme à l'[étape 1](./bootloader-daplink.md) : pour reprendre ainsi une carte déjà configurée, sauvegarder la zone avant, puis la réécrire (voir [DAPLink : Sauvegarder et réécrire la config zone](/docs/software/preparer/mettre-a-jour-daplink#sauvegarder-et-réécrire-la-config-zone)), ou relancer le script de cette page. Le STM32WB55 la lit et l'écrit par le pont I2C du DAPLink (adresse 0x3B), avec les modules `daplink_bridge` et `steami_config` (voir [DAPLink : SteamiConfig](/docs/software/reference/daplink/api-micropython#steamiconfig)).

En fabrication, deux valeurs y sont écrites : la révision de la carte (`board_revision`, clé `rev`) et son nom (`board_name`, clé `name`).

[![La config zone occupe 1 Ko de la flash du STM32F103, à 0x0800BC00, entre le bootloader et le firmware DAPLink. Elle contient la révision, 131 pour une V1c de série, et le nom, par exemple STeaMi-01. Elle est gardée après une mise à jour du DAPLink ou de MicroPython. Un effacement complet par SWD la vide et les tests de qualification la modifient : il faut alors la réécrire.](/img/diagrams/fabrication-configuration-usine.svg)](pathname:///img/diagrams/fabrication-configuration-usine.svg)

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Valeurs à écrire

| Valeur           | V1c de série  | Source                                                                                                                                              |
| ---------------- | ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `board_revision` | `131`         | Code de trois chiffres : génération 1, release c, indice de série C1 (voir [Identifier sa version](/docs/hardware/revisions#identifier-sa-version)) |
| `board_name`     | **à définir** | Les sources ne donnent que des exemples (`STeaMi-01`, `STeaMi-14`) ; la règle de nommage des cartes de la série reste à fixer                       |

Les codes des autres releases (110, 111, 120, 121, 130) sont dans le même tableau de [Révisions](/docs/hardware/revisions#identifier-sa-version).

## Script

Le script part d'une configuration vide : `save()` efface la config zone avant de l'écrire, et seules les deux valeurs d'usine y sont rangées. Avant d'écrire, il vérifie avec `has_config_zone()` que le firmware DAPLink a une config zone, car un firmware trop ancien se bloque sur les commandes de configuration. Cette vérification renvoie aussi `False` quand le pont I2C est occupé ou ne répond pas ([`daplink_bridge/device.py`](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/daplink_bridge/daplink_bridge/device.py)). Le script n'écrit alors rien et s'arrête sur une erreur : relancer le script, puis refaire l'[étape 2](./firmware-daplink.md) si le message revient. Après l'écriture, il relit la zone et s'arrête aussi sur une erreur si la relecture diffère.

```python title="config_usine.py"
from machine import I2C
from daplink_bridge import DaplinkBridge
from steami_config import SteamiConfig

REVISION = 131  # V1c de série (indice C1)
NOM = globals().get("NOM")  # donné par exec "NOM = '...'" avant run
if not NOM:
    raise RuntimeError("nom de la carte absent : lancer avec exec \"NOM = '...'\" avant run")

bridge = DaplinkBridge(I2C("I2CINT"))
if not bridge.has_config_zone():
    raise RuntimeError("DAPLink sans config zone (ou pont sans réponse) : relancer, puis refaire l'étape 2 si le message revient")

config = SteamiConfig(bridge)
config.board_revision = REVISION
config.board_name = NOM
config.save()

relue = SteamiConfig(bridge)
relue.load()
print("rev =", relue.board_revision, "name =", relue.board_name)
if relue.board_revision != REVISION or relue.board_name != NOM:
    raise RuntimeError("relecture différente de l'écriture : relancer le script")
```

Les échecs lèvent `RuntimeError` plutôt que `SystemExit` : sur le port stm32, MicroPython n'affiche pas le texte d'un `SystemExit` (`MICROPY_PYEXEC_ENABLE_EXIT_CODE_HANDLING` vaut 0, voir [`shared/runtime/pyexec.c`](https://github.com/micropython/micropython/blob/master/shared/runtime/pyexec.c)), et `mpremote` renvoie alors 0. Une `RuntimeError` affiche son message, et `mpremote` renvoie 1 : un enchaînement de commandes s'arrête sur la carte en défaut.

Lancer le script depuis l'ordinateur, sans le copier sur la carte : `daplink_bridge` et `steami_config` sont compilés dans le firmware.

```bash
mpremote connect /dev/ttyACM0 exec "NOM = 'STeaMi-01'" run config_usine.py
```

Le nom de chaque carte se donne dans la commande, par `exec` avant `run`, sans modifier le fichier ; la règle de nommage reste **à définir**. Sans `exec`, le script s'arrête sur une erreur.

`SteamiConfig` sans `load()` part d'un dictionnaire vide ([`device.py`](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/steami_config/steami_config/device.py)) : une calibration ou un compteur de démarrages déjà présents dans la zone seraient effacés. C'est voulu ici, la zone ne contenant à ce stade que des valeurs de test. Pour garder des valeurs déjà écrites, appeler `config.load()` avant de modifier la révision et le nom.

## Résultat attendu

Le script écrit `rev = 131 name = STeaMi-01` (avec le nom choisi). La commande se termine avec le code 0 ; tout autre code signale un échec. La config zone ne contient alors que ces deux clés, `rev` et `name`, en JSON compact. La même lecture se fait avec le programme de [Identifier sa version](/docs/hardware/revisions#identifier-sa-version), lancé avec [mpremote](/docs/software/micropython/outils/mpremote) ou [Thonny](/docs/software/micropython/outils/thonny).

## Après la qualification

Plusieurs scénarios de qualification écrivent et effacent la config zone pour la tester : `daplink_bridge`, `daplink_flash` et `steami_config`. Le dernier test de `daplink_flash`, par exemple, y laisse `{"cal": true}`. Après la qualification, relancer le script de cette page, puis vérifier la ligne qu'il écrit. C'est la dernière écriture faite sur la carte avant sa livraison.

Débrancher la carte, la rebrancher, puis relire la configuration avec le programme d'[Identifier sa version](/docs/hardware/revisions#identifier-sa-version). Cette relecture après un démarrage à froid n'a pas encore été faite sur une carte de série.
