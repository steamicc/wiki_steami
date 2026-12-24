---
title: Conception
sidebar_position: 1
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Alimentation',
texte: 'Batterie LiPo, chargeur, jauge, convertisseurs : de l\'USB ou de la batterie aux tensions de la carte.',
image: '/img/diagrams/alimentation-v1c.svg',
alt: "Schéma de la chaîne d'alimentation de la V1c : USB, chargeur, batterie, jauge et convertisseurs",
lien: '/docs/design/power',
},
{
titre: 'Interface utilisateur',
texte: 'Écran rond, LED, boutons et buzzer : l\'affichage, les signaux lumineux, les commandes et le son.',
image: '/img/software/micropython/jumelles/ecran-menu-v1c.webp',
alt: "L'écran rond de la carte affiche un menu",
lien: '/docs/design/user-interface',
},
{
titre: 'Communication',
texte: 'Bluetooth Low Energy, OpenThread, ZigBee et mémoire flash pour les données.',
image: '/img/diagrams/flash-stm32f103.svg',
alt: 'Schéma de la mémoire flash externe reliée au STM32F103',
lien: '/docs/design/communication',
},
{
titre: 'MCU et stockage',
texte: 'Le STM32WB55 qui exécute les programmes, ses bus et le choix d\'un bus I2C unique pour les capteurs.',
image: '/img/diagrams/liaisons-mcu-v1c.svg',
alt: 'Schéma des liaisons entre les deux microcontrôleurs de la V1c',
lien: '/docs/design/mcu-storage',
},
{
titre: 'Capteurs',
texte: 'Capteurs internes sur le bus I2C, connecteur de bord, pads crocodile, Qwiic/STEMMA QT et Jacdac.',
image: '/img/diagrams/bus-i2c-v1c.svg',
alt: 'Schéma du bus I2C interne de la V1c et de ses capteurs',
lien: '/docs/design/sensors',
},
{
titre: 'Service et USB',
texte: 'Le STM32F103 : DAPLink, USB, WebUSB, console série et programmation par le port de service.',
image: '/img/diagrams/daplink-usb.svg',
alt: "Schéma de la liaison USB et du firmware DAPLink du STM32F103",
lien: '/docs/design/service-usb',
},
{
titre: 'Contraintes',
texte: "Plage de température, durée de vie, protection ESD, dimensions et poids de la carte.",
image: '/img/accueil/carte-v1c-yeux.webp',
alt: 'Photo de la face avant de la carte STeaMi V1c, écran rond allumé sur deux yeux jaunes en arc de cercle',
lien: '/docs/design/constraints',
},
];

# Conception et exigences

Cette section documente les choix de conception de la carte STeaMi et les exigences techniques qui les motivent. Chaque page combine les exigences formelles avec les justifications des composants et architectures retenus.

## Explorer par domaine

<AccueilCartes cartes={cartes} />

## Organisation

Les exigences sont regroupées par domaine fonctionnel. Chaque domaine présente :

- Les **exigences** (identifiées FCT-xx, ENV-xx, PHY-xx) sous forme de tableau
- Les **choix de conception** qui répondent à ces exigences
- La **traçabilité** entre exigences et implémentation
- Des **liens croisés** vers les pages [Matériel](../hardware/index.md), [Brochage détaillé](../hardware/pin-mapping/index.md) et [Composants](../hardware/components/index.md)

## Domaines

| Domaine                                      | Exigences                        | Blocs fonctionnels                                                    |
| -------------------------------------------- | -------------------------------- | --------------------------------------------------------------------- |
| [Alimentation](./power.md)                   | FCT-01 à FCT-09                  | Batterie, chargeur, jauge, convertisseurs                             |
| [Interface utilisateur](./user-interface.md) | FCT-10 à FCT-27                  | Écran, LEDs, boutons, buzzer                                          |
| [Communication](./communication.md)          | FCT-28 à FCT-34                  | Bluetooth, radio, flash                                               |
| [MCU et stockage](./mcu-storage.md)          | FCT-35 à FCT-39                  | STM32WB55, mémoire                                                    |
| [Capteurs](./sensors.md)                     | FCT-40 à FCT-54                  | Capteurs internes (7 sur V1a et V1b, 5 sur V1c), connecteurs externes |
| [Service et USB](./service-usb.md)           | FCT-55 à FCT-64                  | SWD, DAPLink, USB                                                     |
| [Contraintes](./constraints.md)              | ENV-01 à ENV-05, PHY-01 à PHY-03 | Environnement, mécanique                                              |

## Voir aussi

- [Matériel](../hardware/index.md) : description du matériel
- [Schémas](../hardware/schematic.md) : fichiers Altium et PDF
- [Jacdac en détail](./jacdac/index.md) : la norme, la ligne, l'alimentation et les mesures, pour développer un pilote ou chercher une panne
