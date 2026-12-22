---
title: Explorer la carte
sidebar_position: 3
description: "Chaque composant de la carte STeaMi en MicroPython : ce qu'il mesure ou commande, avec un programme minimal."
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore activites projets Jacdac jacdac Keyestudio I-novmicro -->

export const cartes = [
{
titre: 'LED, boutons et pads',
texte: 'Allumer la LED RGB, réagir aux sept boutons, utiliser les pads pour pinces crocodile.',
image: '/img/software/micropython/jumelles/io-compteur-de-tapes-v1c.webp',
alt: "L'écran rond compte les appuis sur chaque bouton, avec le temps restant",
lien: '/docs/software/micropython/explorer/led-boutons',
},
{
titre: 'Buzzer et microphone',
texte: 'Jouer une note ou une mélodie, mesurer le niveau sonore et la fréquence.',
image: '/img/software/micropython/activites/sound-meter-v1c.webp',
alt: "L'écran rond affiche le niveau sonore en dB SPL",
lien: '/docs/software/micropython/explorer/son',
},
{
titre: 'Écran',
texte: 'Formes, texte, couleurs, jauges, graphes, menus, visages et montre.',
image: '/img/software/micropython/jumelles/ecran-formes-v1c.webp',
alt: "L'écran rond affiche des formes géométriques",
lien: '/docs/software/micropython/explorer/ecran',
},
{
titre: 'Mouvement et boussole',
texte: 'Accélération, rotation, secousses, orientation, chute libre et cap.',
image: '/img/software/micropython/jumelles/ecran-boussole-v1c.webp',
alt: "L'écran rond affiche une rose des vents graduée N, E, S, W et son aiguille",
lien: '/docs/software/micropython/explorer/mouvement',
},
{
titre: 'Distance',
texte: 'Mesurer une distance sans contact et détecter un objet proche.',
image: '/img/software/blocs/distance-mesure-v1c.webp',
alt: "L'écran rond affiche le titre Distance et la mesure en millimètres",
lien: '/docs/software/micropython/explorer/distance',
},
{
titre: 'Température, humidité, pression',
texte: "Les trois mesures de l'air, l'altitude et le point de rosée.",
image: '/img/software/micropython/jumelles/ecran-humidite-v1c.webp',
alt: "L'écran rond affiche une mesure de l'air au-dessus d'une barre",
lien: '/docs/software/micropython/explorer/environnement',
},
{
titre: 'Lumière, couleur et gestes',
texte: 'Sur la V1a et la V1b seulement : lumière ambiante, couleur et gestes de la main.',
image: '/img/accueil/carte-v1c.svg',
alt: 'Dessin de la carte STeaMi vue de dessus',
lien: '/docs/software/micropython/explorer/lumiere',
},
{
titre: 'Batterie',
texte: 'Charge, tension, courant, santé et temps restant.',
image: '/img/software/blocs/batterie-charge-v1c.webp',
alt: 'Jauge de batterie sur l’écran rond : arc blanc gradué de 0 à 100 sous le titre « Batterie »',
lien: '/docs/software/micropython/explorer/batterie',
},
{
titre: 'Broches et bus',
texte: 'Entrées, sorties et PWM du connecteur edge, bus I2C et SPI, liaisons série.',
image: '/img/software/io/broches-v1c.webp',
alt: 'Le connecteur edge de la carte STeaMi V1c : les cinq grandes pastilles percées et les contacts fins dorés',
lien: '/docs/software/micropython/explorer/broches',
},
{
titre: 'Radio et Bluetooth',
texte: 'Échanger des messages entre cartes, avec un téléphone, écouter les annonces.',
image: '/img/software/micropython/activites/ble-steami-adv-v1c.webp',
alt: "L'écran de la carte affiche son nom Bluetooth et la valeur qu'elle annonce",
lien: '/docs/software/micropython/explorer/radio',
},
{
titre: 'Fichiers et réglages',
texte: 'Garder des mesures dans un fichier, régler et calibrer la carte.',
image: '/img/software/steami-python/fichiers-carte.webp',
alt: "Les fichiers de la carte dans l'éditeur",
lien: '/docs/software/micropython/explorer/fichiers',
},
{
titre: 'Aller plus loin',
texte: 'Reconnaître la carte, mémoire, timers, horloge, veille et chien de garde.',
image: '/img/software/carte-v1c-dessus.webp',
alt: "La carte STeaMi V1c vue de dessus : l'écran rond, la LED RGB, les boutons A, B et Menu, le D-PAD et le connecteur edge",
lien: '/docs/software/micropython/explorer/avance',
},
];

# Explorer la carte

Une page par composant ou par fonction, avec un programme minimal à essayer puis à modifier. Les pages se lisent dans n'importe quel ordre.

<AccueilCartes cartes={cartes} />

- **Quel composant répond, sur quelle release ?** Voir [Les capteurs : classes et composants](../reference/capteurs.md#quel-composant-répond-selon-la-release).
- **Tout ce que sait faire un composant** : les [exemples de la bibliothèque](../reference/exemples/index.md), rangés par pilote.

## Voir aussi

- [Calibrer les capteurs](../parcours/calibrer/index.md) : la démarche complète, capteur par capteur.
- La même page [en Arduino](../../arduino/explorer/index.md) et [en blocs](../../blocs/explorer/index.md).
