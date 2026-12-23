---
title: 'Le jeu de Simon'
sidebar_position: 7
description: 'Retenir une suite de directions de plus en plus longue.'
---

<!-- cspell:ignore duree -->

# Le jeu de Simon

La carte montre une direction et joue sa note. La refaire avec la croix. À chaque manche, la suite s'allonge d'une direction, jusqu'à la première erreur.

![Écran rond de la carte : Simon, À toi !](/img/software/blocs/ecrans/simon.webp)

<Blocs sample="mcp23009e/simon" alt="Programme en blocs : au démarrage, affecter à sequence une liste vide et à reussi la valeur vrai ; répéter tant que reussi : dire Regarder, ajouter à sequence un élément aléatoire entre UP, DOWN, LEFT et RIGHT, montrer chaque direction de la liste ; dire À toi !, puis pour chaque direction attendre un appui : s'il est juste, montrer la direction, sinon affecter à reussi la valeur faux ; à la fin, écrire le score, jouer un son grave et dire Perdu avec le score ; définir montrer avec direction et duree : écrire la direction du bon côté de l'écran et jouer sa note ; définir dire avec titre et texte" />

La liste `sequence` garde toute la suite. **pour chaque élément direction dans la liste** la parcourt deux fois : une pour la montrer, une pour la vérifier.

Le score vaut **longueur de sequence − 1** : la dernière manche, ratée, ne compte pas.

**Défi** : montrer les directions deux fois plus vite.

<details>
<summary>Une solution</summary>

Dans la première boucle **pour chaque élément**, remplacer 500 par 250 dans **montrer avec direction, duree**.

</details>

**Différence avec MicroPython** : le programme en texte écrit la suite dans la console, sans son. Voir la page [en MicroPython](/docs/software/micropython/projets/jeux/simon).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/blocs/explorer/led-boutons/boutons).
