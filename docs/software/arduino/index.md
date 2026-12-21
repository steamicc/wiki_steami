---
title: Arduino
sidebar_position: 3
description: Programmer la carte STeaMi en C++ avec l'Arduino IDE et la bibliothèque STeaMi.
---

import { AccueilCartes, AccueilEtapes, AccueilGalerie } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Lire les capteurs',
texte: 'Mouvement, boussole, distance, température, humidité, pression, lumière, son, batterie : la classe par fonction, puis le pilote du composant.',
image: '/img/software/arduino/jumelles/ecran-humidite-v1c.webp',
alt: "L'écran rond affiche le titre Humidité, la mesure, 23,7 %, une barre et le nom du capteur, BME280",
lien: '/docs/software/arduino/capteurs/',
},
{
titre: "Afficher sur l'écran rond",
texte: 'Dessiner avec SteamiDisplay, afficher mesures et widgets avec SteamiScreen.',
image: '/img/software/arduino/jumelles/ecran-formes-v1c.webp',
alt: "L'écran rond affiche deux axes verts qui se croisent, un carré bleu autour d'un disque jaune plein et un petit carré blanc plein",
lien: '/docs/software/arduino/ecran',
},
{
titre: 'Boutons, LED et son',
texte: "Boutons et D-PAD, LED RGB, buzzer, pads de l'extenseur et broches du connecteur.",
image: '/img/software/arduino/jumelles/io-compteur-de-tapes-v1c.webp',
alt: "L'écran rond compte les appuis sur les boutons A, B, MENU, HAUT, BAS, GAUCHE et DROITE, avec le temps restant",
lien: '/docs/software/arduino/io',
},
{
titre: 'Exemples à essayer',
texte: 'Les exemples de la bibliothèque expliqués un par un et envoyés sur la carte depuis la page, sans rien installer.',
image: '/img/software/arduino/essayer-exemple-04-console.webp',
alt: "Un exemple du wiki envoyé sur la carte : son code Arduino et, dessous, les mesures reçues par la console",
lien: '/docs/software/arduino/exemples/',
},
{
titre: 'Activités',
texte: 'Les programmes de micropython-steami-sample portés en Arduino (jeux, son, Bluetooth, robot) et les fiches du Wiki@LAB.',
image: '/img/software/arduino/activites/dino-steam-partie-v1c.webp',
alt: "Une partie de Dino Steam sur l'écran rond : le personnage saute au-dessus du sol, un cactus vert arrive par la droite, le score 0 en bas",
lien: '/docs/software/arduino/activites/',
},
{
titre: 'Pilotes bas niveau',
texte: "Les pilotes des composants de la bibliothèque, leurs classes, leurs exemples et les conventions qu'ils partagent.",
image: '/img/accueil/carte-v1c.svg',
alt: "Dessin de la carte STeaMi V1c vue de dessus : l'écran rond, la LED RGB, les boutons A, B et Menu, le D-PAD et le connecteur edge",
lien: '/docs/software/arduino/drivers',
},
];

export const etapes = [
{
titre: 'Installation',
texte: "Installer l'Arduino IDE avec la carte STeaMi, puis la bibliothèque STeaMi du gestionnaire de bibliothèques.",
lien: '/docs/software/arduino/installation',
},
{
titre: 'Premier essai',
texte: "Envoyer un premier exemple sur la carte depuis une page du wiki, sans rien installer, et lire ce qu'il affiche.",
lien: '/docs/software/arduino/premier-essai',
},
{
titre: 'Premiers programmes',
texte: 'LED RGB, boutons et buzzer, sans bibliothèque.',
lien: '/docs/software/arduino/premiers-programmes',
},
];

export const photos = [
{
titre: "Une jauge d'humidité",
sousTitre: 'Écran',
image: '/img/software/arduino/jumelles/ecran-jauge-v1c.webp',
alt: "L'écran rond affiche une jauge d'humidité graduée de 0 à 100, à 25,2 %",
lien: '/docs/software/arduino/ecran/widgets/jauge',
},
{
titre: 'Une boussole',
sousTitre: 'Écran',
image: '/img/software/arduino/jumelles/ecran-boussole-v1c.webp',
alt: "L'écran rond affiche une rose des vents graduée N, E, S, W et son aiguille",
lien: '/docs/software/arduino/ecran/widgets/boussole',
},
{
titre: 'Des visages',
sousTitre: 'Écran',
image: '/img/software/arduino/jumelles/ecran-visages-v1c.webp',
alt: "L'écran rond affiche un visage souriant en gros pixels",
lien: '/docs/software/arduino/ecran/widgets/visages',
},
{
titre: 'Un graphe en direct',
sousTitre: 'Écran',
image: '/img/software/arduino/jumelles/ecran-graphe-v1c.webp',
alt: "L'écran rond affiche le titre Pression, la dernière valeur, 1016, et la courbe des mesures entre 950 et 1050",
lien: '/docs/software/arduino/ecran/widgets/graphe',
},
{
titre: 'Un menu aux boutons',
sousTitre: 'Écran, boutons',
image: '/img/software/arduino/jumelles/ecran-menu-v1c.webp',
alt: "L'écran rond affiche un menu à quatre choix, Température, Humidité, Pression et Boussole, avec Température sélectionné",
lien: '/docs/software/arduino/ecran/widgets/menu',
},
{
titre: 'Une montre',
sousTitre: 'Écran',
image: '/img/software/arduino/jumelles/ecran-montre-v1c.webp',
alt: "L'écran rond affiche une horloge à aiguilles avec ses graduations",
lien: '/docs/software/arduino/ecran/widgets/montre',
},
{
titre: 'Un sonomètre',
sousTitre: 'Capteurs',
image: '/img/software/arduino/jumelles/microphone-sonometre-v1c.webp',
alt: "L'écran rond affiche le titre Son et le niveau sonore, 56,2 dB SPL, sur une jauge graduée de 30 à 100",
lien: '/docs/software/arduino/capteurs/microphone#le-niveau-sonore',
},
{
titre: 'Du texte mis en page',
sousTitre: 'Écran',
image: '/img/software/arduino/jumelles/ecran-texte-v1c.webp',
alt: "L'écran rond affiche Nord en haut, Lundi, Été et 23 °C au centre, Sud en bas",
lien: '/docs/software/arduino/ecran/dessiner/texte',
},
];

# Arduino

La carte STeaMi se programme en C++ avec l'Arduino IDE. Elle fait partie des cartes prises en charge par le paquet **STM32 MCU based boards** de STMicroelectronics ([STM32duino](https://github.com/stm32duino/Arduino_Core_STM32)), sous le nom **STeaMi Board**. Les pilotes de ses composants sont réunis dans la bibliothèque **STeaMi** du gestionnaire de bibliothèques.

<AccueilCartes cartes={cartes} />

## Démarrer en trois étapes

<AccueilEtapes etapes={etapes} />

## Mesurer, afficher, réagir

<AccueilGalerie photos={photos} />

## Les autres pages de la section

- [Programmer sans installation](./outils/codespace.md) : compiler et téléverser un croquis depuis le navigateur, avec un GitHub Codespace.
- [Reconnaître la carte](./carte.md) : savoir si le croquis tourne sur une V1a, une V1b ou une V1c, et quels composants elle porte.
- [Communication](./communication/index.md) : le Bluetooth, les bus I2C et SPI et les liaisons série (UART).
- [Stockage](./stockage/index.md) : garder des données dans les fichiers de la carte, sur le disque USB ou dans la zone de configuration.
- [Éditeurs et outils](./outils/index.md) : écrire un croquis et le téléverser avec l'Arduino IDE, PlatformIO ou un Codespace.
- [Mémoire, timers et veille](./avance/index.md) : ce qui sert quand un croquis grossit.
- [Conventions de l'API des pilotes](./conventions.md) : les règles de nommage communes aux pilotes, reprises de MicroPython.
- [Développer les drivers](./contribuer.md) : modifier les pilotes ou en écrire de nouveaux, avec PlatformIO.

## Voir aussi

- La même page [en MicroPython](../micropython/index.md) et [en blocs](../blocs/index.md).
- [Premiers pas](../../premiers-pas.md) : choisir un parcours
- [Révisions de la carte](/docs/hardware/revisions) : différences entre V1a, V1b et V1c
- [Pilotes bas niveau](./drivers.md) : les pilotes des composants, leurs classes, leurs exemples et leurs conventions
- [arduino-steami-lib](https://github.com/steamicc/arduino-steami-lib) : dépôt des pilotes Arduino
- [Documentation Arduino](https://docs.arduino.cc/) : référence du langage et de l'IDE
- [Tutoriels STM32duino](https://stm32python.gitlab.io/fr/docs/Stm32duino/) : exercices et ressources
- [Parité MicroPython / Arduino](../parite.md) : écarts entre les pages MicroPython et Arduino, recalculés à chaque build
