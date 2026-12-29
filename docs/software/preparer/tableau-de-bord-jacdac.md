---
title: Tableau de bord Jacdac
sidebar_position: 7
description: 'Voir en direct dans le navigateur les modules Jacdac branchés sur la carte STeaMi et leurs valeurs, pour les découvrir ou vérifier un branchement.'
---

<!-- cspell:ignore jacdac -->

# Tableau de bord Jacdac

Un module branché ne répond pas ? Un capteur donne une valeur étrange ? Ce tableau montre les modules Jacdac branchés sur la carte et leurs valeurs, **pendant que son programme tourne**.

<TableauJacdac />

## Mode d'emploi

1. Brancher la carte à l'ordinateur, avec ses [modules Jacdac](/docs/hardware/main-components/connectors/jacdac).
2. Dans Chrome ou Edge, cliquer sur **Connecter la carte**, puis la choisir dans la fenêtre du navigateur.
3. Bouger un curseur, couvrir un capteur de lumière : le dessin du module bouge et sa valeur change.
4. Choisir **Courbes** pour voir les trente dernières secondes de chaque mesure.

Chaque module a sa fiche. En bas, « module 1a2b » donne le début de son identifiant : il distingue deux modules du même type.

## Quel programme sur la carte ? {#programme}

Le tableau lit ce que la carte et les modules se disent. Il faut donc un programme qui parle aux modules :

| Programme de la carte                                                                            | Ce que montre le tableau                                        |
| ------------------------------------------------------------------------------------------------ | --------------------------------------------------------------- |
| [Le programme universel](../blocs/parcours/jacdac/index.md)                                      | tous les modules ; les valeurs des capteurs, sans rien écrire   |
| Un programme [MicroPython](../micropython/parcours/jacdac/index.md) qui importe `jacdac`         | tous les modules ; les valeurs de ceux que le programme utilise |
| Un programme [MakeCode](../blocs/outils/makecode/extensions.md) qui utilise une extension Jacdac | tous les modules ; les valeurs de ceux que le programme utilise |
| Un croquis [Arduino](../arduino/parcours/jacdac/index.md) qui utilise un module Jacdac           | tous les modules ; les valeurs de ceux que le programme utilise |

En MicroPython, le firmware v0.93.0 ou plus récent est nécessaire. La page [Installation du firmware](../micropython/demarrer/installation.md) dit comment le mettre à jour. En Arduino, il faut la bibliothèque STeaMi v0.107.0 ou plus récente. Le gestionnaire de bibliothèques, où elle [s'installe](../arduino/demarrer/installation.md#installer-la-bibliothèque-steami), propose aussi sa mise à jour ; téléverser ensuite de nouveau le croquis.

Avec un Codespace, inutile de changer de page : [la page Téléverser](../arduino/outils/codespace/televerser.md#modules-jacdac) a le même tableau.

Une valeur change quand le programme la lit : pendant une longue pause (`delay()` ou `sleep()`), elle attend la lecture suivante.

Sans programme qui parle aux modules, le tableau propose d'installer le programme universel.

![Huit modules avec le programme universel : l'accéléromètre donne x 0,01 g, y -0,15 g et z -0,96 g, un capteur donne 18,3 °C et 42 % d'humidité ; le vibreur, le ruban de LED, les deux servomoteurs, le relais et les deux modules d'alimentation portent « non utilisé par le programme »](/img/software/tableau-jacdac-universel.webp)

Avec ce programme, les capteurs donnent leurs valeurs. Un moteur, des LED ou un relais restent « non utilisés » jusqu'au premier appui sur le **bouton A** de la carte, quand leur page est à l'écran.

:::warning[MicroPython est remplacé]

Le programme universel prend la place de MicroPython et efface les fichiers enregistrés sur la carte. Les copier d'abord sur l'ordinateur s'ils doivent servir. MicroPython se réinstalle ensuite : voir [Revenir à MicroPython](../blocs/demarrer/makecode.md#revenir-micropython).

:::

## Lire le tableau

### Les dessins {#dessins}

Chaque type de module a son dessin, qui suit la valeur : le bras du servomoteur tourne, la touche s'enfonce, la goutte se remplit.

![Six modules en dessins : un anneau de LED de huit couleurs, un potentiomètre, un bouton dont le dernier événement est un appui, un thermomètre et une goutte pour la température et l'humidité, un soleil pour la lumière, deux servomoteurs dont un seul est utilisé, l'autre est gris](/img/software/tableau-jacdac.webp)

### Les courbes {#courbes}

Le sélecteur **Dessins / Courbes** apparaît dès qu'un module est branché. Une courbe avance de droite à gauche : à droite, l'instant présent ; à gauche, il y a trente secondes. Son échelle est écrite sous la valeur.

![Les mêmes modules en courbes : le potentiomètre monte et descend, le bouton fait un créneau à chaque appui, la lumière chute quand le capteur est couvert ; l'anneau de LED montre ses huit couleurs](/img/software/tableau-jacdac-courbes.webp)

Les courbes se remplissent aussi pendant que les dessins sont affichés. Un module sans mesure, comme un vibreur ou un module d'alimentation, garde seulement son texte.

### Ce que disent les fiches {#fiches}

| Ce qui s'affiche                                        | Ce que cela veut dire                                                                                                                  |
| ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| une valeur                                              | la dernière que le programme a lue, ou demandée au module                                                                              |
| un dessin gris, non utilisé par le programme            | le module répond, mais le programme ne lui demande rien                                                                                |
| Dernier événement                                       | ce que le module a signalé de lui-même : un appui, une secousse                                                                        |
| un module qui disparaît                                 | il ne répond plus : vérifier son câble, ou débrancher d'autres modules si le courant manque                                            |
| Le programme ne lit plus les modules depuis 10 secondes | le programme a été arrêté, par exemple avec Ctrl-C, ou il attend longtemps entre deux lectures ; les valeurs sont les dernières reçues |
| Le programme de la carte ne parle plus aux modules      | le programme est arrêté ou en attente ; les valeurs sont les dernières reçues                                                          |

Le tableau ne commande rien : pour allumer une LED ou tourner un servomoteur, c'est le programme qui décide.

## Voir aussi

- [Voir ses modules Jacdac sur l'écran](../blocs/parcours/jacdac/index.md) : le programme universel, avec les boutons de la carte.
- [Le connecteur Jacdac](/docs/hardware/main-components/connectors/jacdac) : sa place sur la carte et son brochage.
- [Dépannage](./depannage.md) : la carte n'apparaît pas dans la fenêtre du navigateur.
