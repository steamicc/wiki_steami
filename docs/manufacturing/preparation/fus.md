---
title: 3. Mise à jour du FUS
sidebar_position: 3
---

# 3. Mise à jour du FUS

Le FUS (_Firmware Upgrade Services_) est le programme de STMicroelectronics qui tourne sur le second cœur du STM32WB55 et installe les piles radio ([documentation ST](https://wiki.st.com/stm32mcu/wiki/Connectivity:STM32WB_FUS)). La version du FUS livrée avec les puces neuves n'est pas connue à l'avance : cette étape amène un FUS 0.5 ou 1.0/1.1 à la version **1.2.0**, celle avec laquelle la pile radio de l'[étape 4](./pile-radio.md) a été vérifiée sur une V1c. Un FUS 2.x reste en 2.x : l'outil n'a aucun FUS 2.x ni aucun retour en arrière, et la v1.4.1 refuse d'installer la pile radio sur un FUS 2.x.

Le bouton **Vérifier la pile radio** du wiki ne met jamais le FUS à jour (voir [Limites](/docs/software/preparer/pile-radio/bouton-du-wiki#limites)). En fabrication, la mise à jour passe donc par DapLink-EasyFlash, qui la fait d'office avant d'installer la pile.

:::warning

Une mise à jour du FUS ne peut pas être annulée. Pendant qu'elle a lieu, ne pas débrancher la carte, ne pas appuyer sur **Reset** ni lancer l'[étape 5](./micropython.md).

:::

## L'opérateur

DapLink-EasyFlash ne parle pas directement au FUS. Il écrit d'abord sur le premier cœur un programme relais, l'**opérateur** (`wireless_stack/wb55_operator.hex`), par OpenOCD et l'interface CMSIS-DAP du DAPLink de la carte ([`configs/wb5x.cfg`](https://github.com/steamicc/DapLink-EasyFlash/blob/v1.4.1/configs/wb5x.cfg)). L'opérateur reçoit ensuite des commandes texte par le port série du DAPLink, à 115 200 bauds, et répond en JSON. Ce n'est pas un programme officiel de ST ; ses sources sont dans le dossier [`fus-operator/`](https://github.com/steamicc/DapLink-EasyFlash/tree/v1.4.1/fus-operator) de DapLink-EasyFlash (voir [Sources de l'opérateur](#sources-de-lopérateur)) :

[![DapLink-EasyFlash, sur l'ordinateur, écrit d'abord un programme relais, l'opérateur, sur le premier cœur du STM32WB55. Il lui envoie ensuite des commandes comme VERSION ou UPGRADE par le port série, à 115 200 bauds. L'opérateur les relaie au FUS, le programme du second cœur qui installe les piles. MicroPython remplacera l'opérateur à l'étape 5.](/img/diagrams/fabrication-fus-operateur.svg)](pathname:///img/diagrams/fabrication-fus-operateur.svg)

| Commande  | Effet                                                                          |
| --------- | ------------------------------------------------------------------------------ |
| `VERSION` | Donne la version du FUS et celle de la pile radio                              |
| `STATUS`  | Donne l'état du FUS (`SHCI_C2_FUS_GetState`)                                   |
| `DELETE`  | Efface la pile radio installée                                                 |
| `UPGRADE` | Demande au FUS d'installer l'image écrite en flash (nouveau FUS ou pile radio) |
| `START`   | Démarre la pile radio                                                          |
| `RESET`   | Redémarre le STM32WB55                                                         |
| `HELP`    | Liste les commandes                                                            |

### Sources de l'opérateur

Depuis la v1.4.1 de DapLink-EasyFlash, les sources de l'opérateur sont dans le dépôt de l'outil, dossier [`fus-operator/`](https://github.com/steamicc/DapLink-EasyFlash/tree/v1.4.1/fus-operator) ([steamicc/DapLink-EasyFlash#38](https://github.com/steamicc/DapLink-EasyFlash/pull/38)). Le lien vise le tag v1.4.1, la version décrite sur cette page. Le [README du dossier](https://github.com/steamicc/DapLink-EasyFlash/blob/v1.4.1/fus-operator/README.md) donne :

- **la provenance** : les fichiers sont des copies à l'identique de ceux du même chemin dans codal-steami-samples, au commit `47c3b98` (2024-10-30) ; les deux fichiers de l'opérateur, `FUS_WS_Operator.cpp` et `FUS_WS_Operator.h`, sont dans `samples/Peripherals/FUS_WS_Operator/` ;
- **les deux fichiers hex** livrés dans `wireless_stack/` : `wb55_operator.hex`, écrit seul (ligne `Flash operator`), et `wb55_operator_no_end.hex`, le même sans sa dernière ligne (fin de fichier Intel HEX `:00000001FF`), que l'outil place devant le fichier du FUS ou de la pile radio dans `merge.hex` pour qu'OpenOCD écrive les deux d'un coup ([`tab_wireless_stack.rs`](https://github.com/steamicc/DapLink-EasyFlash/blob/v1.4.1/src/ui/tab_wireless_stack.rs)). Ces fichiers sont dans le dépôt depuis le commit `535758d` (2025-04-23) ; l'outil ne télécharge rien ;
- **le lien entre ces sources et le binaire** : `wb55_operator.hex` a été compilé à partir d'une version un peu différente des sources, qui n'a pas été publiée. Il contient en plus le message `Unknown command '%s'`, absent de `FUS_WS_Operator.cpp`. Une compilation du dossier donne les mêmes commandes et les mêmes réponses, sans message pour une commande inconnue, et un fichier hex différent ;
- **la reconstruction** : avec l'outil de compilation CODAL ([letssteam/codal](https://github.com/letssteam/codal)) et l'image Docker `letssteam/makecode-toolchain:latest`, puis `head -n -1` pour produire `wb55_operator_no_end.hex`. Le README précise que ces étapes n'ont pas été refaites depuis la copie.

Le dépôt [codal-steami-samples](https://github.com/steamicc/codal-steami-samples) est archivé sur GitHub depuis le 2026-11-28 : il reste consultable en lecture seule, avec les fichiers d'origine dans [`samples/Peripherals/FUS_WS_Operator`](https://github.com/steamicc/codal-steami-samples/tree/main/samples/Peripherals/FUS_WS_Operator), mais ne reçoit plus de modifications. Son README renvoie vers `fus-operator/`.

## Déroulement

Cette étape et la suivante se font dans le même passage de l'onglet **Wireless Stack**, décrit dans [Pile radio](./pile-radio.md#avec-daplink-easyflash). Après l'écriture de l'opérateur (ligne `Flash operator` du journal), l'outil lit la version du FUS (ligne `FUS update`) et décide ([`tab_wireless_stack.rs`](https://github.com/steamicc/DapLink-EasyFlash/blob/v1.4.1/src/ui/tab_wireless_stack.rs)) :

[![L'outil lit la version du FUS. FUS 0.5, 1.0 ou 1.1 : il installe le FUS 1.2.0 puis relit la version. FUS 1.2 : déjà à jour, rien à installer. Dans ces deux cas, il passe à l'étape 4, la pile radio. FUS 2.x ou inconnu : il s'arrête sans modifier la pile radio, et la carte est mise de côté. La mise à jour du FUS ne s'annule pas : ne pas débrancher la carte, ne pas appuyer sur Reset.](/img/diagrams/fabrication-fus-decision.svg)](pathname:///img/diagrams/fabrication-fus-decision.svg)

| FUS lu     | Ce que fait la v1.4.1                                                                                                          |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------ |
| 0.5        | Écrit `FUS v… must be upgraded (bundled FUS: v1.2.0).`, installe `stm32wb5xxG_FUS_fw_for_fus_0_5_3.hex`, puis relit la version |
| 1.0 ou 1.1 | Écrit `FUS v… must be upgraded (bundled FUS: v1.2.0).`, installe `stm32wb5xxG_FUS_fw.hex` (FUS 1.2.0), puis relit la version   |
| 1.2        | Écrit `FUS v1.2.0 is up to date` et passe à la pile radio                                                                      |
| 2.x        | Écrit le message ci-dessous et s'arrête, avant `Delete current wireless stack` : la pile radio de la carte n'est pas touchée   |
| Autre      | Écrit `Unknown FUS version v… (0x…). Abort.` et s'arrête                                                                       |

Le message d'un FUS 2.x, d'après le code de l'outil ([`stackfile_config.rs`](https://github.com/steamicc/DapLink-EasyFlash/blob/v1.4.1/src/stackfile_config.rs)), n'a pas encore été vu sur une carte :

```text
FUS v{version} is newer than the bundled FUS v1.2.0. EasyFlash has not been tested with FUS v2 and stops here: the wireless stack on the board has not been touched. Update the wireless stack with STM32CubeProgrammer over USB (ST: with FUS v2.0.0, coprocessor binaries can only be installed through the USB interface).
```

Chaque installation du FUS apparaît comme `Flash FUS (attempt 1/3)` dans le journal, suivie de `Send UPGRADE command`. D'après le code de l'outil ([`fus_upgrade.rs`](https://github.com/steamicc/DapLink-EasyFlash/blob/v1.4.1/src/fus_upgrade.rs)), la v1.4.1 suit ensuite l'installation par la commande `VERSION`, sans `STATUS`, pendant une minute au plus, jusqu'à lire un FUS 1.2 ou plus récent, ou une pile radio en marche deux fois de suite. Sinon, elle s'arrête avec un message qui demande de ne pas débrancher la carte, d'attendre une minute, puis de recommencer. Ensuite, l'étape `FUS update` relit la version, au besoin pendant 30 s, le temps que le FUS mette à jour sa table (ligne `FUS reports v… right after its upgrade: reading VERSION again for up to 30 s…`). L'outil abandonne au bout de trois installations du FUS (`FUS upgrade did not converge after 3 attempts. Aborting.`) : la pile radio n'est alors pas installée. Ce qu'il faut faire d'une carte arrêtée à cette étape est **à définir**.

## Résultat attendu

Le journal contient `FUS v1.2.0 is up to date` (`FUS is up to date` avant la v1.4.1) avant `Delete current wireless stack`. Une fois MicroPython installé (étape 5), la version se relit sur la carte :

```bash
mpremote connect /dev/ttyACM0 exec "import stm; print(stm.rfcore_fw_version(0))"
```

Le résultat commence par `(1, 2, 0` (voir [Vérifier la pile installée](/docs/software/preparer/pile-radio#vérifier-la-pile-installée)). Le test [Bluetooth](../qualification/bluetooth.md) refait cette lecture.

Une carte dont le journal montre `FUS v2.… is newer than the bundled FUS v1.2.0.` (`FUS is ahead !` avant la v1.4.1) ne satisfait pas ce critère : la mettre de côté ; son traitement est **à définir**.
