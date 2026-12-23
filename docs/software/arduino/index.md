---
title: Arduino
sidebar_position: 3
description: Programmer la carte STeaMi en C++ avec l'Arduino IDE et la bibliothèque STeaMi.
---

import { AccueilCartes, AccueilEtapes, AccueilGalerie } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Apprendre',
texte: 'Premiers programmes et premiers montages, une notion à la fois.',
image: '/img/software/arduino/jumelles/ecran-premier-programme-v1c.webp',
alt: "L'écran rond affiche le résultat d'un premier programme",
lien: '/docs/software/arduino/apprendre',
},
{
titre: 'Explorer la carte',
texte: 'LED, boutons, son, écran, capteurs, broches, radio, fichiers : une page par composant.',
image: '/img/software/arduino/jumelles/ecran-humidite-v1c.webp',
alt: "L'écran rond affiche une mesure de l'air au-dessus d'une barre",
lien: '/docs/software/arduino/explorer',
},
{
titre: 'Réaliser un projet',
texte: 'Jeux, instruments de mesure, musique, animations et projets à plusieurs cartes.',
image: '/img/software/arduino/activites/dino-steam-partie-v1c.webp',
alt: "Une partie de Dino Steam sur l'écran rond : le personnage saute, un cactus arrive par la droite",
lien: '/docs/software/arduino/projets',
},
{
titre: 'Suivre un parcours',
texte: 'Réseaux de cartes, robot, consommation et calibration, sur plusieurs séances.',
image: '/img/software/arduino/activites/ble-steami-adv-v1c.webp',
alt: "L'écran rond d'une carte qui annonce son nom et sa distance en Bluetooth",
lien: '/docs/software/arduino/parcours',
},
];

export const etapes = [
{
titre: 'Installation',
texte: "Installer l'Arduino IDE avec la carte STeaMi, puis la bibliothèque STeaMi du gestionnaire de bibliothèques.",
lien: '/docs/software/arduino/demarrer/installation',
},
{
titre: 'Premier essai',
texte: "Envoyer un premier exemple sur la carte depuis une page du wiki, sans rien installer, et lire ce qu'il affiche.",
lien: '/docs/software/arduino/demarrer/premier-essai',
},
{
titre: 'Premiers programmes',
texte: 'LED, boutons, son, texte et mesure à l’écran : des programmes courts, dans l’ordre.',
lien: '/docs/software/arduino/apprendre/premiers-programmes',
},
];

export const photos = [
{
titre: "Une jauge d'humidité",
sousTitre: 'Écran',
image: '/img/software/arduino/jumelles/ecran-jauge-v1c.webp',
alt: "L'écran rond affiche une jauge d'humidité graduée de 0 à 100, à 25,2 %",
lien: '/docs/software/arduino/explorer/ecran/widgets/jauge',
},
{
titre: 'Une boussole',
sousTitre: 'Écran',
image: '/img/software/arduino/jumelles/ecran-boussole-v1c.webp',
alt: "L'écran rond affiche une rose des vents graduée N, E, S, W et son aiguille",
lien: '/docs/software/arduino/explorer/ecran/widgets/boussole',
},
{
titre: 'Des visages',
sousTitre: 'Écran',
image: '/img/software/arduino/jumelles/ecran-visages-v1c.webp',
alt: "L'écran rond affiche un visage souriant en gros pixels",
lien: '/docs/software/arduino/explorer/ecran/widgets/visages',
},
{
titre: 'Un graphe en direct',
sousTitre: 'Écran',
image: '/img/software/arduino/jumelles/ecran-graphe-v1c.webp',
alt: "L'écran rond affiche le titre Pression, la dernière valeur, 1016, et la courbe des mesures entre 950 et 1050",
lien: '/docs/software/arduino/explorer/ecran/widgets/graphe',
},
{
titre: 'Un menu aux boutons',
sousTitre: 'Écran, boutons',
image: '/img/software/arduino/jumelles/ecran-menu-v1c.webp',
alt: "L'écran rond affiche un menu à quatre choix, Température, Humidité, Pression et Boussole, avec Température sélectionné",
lien: '/docs/software/arduino/explorer/ecran/widgets/menu',
},
{
titre: 'Une montre',
sousTitre: 'Écran',
image: '/img/software/arduino/jumelles/ecran-montre-v1c.webp',
alt: "L'écran rond affiche une horloge à aiguilles avec ses graduations",
lien: '/docs/software/arduino/explorer/ecran/widgets/montre',
},
{
titre: 'Un sonomètre',
sousTitre: 'Capteurs',
image: '/img/software/arduino/jumelles/microphone-sonometre-v1c.webp',
alt: "L'écran rond affiche le titre Son et le niveau sonore, 56,2 dB SPL, sur une jauge graduée de 30 à 100",
lien: '/docs/software/arduino/explorer/son/microphone/niveau',
},
{
titre: 'Du texte mis en page',
sousTitre: 'Écran',
image: '/img/software/arduino/jumelles/ecran-texte-v1c.webp',
alt: "L'écran rond affiche Nord en haut, Lundi, Été et 23 °C au centre, Sud en bas",
lien: '/docs/software/arduino/explorer/ecran/dessiner/texte',
},
];

# Arduino

La carte STeaMi se programme en C++ avec l'Arduino IDE. Elle fait partie des cartes prises en charge par le paquet **STM32 MCU based boards** de STMicroelectronics ([STM32duino](https://github.com/stm32duino/Arduino_Core_STM32)), sous le nom **STeaMi Board**. Les pilotes de ses composants sont réunis dans la bibliothèque **STeaMi** du gestionnaire de bibliothèques.

## Choisir par où commencer

<AccueilCartes cartes={cartes} />

## Démarrer en trois étapes

<AccueilEtapes etapes={etapes} />

## Mesurer, afficher, réagir

<AccueilGalerie photos={photos} />

## Les outils et la référence

- [Éditeurs et outils](./outils/index.md) : l'Arduino IDE, PlatformIO ou un [Codespace](./outils/codespace/index.md), sans rien installer.
- [Référence](./reference/index.md) : classes, pilotes, conventions et exemples de la bibliothèque.
- [Reconnaître la carte](./explorer/avance/carte/index.md) : écrire un seul programme pour les V1a, V1b et V1c.

## Voir aussi

- La même page [en MicroPython](../micropython/index.md) et [en blocs](../blocs/index.md).
- [Premiers pas](../../premiers-pas.md) : choisir un parcours
- [Révisions de la carte](/docs/hardware/revisions) : différences entre V1a, V1b et V1c
- [Pilotes bas niveau](./reference/pilotes.md) : les pilotes des composants, leurs classes, leurs exemples et leurs conventions
- [arduino-steami-lib](https://github.com/steamicc/arduino-steami-lib) : dépôt des pilotes Arduino
- [Documentation Arduino](https://docs.arduino.cc/) : référence du langage et de l'IDE
- [Tutoriels STM32duino](https://stm32python.gitlab.io/fr/docs/Stm32duino/) : exercices et ressources
- [Parité MicroPython / Arduino](../parite.md) : écarts entre les pages MicroPython et Arduino, recalculés à chaque build
