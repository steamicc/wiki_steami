---
title: Blocs (Vittascience)
sidebar_position: 4
description: Programmer la carte STeaMi en assemblant des blocs dans le navigateur, avec vittascience.steami.cc.
---

import { AccueilCartes, AccueilEtapes, AccueilGalerie } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Lire les capteurs',
texte: 'Mouvement, boussole, distance, température, humidité, pression, lumière, son, batterie.',
image: '/img/software/blocs/environnement-mesures-v1c.webp',
alt: "L'écran rond affiche le titre Météo et la température, 25,2 °C, au-dessus d'une barre",
lien: '/docs/software/blocs/capteurs/',
},
{
titre: "Afficher sur l'écran rond",
texte: 'Formes, texte, jauges, graphes, menus, visages, montre.',
image: '/img/software/blocs/ecran-formes-v1c.webp',
alt: "L'écran rond affiche un cercle, un carré et un triangle tracés au trait",
lien: '/docs/software/blocs/ecran',
},
{
titre: 'Boutons, LED et son',
texte: 'Réagir aux boutons, allumer la LED, jouer une note, utiliser les pads.',
image: '/img/software/blocs/io-buzzer.webp',
alt: 'Un programme en blocs qui joue une suite de notes avec les blocs jouer un son et attendre',
lien: '/docs/software/blocs/io',
},
{
titre: 'Prendre en main Vittascience',
texte: 'Éditeur, simulateur sans carte, console, graphique, fichiers.',
image: '/img/software/blocs/outils-simulateur.webp',
alt: "L'éditeur Vittascience avec le simulateur ouvert, qui dessine la carte STeaMi et son écran",
lien: '/docs/software/blocs/outils/',
},
{
titre: "Échanger avec l'ordinateur",
texte: 'Console, courbes en direct, Bluetooth, fichier sur le disque USB.',
image: '/img/software/blocs/outils-graphique.webp',
alt: 'Le graphique de la console de Vittascience trace en direct une valeur envoyée par la carte',
lien: '/docs/software/blocs/communication',
},
{
titre: 'Passer au code',
texte: "Lire le MicroPython produit par les blocs, puis l'écrire soi-même.",
image: '/blocs/carte__premier-programme.svg',
alt: "Un programme en blocs : répéter indéfiniment effacer l'écran, afficher le titre Bonjour, afficher la température, actualiser l'écran et attendre une seconde",
lien: '/docs/software/blocs/avance',
},
];

export const etapes = [
{
titre: 'Brancher la carte',
texte: 'Chrome ou Edge sur ordinateur, un câble USB de données. Le site installe MicroPython tout seul.',
lien: '/docs/software/blocs/installation',
},
{
titre: 'Premier essai',
texte: 'Assembler un programme, le téléverser, lire la console.',
lien: '/docs/software/blocs/premier-essai',
},
{
titre: 'Premiers programmes',
texte: 'LED, boutons et son.',
lien: '/docs/software/blocs/premiers-programmes',
},
];

export const photos = [
{
titre: "Une jauge d'humidité",
sousTitre: 'Écran',
image: '/img/software/blocs/ecran-jauge-v1c.webp',
alt: "L'écran rond affiche une jauge d'humidité graduée de 0 à 100",
lien: '/docs/software/blocs/ecran/widgets/jauge',
},
{
titre: 'Une boussole',
sousTitre: 'Capteurs',
image: '/img/software/blocs/boussole-cap-v1c.webp',
alt: "L'écran rond affiche une rose des vents graduée N, E, S, W et son aiguille",
lien: '/docs/software/blocs/capteurs/boussole#carte-tenue-à-plat',
},
{
titre: 'Des visages',
sousTitre: 'Écran',
image: '/img/software/blocs/ecran-visage-v1c.webp',
alt: "L'écran rond affiche un visage souriant en gros pixels",
lien: '/docs/software/blocs/ecran/widgets/visages',
},
{
titre: 'Un graphe en direct',
sousTitre: 'Écran',
image: '/img/software/blocs/ecran-graphe-v1c.webp',
alt: "L'écran rond affiche le titre Graphe, la dernière valeur et la courbe des mesures précédentes",
lien: '/docs/software/blocs/ecran/widgets/graphe',
},
{
titre: 'Mesurer une distance',
sousTitre: 'Capteurs',
image: '/img/software/blocs/distance-mesure-v1c.webp',
alt: "L'écran rond affiche le titre Distance et la mesure, 160 mm",
lien: '/docs/software/blocs/capteurs/distance#mesurer-la-distance',
},
{
titre: 'Le niveau sonore',
sousTitre: 'Capteurs',
image: '/img/software/blocs/microphone-niveau-v1c.webp',
alt: "L'écran rond affiche le titre Son et le niveau sonore, 63 dB",
lien: '/docs/software/blocs/capteurs/microphone#le-niveau-sonore',
},
{
titre: 'Une montre',
sousTitre: 'Écran',
image: '/img/software/blocs/ecran-montre-v1c.webp',
alt: "L'écran rond affiche une horloge à aiguilles avec ses graduations",
lien: '/docs/software/blocs/ecran/widgets/montre',
},
{
titre: 'Un menu aux boutons',
sousTitre: 'Écran, boutons',
image: '/img/software/blocs/ecran-menu-v1c.webp',
alt: "L'écran rond affiche un menu à trois choix, Mesurer, Afficher et Quitter, avec Afficher sélectionné",
lien: '/docs/software/blocs/ecran/widgets/menu',
},
];

# Blocs (Vittascience)

Le site [vittascience.steami.cc](https://vittascience.steami.cc/steami/), une version de Vittascience préparée pour la carte STeaMi, permet de programmer la carte en assemblant des blocs dans le navigateur, sans rien installer. Le programme part sur la carte par le câble USB et son résultat s'affiche sur l'écran rond.

<AccueilCartes cartes={cartes} />

## Démarrer en trois étapes

<AccueilEtapes etapes={etapes} />

## Mesurer, afficher, réagir

<AccueilGalerie photos={photos} />

## Les autres pages de la section

- [Reconnaître la carte](./carte.md) : écrire un seul programme pour les V1a, V1b et V1c, qui n'ont pas tout à fait les mêmes capteurs.
- [Activités](./activites/index.md) : calibrer les capteurs en classe, faire communiquer plusieurs cartes en Bluetooth, mesurer la consommation, mesurer le son, jouer et piloter les LED.
- [Stockage](./stockage/index.md) : enregistrer des mesures dans un fichier, puis l'ouvrir sur l'ordinateur.

## Voir aussi

- La même page [en MicroPython](../micropython/index.md) et [en Arduino](../arduino/index.md).
- [Ouvrir dans Vittascience](../micropython/outils/vittascience/index.md#tester-sur-vittascience) : le bouton des pages MicroPython qui ouvre leur programme sur ce site, traduit en blocs.
