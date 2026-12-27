---
title: 15. Bluetooth
sidebar_position: 9
---

# 15. Bluetooth

**Ce que le test vérifie** : le second cœur du STM32WB55 a le FUS et la pile radio attendus, installés aux étapes [3](../preparation/fus.md) et [4](../preparation/pile-radio.md). La réception (scan) et l'émission de la radio restent à tester (voir [Scan Bluetooth](#scan-bluetooth)). Aucun scénario de micropython-steami-lib ne teste le Bluetooth.

## Versions du FUS et de la pile

La lecture des versions est celle de [Vérifier la pile installée](/docs/software/preparer/pile-radio#vérifier-la-pile-installée) :

```bash
mpremote connect /dev/ttyACM0 exec "import stm; print(stm.rfcore_fw_version(0)); print(stm.rfcore_fw_version(1))"
```

[![La commande écrit deux lignes. La première, qui commence par (1, 2, 0, donne la version du FUS, 1.2.0. La seconde, qui commence par (1, 20, 0, donne celle de la pile radio, 1.20.0. Une seconde ligne à zéro veut dire qu'aucune pile n'est installée : refaire l'étape 4. Une première ligne qui commence par 2 signale un FUS trop récent : mettre la carte de côté. Ces lignes ne prouvent pas que la radio émet et reçoit.](/img/diagrams/qualification-bluetooth.svg)](pathname:///img/diagrams/qualification-bluetooth.svg)

| Ligne | Programme  | Attendu                                |
| ----- | ---------- | -------------------------------------- |
| 1     | FUS        | Commence par `(1, 2, 0` : FUS 1.2.0    |
| 2     | Pile radio | Commence par `(1, 20, 0` : pile 1.20.0 |

Une carte au FUS 2.x (journal de l'étape 3 : `FUS v2.… is newer than the bundled FUS v1.2.0.`, ou `FUS is ahead !` avant la v1.4.1) ne donne pas `(1, 2, 0` et ne satisfait pas ce critère : son traitement est **à définir** (voir [Mise à jour du FUS](../preparation/fus.md#résultat-attendu)).

`(1, 20, 0` prouve la version, pas la variante : une pile _extended_ ou _Full_ 1.20.0 donne le même début. La variante n'est garantie que par le choix **BLE HCI Layer** dans l'onglet **Wireless Stack** (voir [Pile radio](../preparation/pile-radio.md#résultat-attendu)).

Une pile en `(0, 0, 0, 0, 0)` signifie qu'aucune pile n'est installée : refaire l'[étape 4](../preparation/pile-radio.md).

## Scan Bluetooth

Sur une V1c munie de la pile BLE HCI Layer 1.20.0, un scan Bluetooth lancé en MicroPython a vu les appareils voisins (voir [Installer la pile](/docs/software/preparer/pile-radio/easyflash)). Ni le wiki ni micropython-steami-lib ne donnent le programme de ce scan, ni le résultat à exiger d'une carte. Le scan de qualification est **à définir**.
