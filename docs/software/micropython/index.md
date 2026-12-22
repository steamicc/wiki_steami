---
title: MicroPython
sidebar_position: 2
description: Programmer la carte STeaMi en MicroPython, avec les pilotes de micropython-steami-lib déjà inclus dans le firmware.
---

import { AccueilCartes, AccueilEtapes, AccueilGalerie } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Apprendre',
texte: 'Premiers programmes, bases de Python et premiers montages, une notion à la fois.',
image: '/img/software/micropython/bases/boucles-imbriquees.webp',
alt: "L'écran rond rempli par un damier jaune et bleu, dessiné par une boucle dans une boucle",
lien: '/docs/software/micropython/apprendre',
},
{
titre: 'Explorer la carte',
texte: 'LED, boutons, son, écran, capteurs, broches, radio, fichiers : une page par composant.',
image: '/img/software/micropython/jumelles/ecran-humidite-v1c.webp',
alt: "L'écran rond affiche une mesure de l'air au-dessus d'une barre",
lien: '/docs/software/micropython/explorer',
},
{
titre: 'Réaliser un projet',
texte: 'Jeux, instruments de mesure, musique, animations et projets à plusieurs cartes.',
image: '/img/software/micropython/projets/bougie.webp',
alt: "L'écran rond affiche une bougie allumée, à éteindre en soufflant sur la carte",
lien: '/docs/software/micropython/projets',
},
{
titre: 'Suivre un parcours',
texte: 'Modules Jacdac, réseaux de cartes, robot, consommation et calibration, sur plusieurs séances.',
image: '/img/software/micropython/activites/ble-steami-adv-v1c.webp',
alt: "L'écran rond d'une carte qui annonce son nom et sa distance en Bluetooth",
lien: '/docs/software/micropython/parcours',
},
];

export const etapes = [
{
titre: 'Installation',
texte: 'Flasher le firmware MicroPython : les pilotes de la bibliothèque y sont déjà inclus.',
lien: '/docs/software/micropython/demarrer/installation',
},
{
titre: 'Premier essai',
texte: "Lancer un premier programme du wiki sur la carte depuis le navigateur et lire ce qu'il affiche.",
lien: '/docs/software/micropython/demarrer/premier-essai',
},
{
titre: 'Premiers programmes',
texte: 'LED, boutons, son, texte et mesure à l’écran : des programmes courts, dans l’ordre.',
lien: '/docs/software/micropython/apprendre/premiers-programmes',
},
];

export const photos = [
{
titre: "Une jauge d'humidité",
sousTitre: 'Écran',
image: '/img/software/micropython/jumelles/ecran-jauge-v1c.webp',
alt: "L'écran rond affiche une jauge d'humidité graduée de 0 à 100, à 25,1 %",
lien: '/docs/software/micropython/explorer/ecran/widgets/jauge',
},
{
titre: 'Une boussole',
sousTitre: 'Écran',
image: '/img/software/micropython/jumelles/ecran-boussole-v1c.webp',
alt: "L'écran rond affiche une rose des vents graduée N, E, S, W et son aiguille",
lien: '/docs/software/micropython/explorer/ecran/widgets/boussole',
},
{
titre: 'Des visages',
sousTitre: 'Écran',
image: '/img/software/micropython/jumelles/ecran-face-gallery-v1c.webp',
alt: "L'écran rond affiche un visage souriant en gros pixels",
lien: '/docs/software/micropython/explorer/ecran/widgets/visages',
},
{
titre: 'Un graphe en direct',
sousTitre: 'Écran',
image: '/img/software/micropython/jumelles/ecran-graphe-v1c.webp',
alt: "L'écran rond affiche le titre Pression, la dernière valeur, 1016, et la courbe des mesures entre 950 et 1050",
lien: '/docs/software/micropython/explorer/ecran/widgets/graphe',
},
{
titre: 'Un menu aux boutons',
sousTitre: 'Écran, boutons',
image: '/img/software/micropython/jumelles/ecran-menu-v1c.webp',
alt: "L'écran rond affiche un menu à quatre choix, Température, Humidité, Pression et Boussole, avec Température sélectionné",
lien: '/docs/software/micropython/explorer/ecran/widgets/menu',
},
{
titre: 'Une montre',
sousTitre: 'Écran',
image: '/img/software/micropython/jumelles/ecran-montre-v1c.webp',
alt: "L'écran rond affiche une horloge à aiguilles avec ses graduations",
lien: '/docs/software/micropython/explorer/ecran/widgets/montre',
},
{
titre: 'Un sonomètre',
sousTitre: 'Capteurs',
image: '/img/software/arduino/jumelles/microphone-sonometre-v1c.webp',
alt: "L'écran rond affiche Son en titre et le niveau sonore, 56,2 dB SPL, sur une jauge graduée de 30 à 100",
lien: '/docs/software/micropython/explorer/son/microphone/niveau#afficher-le-niveau-sur-lécran',
},
{
titre: 'Du texte mis en page',
sousTitre: 'Écran',
image: '/img/software/micropython/jumelles/ecran-texte-v1c.webp',
alt: "L'écran rond affiche Nord en haut, Lundi, Été et 23 °C au centre, Sud en bas",
lien: '/docs/software/micropython/explorer/ecran/dessiner/texte',
},
];

# MicroPython

En MicroPython, 17 pilotes couvrent tous les capteurs et périphériques de la carte STeaMi, et le firmware les inclut déjà. Le programme, écrit en Python, part sur la carte par le câble USB et son résultat s'affiche sur l'écran rond.

## Choisir par où commencer

<AccueilCartes cartes={cartes} />

## Démarrer en trois étapes

<AccueilEtapes etapes={etapes} />

## Mesurer, afficher, réagir

<AccueilGalerie photos={photos} />

## Les outils et la référence

- [Éditeurs et outils](./outils/index.md) : écrire un programme et l'envoyer sur la carte avec [STeaMi Python](./outils/steami-python/index.md), Thonny, mpremote ou Vittascience.
- [Référence](./reference/index.md) : classes, pilotes, conventions et exemples de la bibliothèque.
- [Reconnaître la carte](./explorer/avance/carte/index.md) : écrire un seul programme pour les V1a, V1b et V1c.

## Voir aussi

- La même page [en Arduino](../arduino/index.md) et [en blocs](../blocs/index.md).
- [Premiers pas avec mpremote](./outils/mpremote/premiers-pas.md) : premier programme
- [Interface USB (DAPLink)](../reference/daplink/index.md) : flash externe et config persistante
- [Pilotes bas niveau](./reference/pilotes.md) : les 17 pilotes, leurs exemples et leurs conventions
- [Code source](https://github.com/steamicc/micropython-steami-lib) : tous les pilotes
- [Activités STeaMi sur le Wiki@LAB](https://wiki.labaixbidouille.com/projets/inovmicro-exao) : fiches pédagogiques MicroPython et ExAO du LAB (projet I-NOVMICRO #2)
- [Parité MicroPython / Arduino](../parite.md) : écarts entre les pages MicroPython et Arduino, recalculés à chaque build
