---
title: Blocs
sidebar_position: 4
description: Programmer la carte STeaMi en assemblant des blocs dans le navigateur, avec Vittascience ou MakeCode.
---

import { AccueilCartes, AccueilEtapes, AccueilGalerie } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Apprendre',
texte: 'Premiers programmes et premiers montages, une notion à la fois.',
image: '/img/software/blocs/premier-programme-v1c.webp',
alt: "L'écran rond affiche le résultat d'un premier programme en blocs",
lien: '/docs/software/blocs/apprendre',
},
{
titre: 'Explorer la carte',
texte: 'LED, boutons, son, écran, capteurs, broches, radio, fichiers : une page par composant.',
image: '/img/software/blocs/environnement-mesures-v1c.webp',
alt: "L'écran rond affiche une mesure de l'air au-dessus d'une barre",
lien: '/docs/software/blocs/explorer',
},
{
titre: 'Réaliser un projet',
texte: 'Jeux, instruments de mesure, musique, animations et projets à plusieurs cartes.',
image: '/img/software/micropython/activites/snake-v1c.webp',
alt: "Écran d'accueil du jeu Serpent rond",
lien: '/docs/software/blocs/projets',
},
{
titre: 'Suivre un parcours',
texte: 'Réseaux de cartes, consommation et calibration, sur plusieurs séances.',
image: '/img/software/micropython/activites/ble-steami-adv-v1c.webp',
alt: "L'écran rond d'une carte qui annonce son nom et sa distance en Bluetooth",
lien: '/docs/software/blocs/parcours',
},
];

export const etapes = [
{
titre: 'Installation',
texte: 'Chrome ou Edge sur ordinateur, un câble USB de données. Le site installe MicroPython tout seul.',
lien: '/docs/software/blocs/demarrer/installation',
},
{
titre: 'Premier essai',
texte: 'Assembler un programme, le téléverser, lire la console.',
lien: '/docs/software/blocs/demarrer/premier-essai',
},
{
titre: 'Premiers programmes',
texte: 'LED, boutons, son, texte et mesure à l’écran : des programmes courts, dans l’ordre.',
lien: '/docs/software/blocs/apprendre/premiers-programmes',
},
];

export const photos = [
{
titre: "Une jauge d'humidité",
sousTitre: 'Écran',
image: '/img/software/blocs/ecran-jauge-v1c.webp',
alt: "L'écran rond affiche une jauge d'humidité graduée de 0 à 100",
lien: '/docs/software/blocs/explorer/ecran/widgets/jauge',
},
{
titre: 'Une boussole',
sousTitre: 'Capteurs',
image: '/img/software/blocs/boussole-cap-v1c.webp',
alt: "L'écran rond affiche une rose des vents graduée N, E, S, W et son aiguille",
lien: '/docs/software/blocs/explorer/mouvement/boussole/a-plat',
},
{
titre: 'Des visages',
sousTitre: 'Écran',
image: '/img/software/blocs/ecran-visage-v1c.webp',
alt: "L'écran rond affiche un visage souriant jaune",
lien: '/docs/software/blocs/explorer/ecran/widgets/visages',
},
{
titre: 'Un graphe en direct',
sousTitre: 'Écran',
image: '/img/software/blocs/ecran-graphe-v1c.webp',
alt: "L'écran rond affiche le titre Graphe, la dernière valeur et la courbe des mesures précédentes",
lien: '/docs/software/blocs/explorer/ecran/widgets/graphe',
},
{
titre: 'Mesurer une distance',
sousTitre: 'Capteurs',
image: '/img/software/blocs/distance-mesure-v1c.webp',
alt: "L'écran rond affiche le titre Distance et la mesure en millimètres",
lien: '/docs/software/blocs/explorer/distance/mesurer',
},
{
titre: 'Le niveau sonore',
sousTitre: 'Capteurs',
image: '/img/software/blocs/microphone-niveau-v1c.webp',
alt: "L'écran rond affiche le titre Son et le niveau sonore, 63 dB",
lien: '/docs/software/blocs/explorer/son/microphone/niveau',
},
{
titre: 'Une montre',
sousTitre: 'Écran',
image: '/img/software/blocs/ecran-montre-v1c.webp',
alt: "L'écran rond affiche une horloge à aiguilles avec ses graduations",
lien: '/docs/software/blocs/explorer/ecran/widgets/montre',
},
{
titre: 'Un menu aux boutons',
sousTitre: 'Écran, boutons',
image: '/img/software/blocs/ecran-menu-v1c.webp',
alt: "L'écran rond affiche un menu à trois choix, Mesurer, Afficher et Quitter, avec Afficher sélectionné",
lien: '/docs/software/blocs/explorer/ecran/widgets/menu',
},
];

# Blocs

La carte se programme en assemblant des blocs dans le navigateur, sans rien installer. Le programme part sur la carte par le câble USB et son résultat s'affiche sur l'écran rond.

Deux éditeurs sont préparés pour la carte STeaMi : [Vittascience](https://vittascience.steami.cc/steami/) et [MakeCode](https://makecode.steami.cc/). Dans les pages de cette section, un bouton au-dessus de chaque programme fait passer de l'un à l'autre. Pour choisir, voir [Éditeurs de blocs](./outils/index.md#choisir).

## Choisir par où commencer

<AccueilCartes cartes={cartes} />

## Démarrer en trois étapes

<AccueilEtapes etapes={etapes} />

## Mesurer, afficher, réagir

<AccueilGalerie photos={photos} />

## Les outils et la référence

- [Éditeurs de blocs](./outils/index.md) : choisir entre Vittascience et MakeCode, et se servir de chacun.
- [Référence](./reference/index.md) : les composants des capteurs et leur calibration.
- [Reconnaître la carte](./explorer/avance/carte/index.md) : écrire un seul programme pour les V1a, V1b et V1c.

## Voir aussi

- La même page [en MicroPython](../micropython/index.md) et [en Arduino](../arduino/index.md).
- [Ouvrir dans Vittascience](../micropython/outils/vittascience/ouvrir-du-wiki.md) : le lien des pages MicroPython qui ouvre leur programme sur ce site, traduit en blocs.
