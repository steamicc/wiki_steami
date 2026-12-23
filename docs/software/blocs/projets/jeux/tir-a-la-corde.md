---
title: 'Un tir à la corde'
sidebar_position: 6
description: 'Deux joueurs, deux boutons : le plus rapide gagne.'
---

<!-- cspell:ignore noeud -->

# Un tir à la corde

Deux joueurs sur la même carte : l'un appuie sur A, l'autre sur B, le plus vite possible. Le nœud avance d'un cran à chaque appui. Douze crans d'avance suffisent pour gagner, et Menu relance.

![Écran rond de la carte : une corde entre un rond rouge et un rond bleu, le nœud blanc du côté de B](/img/software/blocs/ecrans/corde.webp)

<Blocs sample="projets/tir-a-la-corde" alt="Programme en blocs : définir dessiner avec noeud : dessiner la corde, un cercle rouge à gauche, un cercle bleu à droite et le nœud à la position 64 + 3 × noeud ; répéter indéfiniment : affecter 0 à noeud et dessiner ; répéter tant que la valeur absolue de noeud < 12 : A retire 1 à noeud, B ajoute 1, puis redessiner ; jouer un son, afficher A gagne ! si noeud < 0, sinon B gagne !, le visage content et Menu : rejouer ; attendre le bouton Menu" />

Une seule variable suffit pour deux joueurs. `noeud` baisse avec A et monte avec B : négatif, A mène ; positif, B mène.

**valeur absolue de noeud < 12** arrête la partie des deux côtés à la fois.

**Défi** : donner trois crans d'avance au joueur A.

<details>
<summary>Une solution</summary>

Remplacer **affecter à noeud la valeur 0** par **la valeur -3**.

</details>

**Différence avec MicroPython** : le programme en texte commence par un compte à rebours. Voir la page [en MicroPython](/docs/software/micropython/projets/jeux/tir-a-la-corde).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/blocs/explorer/led-boutons/boutons).
