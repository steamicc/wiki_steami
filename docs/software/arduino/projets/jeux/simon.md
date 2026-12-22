---
title: Le jeu de Simon
sidebar_position: 10
description: "Répéter au D-PAD une suite de couleurs qui s'allonge."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets simon -->

# Le jeu de Simon

Un jeu de mémoire : la LED montre une suite de couleurs, à refaire avec le D-PAD. La suite s'allonge à chaque manche réussie, et une erreur fait repartir de zéro.

**Ce qu'on observe** : la console écrit `Simon : regarder la suite de LED, puis la répéter sur le D-PAD.` La LED RGB montre une suite de couleurs, chacune pendant une demi-seconde : chaque couleur correspond à une direction du D-PAD.

| Couleur de la LED | Bouton du D-PAD |
| ----------------- | --------------- |
| rouge             | haut            |
| vert              | bas             |
| bleu              | droite          |
| blanc             | gauche          |

Il faut ensuite refaire la suite avec le D-PAD, un bouton à la fois. Chaque bouton relâché allume sa couleur une demi-seconde. Si toute la suite est juste, la console écrit `Bravo ! Score actuel :` puis le score, sur la ligne suivante, et la manche suivante montre la même suite, plus une direction tirée au hasard. Au premier bouton faux, la console écrit `Perdu ! Score final :` puis le score, et une nouvelle partie commence avec une suite d'une seule couleur. Le jeu ne limite pas le temps de réponse : il attend le bouton suivant aussi longtemps qu'il le faut. Le buzzer n'est pas utilisé.

```cpp file=.external/arduino-steami-sample/examples/mcp23009e/simon/simon.ino

```

**Comment ça marche** : la suite est un tableau de noms de directions, `sequence`, qui grandit d'une direction à chaque manche réussie ; le score compte les manches réussies depuis le début de la partie. `showDirection()` allume la couleur d'une direction pendant 500 ms ; le blanc s'obtient en allumant ensemble les trois canaux rouge, vert et bleu de la LED. Entre deux couleurs de la suite, la LED reste éteinte 200 ms : deux fois la même direction donne deux éclairs bien séparés.

`wait_for_button()` est le cœur du jeu. Elle attend d'abord que tous les boutons soient relâchés, puis lit les quatre boutons toutes les 20 ms jusqu'à en trouver un enfoncé, attend qu'il soit relâché, et seulement alors renvoie sa direction. Un bouton compte ainsi une fois par appui, même gardé enfoncé, et les rebonds du relâchement passent pendant les 500 ms où sa couleur reste allumée. Le programme parcourt les boutons dans l'ordre des broches : si deux boutons sont enfoncés ensemble, droite l'emporte.

**En MicroPython** : [Le jeu de Simon](/docs/software/micropython/projets/jeux/simon) écrit la suite dans la console, sans la LED, et s'arrête à la première erreur.

<EssayerExemple id="mcp23009e/simon" source="sample" />

**Pour comprendre** : [Boutons et D-PAD](/docs/software/arduino/explorer/led-boutons/boutons).
