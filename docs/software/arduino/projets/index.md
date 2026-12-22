---
title: Réaliser un projet
sidebar_position: 4
description: 'Jeux, instruments de mesure, musique, animations et projets à plusieurs cartes en Arduino pour la carte STeaMi.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore dino activites projets -->

export const cartes = [
{
titre: 'Jeux et défis',
texte: "Snake, Dino Steam et Puissance 4 sur l'écran rond.",
image: '/img/software/arduino/activites/dino-steam-partie-v1c.webp',
alt: 'Une partie de Dino Steam : le personnage saute, un cactus arrive par la droite',
lien: '/docs/software/arduino/projets/jeux',
ancres: ['snake', 'dino-steam', 'tic-tac-toe'],
},
{
titre: 'Instruments de mesure',
texte: 'Un sonomètre avec sa jauge de couleur.',
image: '/img/software/arduino/activites/sound-meter-v1c.webp',
alt: "Sonomètre sur l'écran rond : jauge verte du niveau sonore",
lien: '/docs/software/arduino/projets/instruments',
ancres: ['sound-meter'],
},
{
titre: 'Musique et sons',
texte: 'Un accordeur qui écoute une note.',
image: '/img/software/arduino/activites/tuner-v1c.webp',
alt: "L'accordeur sur l'écran rond : la note entendue et son écart en cents",
lien: '/docs/software/arduino/projets/musique',
ancres: ['tuner'],
},
{
titre: 'Objets et animations',
texte: "Une lampe qui s'allume en tapant dans les mains.",
image: '/img/software/arduino/activites/clap-led-v1c.webp',
alt: "L'écran rond affiche l'état de la lampe et le nombre de claquements",
lien: '/docs/software/arduino/projets/objets',
ancres: ['clap-led'],
},
{
titre: 'À plusieurs cartes',
texte: "Chasse au trésor, réseau de cartes, relevé d'une salle et position par Bluetooth.",
image: '/img/software/arduino/activites/ble-hot-cold-v1c.webp',
alt: "L'écran rond indique si le trésor est loin ou proche",
lien: '/docs/software/arduino/projets/plusieurs',
},
];

# Réaliser un projet

Des projets complets en Arduino, à lancer tels quels puis à transformer. Au-dessus de chaque croquis, le bouton **Essayer sur la carte** l'envoie déjà compilé, depuis le navigateur.

<AccueilCartes cartes={cartes} />

## Bon à savoir avant de commencer

- **Écran** : ces projets tournent sur les trois releases (voir [Révisions de la carte](/docs/hardware/revisions)). L'écran de la V1c est en couleur, celui de la V1a et de la V1b en 16 niveaux de gris, sans lettres accentuées (voir [Écran](../explorer/ecran/index.md)). Sauf mention contraire, le moniteur série est à 115200 bauds.
- **Avec des cartes en MicroPython** : chaque croquis reprend les boutons, les seuils, les textes et les trames Bluetooth du programme [en MicroPython](../../micropython/projets/index.md). Une carte Arduino et une carte MicroPython peuvent jouer ensemble un même projet à plusieurs cartes.
- **Sources** : les croquis viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample) (licence GPL-3.0). Pour les compiler sur l'ordinateur, installer la bibliothèque STeaMi : voir [Installation](../demarrer/installation.md).

:::note Pas encore essayés sur une carte

Les descriptions de ces projets viennent de la lecture du code des croquis. Aucun n'a encore été essayé sur une carte.

:::

D'autres projets existent [en MicroPython](../../micropython/projets/index.md) : quiz, podomètre, bougie à souffler, [simulations](../../micropython/projets/modeles.md) et jeux de radio.

## Voir aussi

- La même page [en MicroPython](../../micropython/projets/index.md) et [en blocs](../../blocs/projets/index.md).
