---
title: Lire les boutons
sidebar_position: 2
description: 'Un duel de réflexes : le premier qui appuie allume sa LED.'
---

<!-- cspell:ignore Novmicro -->

# Lire les boutons

Appeler l'ascenseur, sonner à une porte, demander l'arrêt du bus, sauter dans un jeu vidéo : chaque fois, un doigt appuie sur un **bouton-poussoir**, et quelque chose se produit. Tant que le doigt appuie, deux contacts se touchent et le courant passe. Quand il lâche, un ressort les sépare.

La STeaMi porte trois de ces boutons sur sa face avant : **A**, **B** et **MENU**. De quoi organiser un duel de réflexes, comme dans un jeu télévisé.

**Matériel** : la carte seule, aucun montage. **Durée** : environ 25 minutes, à deux joueurs et un arbitre.

![La carte STeaMi vue de face : le bouton multidirectionnel à gauche, les trois boutons-poussoirs sous l'écran](/img/software/fiches/bouton.webp)

## Le duel de réflexes

L'arbitre dit « Top ! ». Le premier qui appuie allume sa LED : rouge pour le bouton A, bleue pour le bouton B. L'autre bouton est alors sans effet. Quand les deux boutons sont relâchés, la LED s'éteint et un nouveau tour commence.

<Blocs sample="inovmicro/i03-boutons" alt="Une boucle « répéter indéfiniment » range l'état des boutons A et B dans deux variables, puis un bloc « si / sinon si » éteint les LED quand les deux boutons sont relâchés, ou allume la LED rouge ou bleue du premier bouton appuyé si le tour est libre. Une pause de 20 millisecondes termine chaque tour de boucle." />

![Deux vues du bas de la carte simulée : bouton A appuyé, LED rouge ; bouton B appuyé, LED bleue](/img/software/fiches/duel-rouge-bleu.webp)

## Comment ça marche

- **Deux variables**, `a_actif` et `b_actif`, reçoivent l'état des boutons. Le bloc **le bouton … est appuyé** est vrai si le bouton est tenu en ce moment.
- **Le bloc si / sinon si** examine trois cas, dans l'ordre : les deux boutons sont relâchés, A est appuyé, B est appuyé.
- **Le drapeau** : la variable `tour_libre` retient si quelqu'un a déjà gagné. Le premier appui la passe à faux, et les deux derniers cas deviennent impossibles. Elle revient à vrai quand les deux boutons sont relâchés.
- **La pause de 20 millisecondes** espace les lectures. Si les deux joueurs appuient pendant la même pause, c'est A qui gagne, parce que le programme le teste en premier.

Le menu du bloc de bouton propose aussi **a été appuyé** : ce choix est vrai une seule fois par appui, même si le doigt reste dessus. C'est celui à prendre pour compter des appuis.

## À essayer

1. Choisir le vert pour le joueur B, dans le bloc qui allume la LED et dans celui qui l'éteint.
2. Tester B avant A, en échangeant les deux cas : l'avantage change de camp.
3. Mettre 1000 au lieu de 20 dans la pause : un appui bref passe inaperçu entre deux lectures.

**Défi** : compter les tours gagnés par chaque joueur et écrire le score dans la console.

## Une couleur par bouton

Ce programme plus court n'a pas de drapeau. Le bouton A allume la LED en rouge, B en vert et MENU en bleu, tant qu'il est appuyé. Sinon, la couleur s'éteint. Plusieurs boutons tenus ensemble mélangent leurs couleurs.

<Blocs sample="io/lire-boutons" alt="Programme en blocs : répéter indéfiniment, si le bouton A est appuyé alors allumer la LED rouge sinon éteindre la LED rouge ; la même chose avec le bouton B et la LED verte, puis avec le bouton Menu et la LED bleue" />

La page [Boutons et D-PAD](/docs/software/blocs/explorer/led-boutons/boutons) présente les sept boutons de la carte, avec les quatre directions.

## Pour comprendre

- [Bouton-poussoir](https://fr.wikipedia.org/wiki/Bouton-poussoir) : les différents types de boutons et leurs usages.
- [Automate fini](https://fr.wikipedia.org/wiki/Automate_fini) : un programme qui passe d'un état à l'autre, comme ici « tour libre » et « tour gagné ». Les ascenseurs et les distributeurs fonctionnent ainsi.

**Pour la classe, avec MakeCode** : la fiche [Utiliser des boutons-poussoirs](https://wiki.labaixbidouille.com/ressources/lets-steam/r1as03-boutons) du projet Let's STEAM, avec un jeu de questions-réponses. Elle contient des notes pour l'enseignant, les corrigés et une version à imprimer.

_D'après la fiche [Utiliser des boutons-poussoirs](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i03-boutons) du Wiki@LAB, qui propose aussi un déroulé pour la classe. Projet I-Novmicro #2, adapté de Let's STEAM, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._

**La suite** : [Jouer un son](/docs/software/blocs/apprendre/premiers-programmes/son)
