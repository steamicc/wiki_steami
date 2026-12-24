---
title: Réaliser un projet
sidebar_position: 4
description: 'Jeux, instruments de mesure, musique, animations, simulations et projets à plusieurs cartes en Arduino pour la carte STeaMi.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore dino activites projets Tamagotchi -->

export const cartes = [
{
titre: 'Jeux et défis',
texte: "Dé, quiz, tir à la corde, Snake, Puissance 4, labyrinthe à incliner : quinze jeux.",
image: '/img/software/arduino/activites/dino-steam-partie-v1c.webp',
alt: 'Une partie de Dino Steam : le personnage saute, un cactus arrive par la droite',
lien: '/docs/software/arduino/projets/jeux',
ancres: ['snake', 'dino-steam', 'tic-tac-toe'],
},
{
titre: 'Instruments de mesure',
texte: 'Podomètre, vitesse, station météo, sonomètre, niveau à bulle, détecteur de métaux.',
image: '/img/software/arduino/activites/sound-meter-v1c.webp',
alt: "Sonomètre sur l'écran rond : jauge verte du niveau sonore",
lien: '/docs/software/arduino/projets/instruments',
ancres: ['sound-meter'],
},
{
titre: 'Musique et sons',
texte: 'Mélodies, thérémine, piano, métronome, accordeur et code Morse.',
image: '/img/software/arduino/activites/tuner-v1c.webp',
alt: "L'accordeur sur l'écran rond : la note entendue et son écart en cents",
lien: '/docs/software/arduino/projets/musique',
ancres: ['tuner'],
},
{
titre: 'Objets et animations',
texte: "Badge, bougie à souffler, tortue qui dessine, alarme, minuteur, serrure à code, Tamagotchi.",
image: '/img/software/arduino/activites/clap-led-v1c.webp',
alt: "L'écran rond affiche l'état de la lampe et le nombre de claquements",
lien: '/docs/software/arduino/projets/objets',
ancres: ['clap-led'],
},
{
titre: 'Simuler et modéliser',
texte: 'Les états de la matière, le nombre pi au hasard et le jeu de la vie.',
image: '/img/software/micropython/projets/pi-au-hasard.webp',
alt: 'Écran rond de la carte : des points jaunes dans un disque et bleus autour',
lien: '/docs/software/arduino/projets/modeles',
},
{
titre: 'À plusieurs cartes',
texte: "Patate chaude, lucioles, alarme de porte, épidémie, chasse au trésor et position par radio.",
image: '/img/software/arduino/activites/ble-hot-cold-v1c.webp',
alt: "L'écran rond indique si le trésor est loin ou proche",
lien: '/docs/software/arduino/projets/plusieurs',
},
];

# Réaliser un projet

Des projets complets en Arduino, à lancer tels quels puis à transformer. Au-dessus de chaque croquis, le bouton **Essayer sur la carte** l'envoie déjà compilé, depuis le navigateur.

<AccueilCartes cartes={cartes} />

## Choisir un projet

| Envie                             | Projets                                                                                                                                                                                                                                                |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Commencer par un programme court  | [sept secondes](/docs/software/arduino/projets/jeux/sept-secondes), [la boule magique](/docs/software/arduino/projets/jeux/boule-magique), [la respiration](/docs/software/arduino/projets/objets/respiration)                                         |
| Jouer à deux avec une seule carte | [le tir à la corde](/docs/software/arduino/projets/jeux/tir-a-la-corde), [le mot sur le front](/docs/software/arduino/projets/jeux/mot-sur-le-front)                                                                                                   |
| Faire une expérience de sciences  | [les isolants phoniques](/docs/software/arduino/projets/instruments/isolant-phonique), [la vitesse](/docs/software/arduino/projets/instruments/vitesse), [les états de la matière](/docs/software/arduino/projets/modeles/etats-matiere)               |
| Réviser les maths                 | [le quiz des tables](/docs/software/arduino/projets/jeux/quiz-tables), [le dé](/docs/software/arduino/projets/jeux/de), [pi au hasard](/docs/software/arduino/projets/modeles/pi-au-hasard), [la tortue](/docs/software/arduino/projets/objets/tortue) |
| Faire participer toute la classe  | [l'épidémie](/docs/software/arduino/projets/plusieurs/epidemie), [les lucioles](/docs/software/arduino/projets/plusieurs/lucioles), [la patate chaude](/docs/software/arduino/projets/plusieurs/patate-chaude)                                         |

## Bon à savoir avant de commencer

- **Écran** : ces projets tournent sur les trois releases (voir [Révisions de la carte](/docs/hardware/revisions)). L'écran de la V1c est en couleur, celui de la V1a et de la V1b en 16 niveaux de gris, sans lettres accentuées (voir [Écran](../explorer/ecran/index.md)). Sauf mention contraire, le moniteur série est à 115200 bauds.
- **Avec des cartes en MicroPython** : la plupart des croquis reprennent les boutons, les seuils et les textes du programme [en MicroPython](../../micropython/projets/index.md). Le chronomètre de réaction, le jeu de Simon, le décodeur Morse et le niveau à bulle s'en écartent, et leur page dit en quoi. Les trames Bluetooth, elles, sont les mêmes : une carte Arduino et une carte MicroPython peuvent jouer ensemble un même projet à plusieurs cartes.
- **Sources** : les croquis viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample) (licence GPL-3.0). Pour les compiler sur l'ordinateur, installer la bibliothèque STeaMi : voir [Bibliothèques STeaMi](../demarrer/installation.md).

:::note Essais incomplets sur une carte

Quelques projets n'ont été essayés qu'en partie. Leurs descriptions viennent aussi de la lecture du code :

- [Une bougie à souffler](./objets/bougie.md) : la flamme s'affiche, mais n'a pas été soufflée ;
- [Mesurer une vitesse sans contact](./instruments/vitesse.md) : le passage d'un objet n'a pas été mesuré ;
- [Une alarme de porte](./plusieurs/alarme-porte.md) et [Un tour de magie](./objets/tour-de-magie.md) : pas encore essayés avec un aimant ;
- [Un dé à secouer](./jeux/de.md), [Une boule magique](./jeux/boule-magique.md), [Deviner le mot sur son front](./jeux/mot-sur-le-front.md), [Un badge animé](./objets/badge.md), [Un podomètre](./instruments/podometre.md) et [Compter les étages montés](./instruments/etages.md) : la carte n'a pas été secouée, retournée ni portée ;
- [Un métronome](./musique/metronome.md) et [Pierre, feuille, ciseaux](./jeux/pierre-feuille-ciseaux.md) : la croix n'a pas été essayée ;
- [Interrupteur à claquement](./objets/clap-led.md) : il réagit à un bip bref et fort, mais n'a pas été essayé avec de vrais claquements de mains ;
- [Chasse au trésor chaud-froid](./plusieurs/ble-hot-cold.md) : la recherche démarre, mais le trésor et les bips n'ont pas été vérifiés ;
- [Relevé du RSSI dans une salle](./plusieurs/ble-room-mapper.md) et [Positionnement par trilatération](./plusieurs/ble-trilateration.md) : seul le menu a été vérifié.

:::

## Voir aussi

- La même page [en MicroPython](../../micropython/projets/index.md) et [en blocs](../../blocs/projets/index.md).
