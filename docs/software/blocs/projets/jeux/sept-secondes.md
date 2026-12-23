---
title: Sept secondes, pile
sidebar_position: 3
description: 'Arrêter le chronomètre à sept secondes, sans le voir.'
---

<!-- cspell:ignore duree ecart -->

# Sept secondes, pile

Appuyer sur A, compter sept secondes dans sa tête, puis appuyer de nouveau. L'écran montre le temps réel.

![Écran rond de la carte : Trop court, puis 6.95 s au centre et A : rejouer](/img/software/blocs/projets/sept-secondes.webp)

<Blocs sample="projets/sept-secondes" alt="Programme en blocs : au démarrage, afficher 7 secondes et A : partir ; répéter indéfiniment : si le bouton A a été appuyé, affecter à debut remettre le chronomètre à 0, afficher Compte... et A : stop, répéter jusqu'à ce que le bouton A ait été appuyé attendre 5 millisecondes, affecter à duree les millisecondes entre debut et maintenant divisées par 1000, affecter à ecart la valeur absolue de duree moins 7, les écrire dans la console, afficher Trop court si duree < 7, sinon Trop long, puis la durée arrondie avec 2 décimales et A : rejouer ; attendre 20 millisecondes" />

Le programme note l'instant du départ dans `debut`. **millisecondes entre le début et la fin** donne la durée, divisée par 1000 pour l'avoir en secondes. **répéter jusqu'à** attend le second appui.

**valeur absolue** retire le signe : une seconde trop tôt ou trop tard, l'écart écrit dans la console est le même.

**Défi** : afficher « Bravo ! » quand l'écart est de moins de 0,3 seconde.

<details>
<summary>Une solution</summary>

Dans le bloc **si duree < 7**, ajouter une première branche **si ecart < 0.3**, avec **[Écran] afficher le titre** « Bravo ! ». Les deux autres deviennent **sinon si duree < 7** et **sinon**.

</details>

**Différence avec MicroPython** : le programme en texte garde aussi le meilleur essai. Voir la page [en MicroPython](/docs/software/micropython/projets/jeux/sept-secondes).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/blocs/explorer/led-boutons/boutons).
