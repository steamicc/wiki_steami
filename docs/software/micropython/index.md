---
title: MicroPython
sidebar_position: 2
description: Programmer la carte STeaMi en MicroPython, avec les pilotes de micropython-steami-lib déjà inclus dans le firmware.
---

import { AccueilCartes, AccueilEtapes, AccueilGalerie } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Lire les capteurs',
texte: 'Mouvement, boussole, distance, température, humidité, pression, lumière, son, batterie : la couche steami, puis le pilote du composant.',
image: '/img/software/micropython/jumelles/ecran-humidite-v1c.webp',
alt: "L'écran rond affiche le titre Humidité, la mesure, 25,2 %, une barre et le nom du capteur, BME280",
lien: '/docs/software/micropython/capteurs/',
},
{
titre: "Afficher sur l'écran rond",
texte: 'Formes, texte et widgets avec steami.Screen, le même programme sur V1a, V1b et V1c.',
image: '/img/software/micropython/jumelles/ecran-formes-v1c.webp',
alt: "L'écran rond affiche un grand cercle tracé au trait, deux axes qui se croisent au centre, un disque plein, un carré et un petit carré plein",
lien: '/docs/software/micropython/ecran',
},
{
titre: 'Boutons, LED et son',
texte: "Boutons et D-PAD, LED RGB, buzzer, pads de l'expandeur et broches du connecteur.",
image: '/img/software/micropython/jumelles/io-compteur-de-tapes-v1c.webp',
alt: "L'écran rond compte les appuis sur les boutons A, B, MENU, HAUT, BAS, GAUCHE et DROITE, avec le temps restant",
lien: '/docs/software/micropython/io',
},
{
titre: 'Exemples à essayer',
texte: 'Les exemples de la bibliothèque expliqués un par un et lancés sur la carte depuis la page, sans rien installer.',
image: '/img/software/micropython/essayer-micropython-05-console.webp',
alt: "Un exemple du wiki en cours d'exécution sur la carte : son code MicroPython et, dessous, les mesures affichées par la console",
lien: '/docs/software/micropython/exemples/',
},
{
titre: 'Bases de Python',
texte: 'Variables, conditions, boucles, listes et fonctions : 18 programmes courts, chacun avec un défi et sa solution.',
image: '/img/software/micropython/bases/boucles-imbriquees.webp',
alt: "L'écran rond rempli par un damier jaune et bleu, dessiné par une boucle dans une boucle",
lien: '/docs/software/micropython/bases-python/',
},
{
titre: 'Petits projets',
texte: '26 programmes sans montage : jeux, mesures, animations, modèles et projets à plusieurs cartes, avec un défi chacun.',
image: '/img/software/micropython/projets/bougie.webp',
alt: "L'écran rond affiche une bougie allumée, à éteindre en soufflant sur la carte",
lien: '/docs/software/micropython/petits-projets/',
},
{
titre: 'Activités',
texte: 'Les programmes de micropython-steami-sample (jeux, son, Bluetooth, robot) et les fiches pédagogiques du Wiki@LAB.',
image: '/img/software/micropython/activites/dino-steam-v1c.webp',
alt: "L'écran d'accueil du jeu Dino Steam : Menu pour démarrer, A ou B pour sauter",
lien: '/docs/software/micropython/activites/',
},
{
titre: 'Pilotes bas niveau',
texte: "Les 17 pilotes de la bibliothèque, leurs exemples et les conventions qu'ils partagent.",
image: '/img/software/carte-v1c-dessus.webp',
alt: "La carte STeaMi V1c vue de dessus : l'écran rond, qui affiche deux yeux jaunes en arc de cercle, la LED RGB, les boutons A, B et Menu, le D-PAD et le connecteur edge",
lien: '/docs/software/micropython/drivers',
},
];

export const etapes = [
{
titre: 'Installation',
texte: 'Flasher le firmware MicroPython : les pilotes de la bibliothèque y sont déjà inclus.',
lien: '/docs/software/micropython/installation',
},
{
titre: 'Premier essai',
texte: "Lancer un premier programme du wiki sur la carte depuis le navigateur et lire ce qu'il affiche.",
lien: '/docs/software/micropython/premier-essai',
},
{
titre: 'Premiers programmes',
texte: 'LED RGB, boutons et buzzer par leurs broches, avec machine.Pin.',
lien: '/docs/software/micropython/premiers-programmes',
},
];

export const photos = [
{
titre: "Une jauge d'humidité",
sousTitre: 'Écran',
image: '/img/software/micropython/jumelles/ecran-jauge-v1c.webp',
alt: "L'écran rond affiche une jauge d'humidité graduée de 0 à 100, à 25,1 %",
lien: '/docs/software/micropython/ecran/widgets/jauge',
},
{
titre: 'Une boussole',
sousTitre: 'Écran',
image: '/img/software/micropython/jumelles/ecran-boussole-v1c.webp',
alt: "L'écran rond affiche une rose des vents graduée N, E, S, W et son aiguille",
lien: '/docs/software/micropython/ecran/widgets/boussole',
},
{
titre: 'Des visages',
sousTitre: 'Écran',
image: '/img/software/micropython/jumelles/ecran-face-gallery-v1c.webp',
alt: "L'écran rond affiche un visage souriant en gros pixels",
lien: '/docs/software/micropython/ecran/widgets/visages',
},
{
titre: 'Un graphe en direct',
sousTitre: 'Écran',
image: '/img/software/micropython/jumelles/ecran-graphe-v1c.webp',
alt: "L'écran rond affiche le titre Pression, la dernière valeur, 1016, et la courbe des mesures entre 950 et 1050",
lien: '/docs/software/micropython/ecran/widgets/graphe',
},
{
titre: 'Un menu aux boutons',
sousTitre: 'Écran, boutons',
image: '/img/software/micropython/jumelles/ecran-menu-v1c.webp',
alt: "L'écran rond affiche un menu à quatre choix, Température, Humidité, Pression et Boussole, avec Température sélectionné",
lien: '/docs/software/micropython/ecran/widgets/menu',
},
{
titre: 'Une montre',
sousTitre: 'Écran',
image: '/img/software/micropython/jumelles/ecran-montre-v1c.webp',
alt: "L'écran rond affiche une horloge à aiguilles avec ses graduations",
lien: '/docs/software/micropython/ecran/widgets/montre',
},
{
titre: 'Un sonomètre',
sousTitre: 'Capteurs',
image: '/img/software/arduino/jumelles/microphone-sonometre-v1c.webp',
alt: "L'écran rond affiche Son en titre et le niveau sonore, 56,2 dB SPL, sur une jauge graduée de 30 à 100",
lien: '/docs/software/micropython/capteurs/microphone#afficher-le-niveau-sur-lécran',
},
{
titre: 'Du texte mis en page',
sousTitre: 'Écran',
image: '/img/software/micropython/jumelles/ecran-texte-v1c.webp',
alt: "L'écran rond affiche Nord en haut, Lundi, Été et 23 °C au centre, Sud en bas",
lien: '/docs/software/micropython/ecran/dessiner/texte',
},
];

# MicroPython

En MicroPython, 17 pilotes couvrent tous les capteurs et périphériques de la carte STeaMi, et le firmware les inclut déjà. Le programme, écrit en Python, part sur la carte par le câble USB et son résultat s'affiche sur l'écran rond.

<AccueilCartes cartes={cartes} />

## Démarrer en trois étapes

<AccueilEtapes etapes={etapes} />

## Mesurer, afficher, réagir

<AccueilGalerie photos={photos} />

## Les autres pages de la section

- [Reconnaître la carte](./carte.md) : savoir si le programme tourne sur une V1a, une V1b ou une V1c, et quels composants elle porte.
- [Communication](./communication/index.md) : le Bluetooth, les bus I2C et SPI et les liaisons série (UART).
- [Stockage](./stockage/index.md) : garder des données d'un démarrage à l'autre, dans les fichiers de la carte, sur le disque USB ou dans la zone de configuration.
- [Éditeurs et outils](./outils/index.md) : écrire un programme et l'envoyer sur la carte avec mpremote, Thonny, Vittascience ou l'éditeur en ligne [STeaMi Python](./outils/steami-python/index.md).
- [Mémoire, timers et veille](./avance/index.md) : ce qui sert quand un programme grossit.
- [Conventions de l'API des pilotes](./conventions.md) : les règles de nommage que suivent tous les pilotes.

## Voir aussi

- La même page [en Arduino](../arduino/index.md) et [en blocs](../blocs/index.md).
- [Premiers pas avec mpremote](./outils/mpremote/premiers-pas.md) : premier programme
- [Interface USB (DAPLink)](../reference/daplink/index.md) : flash externe et config persistante
- [Pilotes bas niveau](./drivers.md) : les 17 pilotes, leurs exemples et leurs conventions
- [Code source](https://github.com/steamicc/micropython-steami-lib) : tous les pilotes
- [Activités STeaMi sur le Wiki@LAB](https://wiki.labaixbidouille.com/projets/inovmicro-exao) : fiches pédagogiques MicroPython et ExAO du LAB (projet I-NOVMICRO #2)
- [Parité MicroPython / Arduino](../parite.md) : écarts entre les pages MicroPython et Arduino, recalculés à chaque build
