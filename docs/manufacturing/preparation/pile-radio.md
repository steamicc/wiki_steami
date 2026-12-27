---
title: 4. Pile radio
sidebar_position: 4
---

import easyflash from '@site/easyflash.json';

export const easyflashTag = `https://github.com/steamicc/DapLink-EasyFlash/releases/tag/${easyflash.release}`;

# 4. Pile radio

La pile radio est le firmware Bluetooth du second cœur du STM32WB55. La STeaMi utilise la pile **BLE HCI Layer**, en version **1.20.0** : c'est celle que demande la bibliothèque Arduino STM32duinoBLE, et elle fonctionne aussi avec le Bluetooth de MicroPython. Le choix de la pile et l'installation pas à pas, avec les captures de l'outil, sont décrits dans [Pile radio Bluetooth](/docs/software/preparer/pile-radio) ; cette page ne donne que ce que la fabrication demande en plus.

## Avec DapLink-EasyFlash

La pile s'installe avec l'onglet **Wireless Stack** de [DapLink-EasyFlash](https://github.com/steamicc/DapLink-EasyFlash/releases), dans sa dernière version, <a href={easyflashTag}>{easyflash.release}</a> (version recommandée), en suivant [Installer la pile](/docs/software/preparer/pile-radio/easyflash). Seul le câble USB est nécessaire : l'outil passe par le DAPLink installé aux étapes 1 et 2.

- **Wireless Stack** : **BLE HCI Layer**. Ne pas la confondre avec **BLE HCI Layer extended**, qui marche aussi mais qui est plus grosse.
- **Serial port** : le port série de la carte (`/dev/ttyACM0` sous Linux, `COM…` sous Windows). Ce choix ne détermine que le port des commandes de l'opérateur, pas la carte que l'outil programme : une seule carte branchée.

Le journal et les durées ci-dessous ont été relevés avec la v1.4.1. Le même passage fait l'[étape 3](./fus.md), puis enchaîne ([`tab_wireless_stack.rs`](https://github.com/steamicc/DapLink-EasyFlash/blob/v1.4.1/src/ui/tab_wireless_stack.rs)) :

[![Quatre moments dans le journal de DapLink-EasyFlash. 1, effacer la pile en place : Delete current wireless stack. 2, installer la pile 1.20.0 : Send UPGRADE command. 3, relire : wireless stack v1.20.0 running. 4, terminé : v1.20.0 is now flashed. Il faut 36 à 43 secondes entre le clic sur Start et la dernière ligne, sur une V1c. Choisir BLE HCI Layer, pas BLE HCI Layer extended, qui est plus grosse.](/img/diagrams/fabrication-pile-radio.svg)](pathname:///img/diagrams/fabrication-pile-radio.svg)

| Ligne du journal                                   | Ce que fait l'outil                                                                                                                                                           |
| -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Delete current wireless stack`                    | Commande `DELETE` de l'opérateur : efface la pile en place, s'il y en a une                                                                                                   |
| `Send UPGRADE command`                             | Après l'écriture de l'opérateur suivi de la pile (`stm32wb5xxG_BLE_HCILayer_fw.hex`), demande au FUS de l'installer                                                           |
| `[upgrade] 5s  \|  acknowledged: yes, …`           | Le FUS a accepté la commande `UPGRADE` (ligne `[upgrade] Upgrade 0s` juste avant) : l'outil relit la version par `VERSION`, qui n'arrête pas la pile ([`fus_upgrade.rs`][fu]) |
| `[version] 5s  \|  wireless stack v1.20.0 running` | La pile radio tourne sur le second cœur, en version 1.20.0                                                                                                                    |
| `Wireless stack v1.20.0 is now flashed !`          | Fin de l'installation : la pile attendue tourne                                                                                                                               |

[fu]: https://github.com/steamicc/DapLink-EasyFlash/blob/v1.4.1/src/fus_upgrade.rs

Avec la v1.4.1, `Wireless stack v1.20.0 is now flashed !` marque la fin de l'installation : l'outil ne l'affiche qu'une fois la pile 1.20.0 relue en marche. Sur une V1c, `VERSION` a été envoyée de 5,19 à 5,25 s après `UPGRADE`, et il s'est écoulé de 36 à 43 s entre le clic sur **Start** et cette ligne (trois installations) : l'[étape 5](./micropython.md) peut suivre aussitôt. Si la pile ne tourne pas à la fin de la relecture alors que le FUS l'indique installée, l'outil envoie de lui-même `START` ; aucune commande n'est à envoyer à la main (voir [Installer la pile](/docs/software/preparer/pile-radio/easyflash)).

Un ou deux avertissements (`Delete attempt #1 failed. … Operation timed out`, parfois suivi du même avec `#2`) sont apparus sous `Delete current wireless stack` à chaque installation (deux sur deux installations, un seul sur la troisième) : ils n'ont pas empêché l'installation.

L'outil laisse l'opérateur sur le premier cœur : l'[étape 5](./micropython.md) le remplace par MicroPython.

## Pourquoi pas le bouton du wiki

Le bouton **Vérifier la pile radio** installe la même pile depuis Chrome ou Edge, mais il ne met jamais le FUS à jour et n'installe la pile qu'avec un FUS 1.2 ou un 1.x plus récent (voir [Limites](/docs/software/preparer/pile-radio/bouton-du-wiki#limites)). Sur une carte neuve, dont le FUS n'est pas connu, DapLink-EasyFlash fait les deux étapes d'un coup, sauf pour un FUS qu'il refuse (voir l'[étape 3](./fus.md)).

## Résultat attendu

Le journal se termine par `Wireless stack v1.20.0 is now flashed !`, juste après la ligne `[version]` qui donne `wireless stack v1.20.0 running` : l'outil a déjà relu la pile en marche. La preuve retenue pour la fabrication reste la relecture `(1, 20, 0` après l'étape 5. Une fois MicroPython installé, la version de la pile se relit sur la carte :

```bash
mpremote connect /dev/ttyACM0 exec "import stm; print(stm.rfcore_fw_version(1))"
```

Le résultat commence par `(1, 20, 0` ; `(0, 0, 0, 0, 0)` signifie qu'aucune pile n'est installée (voir [Vérifier la pile installée](/docs/software/preparer/pile-radio#vérifier-la-pile-installée)). Le test [Bluetooth](../qualification/bluetooth.md) refait cette lecture.

`(1, 20, 0` prouve la version, pas la variante : une pile _extended_ ou _Full_ 1.20.0 donne le même début (`stm.rfcore_fw_version()` ne lit que le mot de version, [`rfcore.c`](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/ports/stm32/rfcore.c)). La variante n'est garantie que par le choix **BLE HCI Layer** dans l'onglet **Wireless Stack**.
