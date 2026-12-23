---
title: Pile radio Bluetooth
sidebar_position: 5
description: Savoir si la carte STeaMi a sa pile radio Bluetooth, et choisir comment l'installer depuis le navigateur ou avec DapLink-EasyFlash.
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const methodes = [
{
titre: 'Plusieurs cartes à la suite',
texte: "L'écran Préparer les cartes installe la pile, puis MicroPython.",
image: '/img/software/vignette-preparer.webp',
alt: "L'état d'une carte prête : DAPLink, pile radio, MicroPython",
lien: '/docs/software/preparer/preparer-cartes',
},
{
titre: 'Avec le bouton du wiki',
texte: 'Une carte à la fois, depuis un exemple Bluetooth en Arduino.',
image: '/img/software/pile-radio-wiki-03-a-jour.webp',
alt: 'Le message : la pile radio est à jour',
lien: '/docs/software/preparer/pile-radio/bouton-du-wiki',
ancres: ['depuis-le-wiki', 'condition--le-daplink-du-wiki', 'limites'],
},
{
titre: 'Avec DapLink-EasyFlash',
texte: 'Un outil à télécharger, pour les cartes que le navigateur ne peut pas traiter.',
image: '/img/software/pile-radio-02-pret.webp',
alt: "L'onglet Wireless Stack de DapLink-EasyFlash",
lien: '/docs/software/preparer/pile-radio/easyflash',
},
];

<!-- cspell:ignore methodes -->

# Pile radio Bluetooth

Le STM32WB55 a deux cœurs. Le programme (Arduino, MicroPython…) tourne sur le premier. La radio Bluetooth est pilotée par le second, qui exécute une **pile radio** fournie par STMicroelectronics. Cette pile s'installe à part, une seule fois : téléverser un programme ou changer de firmware ne l'efface pas.

Sans pile radio, le Bluetooth ne démarre pas. En Arduino, `BLE.begin()` (bibliothèque STM32duinoBLE) renvoie `0`. Le reste de la carte fonctionne normalement.

## Vérifier la pile installée

En MicroPython, `stm.rfcore_fw_version()` donne la version du FUS, le programme de ST qui installe les piles, et celle de la pile radio :

```python run
import stm

print(stm.rfcore_fw_version(0))  # FUS, par exemple (1, 2, 0, 0, 0)
print(stm.rfcore_fw_version(1))  # pile radio, par exemple (1, 20, 0, 0, 2)
```

Une pile radio en `(0, 0, 0, 0, 0)` signifie qu'aucune pile n'est installée.

## Installer la pile

<AccueilCartes cartes={methodes} />

Les deux premières méthodes choisissent la bonne pile toutes seules, avec Chrome ou Edge.

## Quelle pile choisir

Installer la pile **BLE HCI Layer**. C'est celle que demande la bibliothèque [STM32duinoBLE](https://github.com/stm32duino/STM32duinoBLE), et elle fonctionne aussi avec le Bluetooth de MicroPython.

DapLink-EasyFlash v1.3 propose par défaut **BLE HCI Layer extended** : ne pas la choisir. Elle n'a pas été essayée sur la STeaMi. Les versions v1.4.0 et suivantes présélectionnent **BLE HCI Layer**.

L'outil WebUSB [webusb-wireless-stack](https://github.com/steamicc/steami-tools/tree/main/webusb-wireless-stack) du dépôt steami-tools installe aussi le FUS et une pile radio depuis Chrome ou Edge. Il propose d'autres piles (BLE Stack full ou light, Thread, Zigbee, piles combinées), qui n'ont pas été essayées avec les bibliothèques Arduino et MicroPython de la STeaMi : pour le Bluetooth, préférer BLE HCI Layer, avec le bouton du wiki ou avec DapLink-EasyFlash.
