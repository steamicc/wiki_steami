---
title: Modules Jacdac
sidebar_position: 2
description: "Voir sur l'écran de la carte STeaMi tous les modules Jacdac branchés, sans programmer : un fichier prêt à copier, ou un seul bloc dans MakeCode."
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore Jacdac jacdac KittenBot -->

# Voir ses modules Jacdac sur l'écran

Un bouton, un capteur de lumière, un servomoteur : les modules Jacdac se branchent sur la carte sans soudure. Pour les découvrir, un programme tout prêt les reconnaît et les montre sur l'écran, **sans rien programmer**.

![Trois écrans de la carte : la lumière à 95 % avec un cadran jaune ; la liste des modules, où la lumière est choisie ; la page de la LED, rouge, où A change la couleur et B éteint](/img/software/makecode/jacdac-ecrans.webp)

<TOCInline toc={toc} />

## Mettre le programme sur la carte

:::warning[MicroPython est remplacé]

Le programme prend la place de MicroPython et les fichiers enregistrés sur la carte sont effacés. Les copier d'abord sur l'ordinateur s'ils doivent servir. MicroPython se réinstalle ensuite : voir [Revenir à MicroPython](../../demarrer/makecode.md#revenir-micropython).

:::

1. Télécharger <a href="/blocs/makecode/pret/steami-explorer-les-modules-jacdac.hex" download>le programme (fichier .hex, 1 Mo)</a>.
2. Brancher la carte à l'ordinateur : le lecteur **STEAMI** apparaît.
3. Glisser le fichier sur ce lecteur, puis attendre qu'il disparaisse et revienne.

L'écran affiche **Brancher un module**. Le programme reste sur la carte et repart à chaque mise sous tension, même sans ordinateur.

## Brancher les modules

Relier un module au [connecteur Jacdac](/docs/hardware/main-components/connectors/jacdac) de la carte avec un câble du kit : sa page s'affiche. Un deuxième module se branche sur le premier, ou sur l'autre connecteur, et sa page s'ajoute. Pour acheter des modules, voir [Où se procurer le matériel](/docs/hardware/ou-se-procurer#modules-jacdac).

**Brancher peu de modules à la fois** : le connecteur leur fournit peu de courant. Les servomoteurs, les relais et les rubans de LED demandent une [alimentation à part](../../../micropython/parcours/jacdac/index.md#alimentation).

## Se servir des boutons de la carte

| Bouton  | Effet                                                                          |
| ------- | ------------------------------------------------------------------------------ |
| flèches | passer d'un module à l'autre                                                   |
| MENU    | ouvrir la liste des modules et de leurs valeurs ; les flèches y choisissent    |
| A et B  | commander le module affiché, si c'est une LED, un servomoteur, un relais, etc. |

Quand une mesure change beaucoup, sa page vient toute seule devant. Un bouton Jacdac joue une note, différente pour chaque bouton.

## Ce que montre chaque module

| Module                                            | Sur l'écran                                                                       |
| ------------------------------------------------- | --------------------------------------------------------------------------------- |
| bouton                                            | relâché ou appuyé                                                                 |
| lumière, potentiomètre, aimant, humidité du sol   | un pourcentage et son cadran                                                      |
| bouton rotatif                                    | le nombre de crans                                                                |
| température, humidité, distance, accélération, pH | la mesure et son unité                                                            |
| LED, ruban de LED                                 | **A** change la couleur, **B** éteint                                             |
| servomoteur                                       | **A** tourne vers un bout, le milieu, puis l'autre bout ; **B** relâche le moteur |
| relais                                            | **A** ferme le contact, **B** l'ouvre                                             |
| vibreur, buzzer                                   | **A** fait vibrer ou joue une note                                                |

Un module d'alimentation n'a pas de page : il ne mesure rien.

## À essayer

1. Brancher un capteur de lumière, puis le couvrir avec la main. Quelle est la plus petite valeur ? Et près d'une fenêtre ?
2. Brancher plusieurs boutons et jouer une mélodie.
3. Trouver, sans lire son nom, ce que mesure un module inconnu : le faire bouger, le chauffer avec les doigts, en approcher un aimant.

## Modifier le programme

Dans MakeCode, il tient en un seul bloc :

![Le bloc « montrer les modules Jacdac sur l'écran » dans le bloc « au démarrage »](/img/software/makecode/jacdac-bloc.webp)

1. Ouvrir [makecode.steami.cc](https://makecode.steami.cc/?lang=fr).
2. Sur la page d'accueil, cliquer sur l'exemple **Explorer les modules Jacdac**.

Pour lire un seul module dans son propre programme, ajouter plutôt l'[extension de ce module](../../outils/makecode/extensions.md).

## Voir aussi

- [Tableau de bord Jacdac](/docs/software/preparer/tableau-de-bord-jacdac) : les modules branchés et leurs valeurs en direct, sur l'ordinateur.
- [Les extensions de MakeCode](../../outils/makecode/extensions.md) : les blocs de chaque module.
- [Télécharger sur la carte](../../outils/makecode/telecharger.md) : l'envoi par USB et le fichier `.hex`.
- La même famille de modules [en MicroPython](../../../micropython/parcours/jacdac/index.md) et [en Arduino](../../../arduino/parcours/jacdac/index.md).
