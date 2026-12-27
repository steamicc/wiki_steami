---
title: "Mettre à jour l'interface USB (DAPLink)"
sidebar_label: Mettre à jour le DAPLink
sidebar_position: 4
---

# Mettre à jour l'interface USB (DAPLink)

Le STM32F103 de la carte exécute le firmware [DAPLink](https://github.com/steamicc/DAPLink), l'interface USB entre l'ordinateur et le STM32WB55 : lecteur **STEAMI**, port série et accès depuis le navigateur. Cette page explique comment le mettre à jour, comment l'installer sur une carte neuve, et comment garder la zone de configuration de la carte pendant l'opération. Le fonctionnement du DAPLink, son protocole I2C et son API sont décrits dans [Interface USB (DAPLink)](../reference/daplink/index.md).

## Mise à jour du firmware

Le firmware DAPLink se met à jour depuis le lecteur **MAINTENANCE**, que présente le bootloader du STM32F103. Quand le DAPLink de la carte est plus ancien que celui retenu par le wiki, la page Téléverser du Codespace et les boutons du wiki qui se connectent à la carte affichent ces étapes (voir [Mettre à jour le DAPLink depuis la page](../arduino/outils/codespace/depannage.md#mettre-à-jour-le-daplink-depuis-la-page)). Cette mise à jour n'efface ni le programme de la carte ni la config zone (voir [Architecture flash F103](../reference/daplink/flash-f103.md)).

![Rebrancher le câble USB en maintenant le bouton Reset enfoncé : le lecteur MAINTENANCE apparaît. Copier le fichier .bin sur ce lecteur. Attendre que le lecteur STEAMI revienne. Si une batterie est branchée, la débrancher aussi avant de commencer.](/img/diagrams/pratique-daplink.svg)

1. Télécharger [stm32f103xb_steami32_if_crc.bin](https://github.com/steamicc/DAPLink/releases/latest/download/stm32f103xb_steami32_if_crc.bin) (dernière release du DAPLink).
2. Débrancher le câble USB de la carte, puis le rebrancher en maintenant le bouton **Reset** enfoncé : un lecteur **MAINTENANCE** apparaît à la place du lecteur de la carte (**STEAMI**). Relâcher alors le bouton. Si une batterie est branchée, la débrancher aussi : sinon la carte reste alimentée et le lecteur **MAINTENANCE** n'apparaît pas.
3. Copier le fichier téléchargé sur le lecteur **MAINTENANCE**, puis attendre que le lecteur de la carte revienne.

Si le lecteur **MAINTENANCE** n'apparaît pas, ou pour ne pas débrancher la batterie, créer un fichier vide nommé `START_BL.ACT` sur le lecteur de la carte (**STEAMI**) : la carte redémarre sur le lecteur **MAINTENANCE**. Sous Windows, vérifier que le fichier ne s'appelle pas `START_BL.ACT.txt` (voir [le dépannage du Codespace](../arduino/outils/codespace/depannage.md#le-bouton-redémarrer-la-carte-ne-fonctionne-pas)).

## Installation initiale (DapLink-EasyFlash)

Pour une carte neuve sans DAPLink, l'installation initiale se fait via une sonde SWD (ST-Link ou Black Magic Probe) avec l'outil [DapLink-EasyFlash](https://github.com/steamicc/DapLink-EasyFlash) :

1. Connecter la sonde SWD aux broches SWCLK/SWDIO du port debug
2. Connecter la carte via USB
3. Lancer DapLink-EasyFlash

L'outil effectue automatiquement :

- Déverrouillage du RDP du STM32F103
- Effacement de la flash
- Flash du bootloader
- Flash du firmware DAPLink

L'effacement vide aussi la config zone : nom de la carte, code de révision et calibrations. Pour reprendre par SWD une carte déjà configurée, la sauvegarder d'abord, puis la réécrire une fois le DAPLink réinstallé (voir [Sauvegarder et réécrire la config zone](#sauvegarder-et-réécrire-la-config-zone)).

### Fichiers firmware

| Composant            | Lien                                                                                                                    |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Bootloader STM32F103 | [stm32f103xb_bl.bin](https://github.com/steamicc/DAPLink/releases/latest/download/stm32f103xb_bl.bin)                   |
| Firmware STeaMi      | [stm32f103xb_steami32_if.bin](https://github.com/steamicc/DAPLink/releases/latest/download/stm32f103xb_steami32_if.bin) |

Voir le [README DapLink-EasyFlash](https://github.com/steamicc/DapLink-EasyFlash) pour les instructions détaillées et le câblage.

## Sauvegarder et réécrire la config zone

Un flash du STM32F103 par SWD avec effacement complet de la puce vide la config zone (voir [Architecture flash F103](../reference/daplink/flash-f103.md)). Sur une carte déjà configurée, la sauvegarder avant de poser la sonde, puis la réécrire une fois le DAPLink réinstallé. La mise à jour par le lecteur **MAINTENANCE** n'en a pas besoin : elle garde la zone.

Avant le flash, lire la zone avec ce programme MicroPython. Il ne modifie rien et affiche le texte JSON de la zone (voir [Format JSON de la config zone](../reference/daplink/api-micropython.md#format-json-de-la-config-zone)) : le copier dans un fichier de l'ordinateur.

```python run
from machine import I2C
from daplink_bridge import DaplinkBridge

bridge = DaplinkBridge(I2C("I2CINT"))
if bridge.has_config_zone():
    print(bridge.read_config().decode())
else:
    print("Pas de config zone, ou pont sans réponse : relancer le programme")
```

Une ligne vide signale une zone déjà vide : il n'y a rien à sauvegarder. Si `Pas de config zone` revient à chaque essai, le firmware DAPLink est trop ancien pour avoir une config zone, ou le pont I2C ne répond pas : la zone ne peut pas être lue par ce programme.

Après le flash, une fois le lecteur **STEAMI** revenu, réécrire la zone avec ce second programme, en remplaçant le texte de `SAUVEGARDE` par celui copié. Il efface la zone, y écrit la sauvegarde, puis la relit :

```python
from machine import I2C
from daplink_bridge import DaplinkBridge

SAUVEGARDE = '{"rev":131,"name":"STeaMi-07"}'  # texte copié avant le flash

bridge = DaplinkBridge(I2C("I2CINT"))
if bridge.has_config_zone():
    bridge.clear_config()
    bridge.write_config(SAUVEGARDE)
    print("Relu :", bridge.read_config().decode())
else:
    print("Pas de config zone : le firmware DAPLink est-il installé ?")
```

Ne pas interrompre ce programme (bouton **Reset**, câble USB) entre l'effacement et l'écriture. Le texte relu doit être identique à la sauvegarde.

En Arduino, l'exemple **STeaMi → STEAMI_CONFIG → [show_config](../arduino/reference/exemples/steami-config/lecture.md#show_config)** affiche le contenu de la zone, un champ par ligne : noter ce qu'il affiche avant le flash. Après le flash, réécrire le code de révision avec le programme de [Corriger le code de révision](/docs/software/arduino/explorer/avance/carte/messages#corriger-le-code-de-révision), et le nom en ajoutant `config->setBoardName("…");` avant `save()`. Refaire ensuite les calibrations (voir [Calibrations](../arduino/explorer/avance/carte/index.md#calibrations)) plutôt que de recopier les valeurs notées : show_config arrondit les calibrations de température et de l'accéléromètre à quatre décimales, et celles du magnétomètre à deux. show_config n'affiche pas non plus la calibration du microphone (`mi`). Le premier programme MicroPython, lui, sauvegarde la zone telle quelle, `mi` compris : le préférer quand MicroPython est installé. Le rôle de chaque valeur est décrit dans [La zone de configuration](../micropython/explorer/fichiers/configuration.md).

## Voir aussi

- [Interface USB (DAPLink)](../reference/daplink/index.md) : fonctions, protocole I2C, architecture flash et API MicroPython
- [Dépannage](./depannage.md) : symptômes courants et leurs solutions
- [Pile radio Bluetooth](./pile-radio/index.md) : installer la pile radio, qui passe aussi par le DAPLink
- [DapLink-EasyFlash](https://github.com/steamicc/DapLink-EasyFlash) : outil d'installation initiale
