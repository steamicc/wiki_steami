---
title: Lire les boutons
sidebar_position: 2
description: 'Un duel de réflexes : le premier qui appuie allume sa LED.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Novmicro -->

# Lire les boutons

Appeler l'ascenseur, sonner à une porte, demander l'arrêt du bus, sauter dans un jeu vidéo : chaque fois, un doigt appuie sur un **bouton-poussoir**, et quelque chose se produit. Tant que le doigt appuie, deux contacts se touchent et le courant passe. Quand il lâche, un ressort les sépare.

La STeaMi porte trois de ces boutons sur sa face avant : **A**, **B** et **MENU**. De quoi organiser un duel de réflexes, comme dans un jeu télévisé.

**Matériel** : la carte seule, aucun montage. **Durée** : environ 25 minutes, à deux joueurs et un arbitre.

![La carte STeaMi vue de face : le bouton multidirectionnel à gauche, les trois boutons-poussoirs sous l'écran](/img/software/fiches/bouton.webp)

## Le duel de réflexes

L'arbitre dit « Top ! ». Le premier qui appuie allume sa LED : rouge pour le bouton A, bleue pour le bouton B. L'autre bouton est alors sans effet. Quand les deux boutons sont relâchés, la LED s'éteint et un nouveau tour commence.

```cpp file=.external/arduino-steami-sample/examples/inovmicro/i03-boutons/i03-boutons.ino

```

<EssayerExemple id="inovmicro/i03-boutons" source="sample" />

![La carte STeaMi V1c vue de face, sa LED allumée en rouge](/img/software/fiches/led-rouge.webp)

## Comment ça marche

- **Les objets** : `SteamiButtons` représente les boutons et `SteamiLed` la LED. Dans `setup()`, `boutons.begin()` prépare les boutons.
- **La lecture** : `boutons.isPressed(SteamiButton::A)` vaut `true` si le bouton A est tenu en ce moment, `false` sinon. Même chose pour B.
- **La décision** : le bloc `if` / `else if` / `else if` examine trois cas, dans l'ordre : les deux boutons sont relâchés, A est appuyé, B est appuyé. `!` veut dire « non » et `&&` veut dire « et ».
- **Le drapeau** : `tourLibre` retient si quelqu'un a déjà gagné. Il est déclaré hors de `loop()` pour garder sa valeur d'un tour à l'autre. Le premier appui le passe à `false`, et les deux derniers cas deviennent impossibles.
- **La pause** : `delay(20)` espace les lectures. Si les deux joueurs appuient pendant la même pause, c'est A qui gagne, parce que le croquis le teste en premier.

`isPressed()` dit si le bouton est tenu **en ce moment**. `wasPressed()` dit s'il **a été appuyé** depuis la dernière question : chaque appui ne compte qu'une fois, même si le doigt reste dessus. C'est la fonction à choisir pour compter des appuis.

## À essayer

1. Remplacer `SteamiLed::BLUE` par `SteamiLed::GREEN` : le joueur B gagne en vert.
2. Tester B avant A, en échangeant les deux blocs `else if` : l'avantage change de camp.
3. Changer la pause de 20 pour 1000 : un appui bref passe inaperçu entre deux lectures.

**Défi** : compter les tours gagnés par chaque joueur et écrire le score dans le moniteur série.

## Par les broches

Sans la bibliothèque, chaque bouton est une broche d'entrée. Ce croquis allume la LED en rouge avec A, en vert avec B et en bleu avec MENU, tant que le bouton est appuyé.

Un bouton appuyé relie sa broche à la masse : la lecture donne `LOW`. Il faut donc activer la résistance de tirage interne avec `INPUT_PULLUP`, sinon la broche « flotte » quand le bouton est relâché.

```cpp file=.external/arduino-steami-sample/examples/io/lire-boutons/lire-boutons.ino

```

<EssayerExemple id="io/lire-boutons" source="sample" />

La page [Boutons et D-PAD](/docs/software/arduino/explorer/led-boutons/boutons) présente les sept boutons de la carte, avec les quatre directions.

## Pour comprendre

- [Bouton-poussoir](https://fr.wikipedia.org/wiki/Bouton-poussoir) : les différents types de boutons et leurs usages.
- [Automate fini](https://fr.wikipedia.org/wiki/Automate_fini) : un programme qui passe d'un état à l'autre, comme ici « tour libre » et « tour gagné ». Les ascenseurs et les distributeurs fonctionnent ainsi.

_D'après la fiche [Utiliser des boutons-poussoirs](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i03-boutons) du Wiki@LAB, qui propose aussi un déroulé pour la classe. Projet I-Novmicro #2, adapté de Let's STEAM, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
