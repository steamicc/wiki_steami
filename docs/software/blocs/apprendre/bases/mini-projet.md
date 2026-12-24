---
title: 'Mini-projet : rouge ou bleu ?'
sidebar_position: 14
description: 'Un petit jeu de hasard qui réunit les notions principales.'
---

<!-- cspell:ignore Novmicro -->

# Mini-projet : rouge ou bleu ?

Les pages précédentes montrent une notion à la fois. Celui-ci en mélange plusieurs, dans un jeu de pile ou face avec des couleurs.

A parie sur le rouge, B sur le bleu. La LED montre ce choix, puis la couleur tirée au sort. La console écrit « Gagné ! » si les deux couleurs sont les mêmes.

![Deux vues du bas de la carte simulée : bouton A appuyé, LED rouge ; bouton B appuyé, LED bleue](/img/software/fiches/duel-rouge-bleu.webp)

<Blocs sample="inovmicro/t06-bases-micropython" alt="Programme en blocs : au démarrage, essayer de répéter tant que vrai : écrire Rouge (A) ou bleu (B) ? dans la console, attendre un appui jusqu'à ce que ce soit A ou B, affecter à choix rouge ou bleu, montrer ce choix 500 millisecondes, attendre, tirer au sort tirage entre rouge et bleu, montrer ce tirage 1000 millisecondes, écrire Gagné ! si choix = tirage, sinon Perdu ! ; dans tous les cas, éteindre toutes les LED ; définir montrer avec couleur et duree_ms : allumer la LED rouge ou bleue, attendre, éteindre" />

| Notion                                                                | Dans le programme                                                      |
| --------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| [Les variables](/docs/software/blocs/apprendre/bases/variables)       | `choix` et `tirage` gardent les deux couleurs jusqu'à la comparaison   |
| [Le hasard](/docs/software/blocs/apprendre/bases/hasard)              | **entier aléatoire entre 1 et 2** décide de la couleur                 |
| [Si, sinon](/docs/software/blocs/apprendre/bases/conditions)          | **si choix = tirage** choisit entre « Gagné ! » et « Perdu ! »         |
| [Répéter tant que](/docs/software/blocs/apprendre/bases/boucle-while) | **répéter tant que vrai** enchaîne les manches sans fin                |
| [Les fonctions](/docs/software/blocs/apprendre/bases/fonctions)       | `montrer` allume la LED, avec deux paramètres : la couleur et la durée |

**dans tous les cas** éteint la LED quand le programme s'arrête, même au milieu d'une manche.

**Défi** : compter les victoires et écrire le score après chaque manche.

<details>
<summary>Une solution</summary>

Affecter 0 à deux variables, `victoires` et `manches`, tout en haut de **Au démarrage**, avant **essayer**. Dans la boucle, ajouter 1 à `manches` à chaque tour, et 1 à `victoires` sous « Gagné ! ». Écrire ensuite les deux nombres avec **créer le texte**.

</details>

_D'après la fiche [Découvrir les bases de MicroPython](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/t06-bases-micropython) du Wiki@LAB. Projet I-Novmicro #2, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._

**La suite** : [Mesurer avec les capteurs](/docs/software/blocs/apprendre/mesurer), ou un premier [petit jeu](/docs/software/blocs/projets/jeux).
