---
title: "L'écran et ses maquettes"
sidebar_position: 5
description: "Comparer ce que dessine chaque widget de l'écran avec la maquette dont il part."
---

<!-- cspell:ignore ecran Ecran -->

import TOCInline from '@theme/TOCInline';
import EcranMaquette, { TableauMaquettes } from '@site/src/components/EcranMaquette';

# L'écran et ses maquettes

Chaque widget de `steami_screen` part d'une maquette, dessinée avant le code. Cette page montre côte à côte la maquette et ce que la bibliothèque dessine, avec leur ressemblance en pourcentage. Les images des écrans sont produites par la bibliothèque elle-même, puis agrandies : ce ne sont pas des photos.

<TOCInline toc={toc} maxHeadingLevel={2} />

## Vue d'ensemble

<TableauMaquettes />

## Lire la ressemblance

La ressemblance est la part de lumière que la maquette et l'écran ont en commun, au même endroit et de la même couleur : 100 % pour deux images identiques, 0 % si rien ne se recouvre. Les deux images sont d'abord un peu floutées, pour comparer la place et la taille des éléments plutôt que le détail des lettres.

- **Manque à l'écran** : ce que la maquette montre et que l'écran n'a pas, ou a en plus petit.
- **En plus à l'écran** : ce que l'écran ajoute, ou dessine en plus grand.

Un écran fait surtout de texte n'atteint pas 100 % : les lettres de la carte sont faites de pixels, celles de la maquette viennent d'une police d'ordinateur, de forme et de largeur différentes. Un pourcentage se compare donc à celui du même écran dans une version précédente, pas à celui d'un autre widget.

À chaque modification de la bibliothèque, ces mesures sont refaites : un écran qui change est signalé, puis corrigé ou accepté. Les maquettes et la mesure sont dans le dossier [tests/mockups](https://github.com/steamicc/micropython-steami-lib/tree/main/tests/mockups) de la bibliothèque.

## Titre et valeur {#valeur}

`title()`, `value()` et `subtitle()` : voir [Titre, valeur et barre](../explorer/ecran/widgets/titre-valeur-barre.md).

<EcranMaquette nom="01_temperature" description="Temperature en titre, 23.5 °C au centre et BME280 en bas" />

## Barre {#barre}

`bar()` sous une valeur : voir [Titre, valeur et barre](../explorer/ecran/widgets/titre-valeur-barre.md).

<EcranMaquette nom="02_battery" description="Battery en titre, 72 % au centre, une barre verte remplie aux trois quarts, 3842 mV et BQ27441 en bas" />

## Deux valeurs {#deux-valeurs}

`value()` avec `at="W"` puis `at="E"` : voir [Deux valeurs côte à côte](../explorer/ecran/widgets/titre-valeur-barre.md#deux-valeurs-côte-à-côte).

<EcranMaquette nom="03_comfort_dual" description="Comfort en titre, 23.5 °C à gauche d'un trait, 45 % à droite et Comfortable en bas" />

## Jauge {#jauge}

`gauge()` avec une valeur au centre : voir [Jauge](../explorer/ecran/widgets/jauge.md).

<EcranMaquette nom="04_circular_gauge" description="un anneau rempli aux deux tiers, Distance en titre et 342 mm au centre" />

## Graphe {#graphe}

`graph()` : voir [Graphe](../explorer/ecran/widgets/graphe.md).

<EcranMaquette nom="05_scrolling_graph" description="une courbe de distance qui monte, dans un cadre, avec la dernière valeur au-dessus" />

## Menu {#menu}

`menu()` : voir [Menu](../explorer/ecran/widgets/menu.md).

<EcranMaquette nom="06_dpad_menu" description="Menu en titre et une liste de capteurs, la ligne Distance surlignée" />

## Boussole {#boussole}

`compass()` : voir [Boussole](../explorer/ecran/widgets/boussole.md).

<EcranMaquette nom="07_compass" description="une rose des vents, l'aiguille vers le nord" />

## Montre {#montre}

`watch()` : voir [Montre](../explorer/ecran/widgets/montre.md).

<EcranMaquette nom="09_watch" description="un cadran à aiguilles qui marque 10 h 10" />

## Visages {#visages}

`face()` : voir [Visages](../explorer/ecran/widgets/visages.md), avec les autres dessins, qui n'ont pas de maquette.

### Avec un titre {#visage-titre}

`compact=True` laisse la place au titre et au sous-titre.

<EcranMaquette nom="08_smiley_reactive" description="Mood en titre, un visage content et HAPPY en vert" />

### Content {#content}

`face("happy")`

<EcranMaquette nom="08_smiley_happy" description="un visage souriant" />

### Triste {#triste}

`face("sad")`

<EcranMaquette nom="08_smiley_sad" description="un visage triste" />

### Surpris {#surpris}

`face("surprised")`

<EcranMaquette nom="08_smiley_surprised" description="un visage surpris, bouche ronde" />

### Fâché {#fache}

`face("angry")`

<EcranMaquette nom="08_smiley_angry" description="un visage en colère, sourcils froncés" />

### Endormi {#endormi}

`face("sleeping")`

<EcranMaquette nom="08_smiley_sleeping" description="un visage endormi" />

### Amoureux {#amoureux}

`face("love")`

<EcranMaquette nom="08_smiley_love" description="un visage aux yeux en cœur" />

## Voir aussi

- [Combiner les widgets](../explorer/ecran/widgets/index.md#combiner-les-widgets), pour composer un écran.
- [Mettre en page avec SteamiScreen](../../arduino/explorer/ecran/widgets/index.md), les mêmes widgets en Arduino.
