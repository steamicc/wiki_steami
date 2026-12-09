---
title: LED
sidebar_position: 6
description: "Deux petits programmes en blocs qui pilotent les LED de la carte STeaMi : les allumer une fois, puis les faire clignoter avec l'écran."
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore activites -->

# LED

Deux petits programmes sans capteur, qui pilotent les trois LED de la carte avec les [blocs LED](../io#leds). Ils existent aussi [en MicroPython](../../micropython/activites/led-et-servomoteur), où une troisième activité fait balayer un servomoteur branché sur le connecteur edge, sans équivalent en blocs.

:::note Avant de commencer

- Aucun montage : les LED sont sur la carte.
- Le programme téléversé reste sur la carte et repart à chaque démarrage, même loin de l'ordinateur, sur batterie (voir [Ce que fait Téléverser](../outils/fonctionnement#ce-que-fait-téléverser)).

:::

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Allumer les LED une fois {#led-basic-toggle}

Le programme allume les trois LED de la carte l'une après l'autre, une seule fois : bleue, rouge puis verte, une demi-seconde chacune. Les trois LED sont éteintes à la fin, même si le programme est interrompu. Pour revoir la séquence, relancer le programme, ou appuyer sur RESET quand il est installé sur la carte.

**Matériel** : une carte.

<Blocs sample="activites/led-basic-toggle" alt="Programme en blocs : DUREE_S vaut 0,5 ; une fonction allumer qui allume la LED de la couleur donnée, attend DUREE_S secondes, puis éteint cette LED ; essayer : allumer la LED bleue, allumer la LED rouge, allumer la LED verte ; finalement : éteindre les trois LED" />

Les LED bleue, rouge et verte s'allument chacune une demi-seconde, puis tout reste éteint. Rien ne s'affiche à l'écran ni dans la console.

Les blocs désignent les LED par leur couleur : en MicroPython, `pyb.LED(1)` est la rouge, alors qu'en Arduino `LED1` est la bleue, et la couleur évite la confusion (voir [LEDs](../io#leds)).

**Différences avec MicroPython** : le programme est le même. Voir [Allumer les LED une fois en MicroPython](../../micropython/activites/led-et-servomoteur#led-basic-toggle).

## Faire clignoter les LED {#led-blink}

Le programme fait clignoter en boucle chaque LED seule (rouge, verte, bleue), puis chaque paire (rouge et verte, rouge et bleue, verte et bleue), puis les trois ensemble. Chaque étape dure une seconde : une demi-seconde allumée, une demi-seconde éteinte.

**Matériel** : une carte.

<Blocs sample="activites/led-blink" alt="Programme en blocs : deux fonctions, afficher qui efface l'écran, dessine le titre LED Allumée(s) et le sous-titre d'une ligne, et afficher_deux qui dessine le même titre et un sous-titre de deux lignes, puis actualise l'écran ; répéter indéfiniment, sept étapes écrites l'une après l'autre : afficher - LED Rouge, allumer la LED rouge, attendre 500 millisecondes, l'éteindre, attendre 500 millisecondes ; de même pour la verte et la bleue ; puis afficher_deux avec les paires rouge et verte, rouge et bleue, verte et bleue en allumant et éteignant les deux LED ; enfin afficher Toutes les LEDs avec les trois LED allumées puis éteintes" />

L'écran affiche « LED Allumée(s) » et, en dessous, la ou les couleurs allumées (« - LED Rouge »…, puis « Toutes les LEDs »). Sur une V1a ou une V1b, « Allumée » s'affiche sans accent.

**Différences avec MicroPython** : les blocs n'ont pas de tableaux de couleurs : les sept étapes sont écrites l'une après l'autre. Le texte est placé par le bloc **sous-titre**, une ligne par couleur, au lieu d'être centré ligne par ligne. Il n'y a pas de bloc pour éteindre les LED à l'arrêt : après une interruption, la LED qui était allumée reste allumée. Voir [Faire clignoter les LED en MicroPython](../../micropython/activites/led-et-servomoteur#led-blink).

## Voir aussi

- Les mêmes activités [en MicroPython](../../micropython/activites/led-et-servomoteur), avec le balayage d'un servomoteur, et [en Arduino](../../arduino/activites/led-et-servomoteur).
- [Entrées et sorties](../io#leds) : les blocs LED, un par un.
- [Premiers programmes](../premiers-programmes#faire-clignoter-la-led-rgb) : faire clignoter la LED RGB.
