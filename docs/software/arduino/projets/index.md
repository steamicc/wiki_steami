---
title: Réaliser un projet
sidebar_position: 4
description: 'Jeux, instruments de mesure, musique, animations et projets à plusieurs cartes en Arduino pour la carte STeaMi.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore dino activites projets Tamagotchi -->

export const cartes = [
{
titre: 'Jeux et défis',
texte: "Snake, Dino Steam, Puissance 4, labyrinthe à incliner, Simon et réflexes.",
image: '/img/software/arduino/activites/dino-steam-partie-v1c.webp',
alt: 'Une partie de Dino Steam : le personnage saute, un cactus arrive par la droite',
lien: '/docs/software/arduino/projets/jeux',
ancres: ['snake', 'dino-steam', 'tic-tac-toe'],
},
{
titre: 'Instruments de mesure',
texte: 'Station météo, sonomètre, niveau à bulle, détecteur de métaux et radar de recul.',
image: '/img/software/arduino/activites/sound-meter-v1c.webp',
alt: "Sonomètre sur l'écran rond : jauge verte du niveau sonore",
lien: '/docs/software/arduino/projets/instruments',
ancres: ['sound-meter'],
},
{
titre: 'Musique et sons',
texte: 'Mélodies, thérémine, piano, lecteur de musique, accordeur et code Morse.',
image: '/img/software/arduino/activites/tuner-v1c.webp',
alt: "L'accordeur sur l'écran rond : la note entendue et son écart en cents",
lien: '/docs/software/arduino/projets/musique',
ancres: ['tuner'],
},
{
titre: 'Objets et animations',
texte: "Une alarme, une lampe à claquements, un minuteur, une serrure à code et un Tamagotchi.",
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
- **Avec des cartes en MicroPython** : la plupart des croquis reprennent les boutons, les seuils et les textes du programme [en MicroPython](../../micropython/projets/index.md). Le chronomètre de réaction, le jeu de Simon, le décodeur Morse et le niveau à bulle s'en écartent, et leur page dit en quoi. Les trames Bluetooth, elles, sont les mêmes : une carte Arduino et une carte MicroPython peuvent jouer ensemble un même projet à plusieurs cartes.
- **Sources** : les croquis viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample) (licence GPL-3.0). Pour les compiler sur l'ordinateur, installer la bibliothèque STeaMi : voir [Bibliothèques STeaMi](../demarrer/installation.md).

:::note Essais incomplets sur une carte

Quelques projets n'ont été essayés qu'en partie. Leurs descriptions viennent aussi de la lecture du code :

- [Sonomètre](./instruments/sound-meter.md), [Accordeur](./musique/tuner.md) et [Interrupteur à claquement](./objets/clap-led.md) : ils démarrent, mais leur réaction à un son n'a pas été vérifiée ;
- [Chasse au trésor chaud-froid](./plusieurs/ble-hot-cold.md) : seule la recherche démarre, le trésor et les bips n'ont pas été vérifiés ;
- [Relevé du RSSI dans une salle](./plusieurs/ble-room-mapper.md) et [Positionnement par trilatération](./plusieurs/ble-trilateration.md) : seul le menu a été vérifié.

:::

D'autres projets existent [en MicroPython](../../micropython/projets/index.md) : quiz, podomètre, bougie à souffler, [simulations](../../micropython/projets/modeles/index.md) et jeux de radio.

## Voir aussi

- La même page [en MicroPython](../../micropython/projets/index.md) et [en blocs](../../blocs/projets/index.md).
