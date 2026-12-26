---
title: LEDs
sidebar_position: 1
description: Allumer, éteindre et faire clignoter les LED de la carte STeaMi avec les blocs.
---

import TOCInline from '@theme/TOCInline';

![Trois projecteurs, rouge, vert et bleu, se mélangent au-dessus d'un personnage émerveillé](/img/software/explorer/leds-banniere.webp)

<TOCInline toc={toc} />

<Blocs sample="io/led" alt="Programme en blocs : répéter indéfiniment, allumer la LED bleue, attendre 500 millisecondes, éteindre la LED bleue, attendre 500 millisecondes" />

## Essayer

[![La LED RGB, sous l'écran, et ses mélanges : rouge et vert donnent du jaune, vert et bleu du cyan, rouge et bleu du magenta, les trois du blanc](/img/diagrams/commandes-leds.svg)](pathname:///img/diagrams/commandes-leds.svg)

1. Lancer le programme. La LED, sous l'écran, clignote en bleu : 500 ms allumée, 500 ms éteinte. Elle est très lumineuse : ne pas la regarder de près.
2. Choisir le rouge dans les deux blocs de LED, puis relancer : la LED clignote en rouge.
3. Ajouter un bloc qui allume la LED verte sous celui qui allume la rouge, et un bloc qui éteint la verte sous celui qui éteint la rouge : la LED clignote en jaune, le mélange du rouge et du vert.
4. Pour voir les sept couleurs du schéma, lancer le programme de [Faire clignoter les LED](#led-blink) : l'écran écrit la ou les couleurs allumées.

## Comment ça marche

Le bloc **[LED] allumer la LED …** a les choix **allumer**, **éteindre** et **inverser**, et une couleur : rouge, vert ou bleu. **[LED] éteindre toutes les LED** éteint les trois à la fois.

## Avec les broches

La LED RGB et la LED bleue du Bluetooth se pilotent aussi par leurs broches du microcontrôleur, sans bloc : voir [Avec les broches](/docs/software/micropython/explorer/led-boutons/leds#avec-les-broches).

## Allumer les LED une fois {#led-basic-toggle}

Le programme allume les trois LED de la carte l'une après l'autre, une seule fois : bleue, rouge puis verte, une demi-seconde chacune. Les trois LED sont éteintes à la fin, même si le programme est interrompu. Pour revoir la séquence, relancer le programme, ou appuyer sur RESET quand il est installé sur la carte.

**Matériel** : une carte.

<Blocs sample="activites/led-basic-toggle" alt="Programme en blocs : DUREE_S vaut 0,5 ; une fonction allumer qui allume la LED de la couleur donnée, attend DUREE_S secondes, puis éteint cette LED ; essayer : allumer la LED bleue, allumer la LED rouge, allumer la LED verte ; finalement : éteindre les trois LED" />

Les LED bleue, rouge et verte s'allument chacune une demi-seconde, puis tout reste éteint. Rien ne s'affiche à l'écran ni dans la console.

Les blocs désignent les LED par leur couleur : en MicroPython, `pyb.LED(1)` est la rouge, alors qu'en Arduino `LED1` est la bleue, et la couleur évite la confusion.

**Différences avec MicroPython** : le programme est le même. Voir [Allumer les LED une fois en MicroPython](/docs/software/micropython/explorer/led-boutons/leds#led-basic-toggle).

## Faire clignoter les LED {#led-blink}

Le programme fait clignoter en boucle chaque LED seule (rouge, verte, bleue), puis chaque paire (rouge et verte, rouge et bleue, verte et bleue), puis les trois ensemble. Chaque étape dure une seconde : une demi-seconde allumée, une demi-seconde éteinte.

**Matériel** : une carte.

<Blocs sample="activites/led-blink" alt="Programme en blocs : deux fonctions, afficher qui efface l'écran, affiche le titre LED Allumée(s) et le sous-titre d'une ligne, et afficher_deux qui affiche le même titre et un sous-titre de deux lignes, puis actualise l'écran ; répéter indéfiniment, sept étapes écrites l'une après l'autre : afficher - LED Rouge, allumer la LED rouge, attendre 500 millisecondes, l'éteindre, attendre 500 millisecondes ; de même pour la verte et la bleue ; puis afficher_deux avec les paires rouge et verte, rouge et bleue, verte et bleue en allumant et éteignant les deux LED ; enfin afficher Toutes les LEDs avec les trois LED allumées puis éteintes" />

L'écran affiche « LED Allumée(s) » et, en dessous, la ou les couleurs allumées (« - LED Rouge »…, puis « Toutes les LEDs »). Sur une V1a ou une V1b, « Allumée » s'affiche sans accent.

**Différences avec MicroPython** : les blocs n'ont pas de tableaux de couleurs : les sept étapes sont écrites l'une après l'autre. Le texte est placé par le bloc **[Écran] afficher le sous-titre …**, une ligne par couleur, au lieu d'être centré ligne par ligne. Il n'y a pas de bloc pour éteindre les LED à l'arrêt : après une interruption, la LED qui était allumée reste allumée. Voir [Faire clignoter les LED en MicroPython](/docs/software/micropython/explorer/led-boutons/leds#led-blink).

<a id="pwm-servo-sweep"></a>Le balayage d'un servomoteur est sur la page [Servomoteur](/docs/software/blocs/apprendre/montages/servomoteur#pwm-servo-sweep).
