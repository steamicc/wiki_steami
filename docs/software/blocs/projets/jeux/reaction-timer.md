---
title: 'Un chronomètre de réaction'
sidebar_position: 8
description: "Appuyer le plus vite possible quand GO ! s'affiche."
---

# Un chronomètre de réaction

Attendre « GO ! », puis appuyer sur A le plus vite possible. Le délai change à chaque manche : impossible de deviner. Appuyer trop tôt fait perdre la manche. Après cinq manches, l'écran donne le meilleur temps.

![Écran rond de la carte : Temps, puis 205 ms](/img/software/blocs/ecrans/reaction.webp)

<Blocs sample="mcp23009e/reaction-timer" alt="Programme en blocs : au démarrage, affecter à temps une liste vide ; compter avec manche de 1 à 6 par pas de 1 : afficher Manche et Attendre..., attendre un nombre aléatoire de millisecondes entre 1000 et 5000 ; si le bouton A a été appuyé, afficher Trop tôt !, sinon afficher GO !, noter l'heure, répéter jusqu'à ce que A soit appuyé, affecter à reaction les millisecondes écoulées, l'ajouter à temps, l'écrire et l'afficher ; attendre 1500 millisecondes ; à la fin, afficher le minimum de la liste, ou Aucun temps si elle est vide ; définir afficher avec titre et texte" />

Pendant l'attente, le programme ne regarde pas le bouton. **a été appuyé** retrouve quand même un appui fait trop tôt.

La variable `oublier` ne sert pas à la suite : lire le bouton à la fin d'une manche efface un appui en trop, qui compterait pour la suivante.

**compter avec manche de 1 à 6** s'arrête avant 6 : il y a bien cinq manches.

**Défi** : afficher aussi la moyenne des temps, dans la console.

<details>
<summary>Une solution</summary>

À la fin, sous **écrire dans la console** « Meilleur », ajouter un bloc qui écrit **somme de la liste temps ÷ longueur de temps**, arrondie.

</details>

**Différence avec MicroPython** : le programme en texte lit la croix par interruption et écrit dans la console. Voir la page [en MicroPython](/docs/software/micropython/projets/jeux/reaction-timer).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/blocs/explorer/led-boutons/boutons).
