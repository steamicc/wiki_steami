---
title: 'Démos Jacdac'
sidebar_label: Démos
sidebar_position: 19
description: "Trente-huit démos Jacdac sur la carte STeaMi en MicroPython : jeux, instruments et lampes qui combinent plusieurs modules, l'anneau de LED et l'écran."
---

import TOCInline from '@theme/TOCInline';

import GalerieDemos, { FiltreDemos } from '@site/src/components/GalerieDemos';

<!-- cspell:ignore Jacdac jacdac KittenBot Keycap mpremote télécran -->

# Démos Jacdac

Trente-huit programmes prêts à essayer : ouvrir un coffre-fort à l'oreille, jouer du thérémine, s'affronter au Pong, lever la barrière d'un parking, donner un visage à une plante. Chaque carte montre l'écran et les modules ; la vidéo démarre au survol. Choisir les modules disponibles pour ne garder que les démos possibles.

<FiltreDemos />

<TOCInline toc={toc} />

## Jouer {#jouer}

<GalerieDemos langage="micropython" theme="jouer" />

## Faire de la musique {#musique}

<GalerieDemos langage="micropython" theme="musique" />

## Dessiner et éclairer {#dessiner}

<GalerieDemos langage="micropython" theme="dessiner" />

## Mesurer et réagir {#mesurer}

<GalerieDemos langage="micropython" theme="mesurer" />

## Avant de commencer

Chaque démo suppose :

- les modules branchés sur le connecteur Jacdac de la carte, dans n'importe quel ordre ;
- les pilotes des modules sur la carte : le bouton **Essayer sur la carte** les installe la première fois, en quelques secondes. Avec mpremote ou Thonny, les installer d'abord (voir [Installer les pilotes des modules](../index.md#installer)).

**Arrêter** (ou Ctrl-C avec mpremote et Thonny) arrête une démo : l'anneau s'éteint et le buzzer se tait. Un module débranché n'arrête pas le programme : son effet disparaît, puis revient quand il est rebranché (voir [Module absent](../index.md#module-absent)).

## Choisir ses modules {#modules}

Le kit A ne contient qu'un exemplaire de chaque module : le Télécran, la Partition à deux mains, le Mélangeur de couleurs et le Pong, chacun sa moitié, demandent un second module Slider. Le Pong à deux et le Pong circulaire se jouent aussi avec un curseur et un bouton rotatif. Quand deux modules sont identiques, le programme demande de bouger chacun d'eux au démarrage, pour savoir lequel est lequel (voir [Plusieurs modules du même type](../plusieurs-modules.md)).

Avec le Climate Action Kit, quatre démos du kit A se jouent aussi : « Simon », « 1, 2, 3, soleil », « Course » et « Roue de la chance ». Le Dial Button remplace alors le bouton rotatif, le Touch Sensor le bouton carré et le module LED Lights l'anneau.

Avec les kits A et B, neuf démos combinent leurs modules. Avec le Climate Action Kit et le kit B, l'arrosage automatique et la canne vibrante s'ajoutent. Un servomoteur, un ruban de LED ou le relais demandent en plus le [module Power](../power.md) et son chargeur.

Les démos du kit B et du Climate Action Kit ont été essayées avec des modules simulés par une seconde carte. Les essais avec les vrais modules restent à faire : des réglages peuvent encore changer.
