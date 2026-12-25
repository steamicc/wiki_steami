---
title: 'Démos Jacdac'
sidebar_label: Démos
sidebar_position: 17
description: "Vingt-cinq démos Jacdac sur la carte STeaMi en MicroPython : jeux, instruments et lampes qui combinent plusieurs modules, l'anneau de LED et l'écran."
---

import DocCardList from '@theme/DocCardList';
import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore Jacdac jacdac KittenBot Keycap mpremote télécran -->

# Démos Jacdac

Ces vingt-cinq programmes sont des jeux, des instruments et des lampes. La plupart combinent plusieurs modules Jacdac, souvent avec l'écran et le buzzer de la carte. Ils montrent ce que Jacdac rend simple : brancher plusieurs capteurs sur un seul câble, sans broche à choisir ; brancher un module pendant que le programme tourne ; poser un capteur loin de la carte ; distinguer deux modules identiques.

<TOCInline toc={toc} />

## Avant de commencer

Chaque démo suppose :

- les modules branchés sur le connecteur Jacdac de la carte, dans n'importe quel ordre ;
- la bibliothèque `jacdac` sur la carte : le bouton **Essayer sur la carte** l'installe la première fois, en quelques secondes. Avec mpremote ou Thonny, l'installer d'abord (voir [Installer la bibliothèque](../index.md#installer)).

**Arrêter** (ou Ctrl-C avec mpremote et Thonny) arrête une démo : l'anneau s'éteint et le buzzer se tait. Un module débranché n'arrête pas le programme : son effet disparaît, puis revient quand il est rebranché (voir [Module absent](../index.md#module-absent)).

## Les démos

| Démo                                                | Modules                                             | En bref                                                      |
| --------------------------------------------------- | --------------------------------------------------- | ------------------------------------------------------------ |
| [Lampe animée](./lampe-animee.md)                   | anneau, bouton carré, curseur, lumière              | cinq animations réglées à la main                            |
| [Plug and play](./plug-and-play.md)                 | les six modules du kit A                            | chaque module branché ajoute son effet                       |
| [Coffre-fort](./coffre-fort.md)                     | bouton rotatif, aimant, anneau                      | trouver le code à l'oreille, ouvrir avec la clé              |
| [Roue de la chance](./roue-chance.md)               | anneau, bouton carré                                | arrêter la lumière sur la cible                              |
| [Course](./course.md)                               | bouton carré, bouton rotatif, anneau                | deux joueurs, le plus rapide gagne                           |
| [Thérémine](./theremine.md)                         | curseur, lumière, anneau, bouton carré              | jouer des notes et les faire trembler avec la main           |
| [Simon](./simon.md)                                 | bouton rotatif, anneau                              | répéter une suite de couleurs qui s'allonge                  |
| [1, 2, 3, soleil](./un-deux-trois-soleil.md)        | bouton rotatif, anneau                              | avancer au vert, ne plus bouger au rouge                     |
| [Chasse au trésor](./chasse-tresor.md)              | aimant, anneau, bouton carré                        | trouver un aimant caché avec une sonde                       |
| [Pong](./pong.md)                                   | curseur, anneau, bouton carré                       | renvoyer la balle sur l'écran rond                           |
| [Pong à deux](./pong-duel.md)                       | deux curseurs                                       | un joueur en haut, un en bas                                 |
| [Pong, chacun sa moitié](./pong-moities.md)         | deux curseurs                                       | défendre une moitié du bord rond                             |
| [Pong circulaire](./pong-rond.md)                   | deux boutons rotatifs                               | des raquettes qui tournent autour de l'écran                 |
| [Télécran](./telecran.md)                           | deux curseurs, bouton carré                         | dessiner avec deux curseurs                                  |
| [Boîte à rythmes](./boite-rythmes.md)               | anneau, bouton rotatif, bouton carré, curseur       | composer un rythme de huit pas                               |
| [Partition à deux mains](./partition.md)            | deux curseurs, bouton carré, bouton rotatif, anneau | écrire et rejouer une mélodie de huit notes                  |
| [Mélangeur de couleurs](./melangeur.md)             | deux curseurs, bouton rotatif, anneau               | doser le rouge, le vert et le bleu                           |
| [Vote de la classe](./vote.md)                      | bouton carré, bouton rotatif, aimant, anneau        | compter les oui et les non                                   |
| [Niveau à bulle](./niveau.md)                       | accéléromètre                                       | une bulle à l'écran suit l'inclinaison du module             |
| [Dé à secouer](./de.md)                             | accéléromètre, vibreur                              | une secousse lance le dé, les vibrations comptent les points |
| [Ventilation automatique](./ventilation.md)         | température, relais, Power                          | un ventilateur démarre au-dessus d'une consigne              |
| [Thermomètre à aiguille](./thermometre-aiguille.md) | température, servomoteur, Power                     | un servomoteur montre la température                         |
| [Plante qui a soif](./plante.md)                    | humidité du sol                                     | un visage dit quand arroser                                  |
| [Radar de recul](./radar.md)                        | distance                                            | des bips de plus en plus rapprochés                          |
| [Chasse au soleil](./chasse-soleil.md)              | capteur solaire                                     | trouver la direction la plus lumineuse                       |

Les trois dernières démos utilisent les capteurs du Climate Action Kit de Forward Education, les quatre précédentes les modules du kit B. Ces sept programmes ont été essayés avec des modules simulés par une seconde carte. Les essais avec les vrais modules restent à faire : des réglages peuvent encore changer.

Le kit A ne contient qu'un exemplaire de chaque module : le Télécran, la Partition à deux mains, le Mélangeur de couleurs et le Pong, chacun sa moitié, demandent un second module Slider. Le Pong à deux et le Pong circulaire se jouent aussi avec un curseur et un bouton rotatif. Quand deux modules sont identiques, le programme demande de bouger chacun d'eux au démarrage, pour savoir lequel est lequel (voir [Plusieurs modules du même type](../plusieurs-modules.md)).

## Les pages

<DocCardList />
