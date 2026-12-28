---
title: 'Le jeu de Simon'
sidebar_position: 7
description: 'Retenir une suite de directions de plus en plus longue.'
---

<!-- cspell:ignore duree -->

# Le jeu de Simon

Retenir une suite de directions de plus en plus longue, puis la refaire avec la croix. La carte montre chaque direction et joue sa note.

**Matériel** : la carte seule.

## Jouer

[![Manche 1 : une direction, haut. Manche 2 : haut, puis droite. Manche 3 : haut, droite, bas. À chaque manche réussie, la même suite recommence avec une direction de plus](/img/diagrams/projet-simon.svg)](pathname:///img/diagrams/projet-simon.svg)

1. « Regarder » : la carte montre une direction et joue sa note.
2. « À toi ! » : appuyer sur cette direction de la croix.
3. La carte montre la même suite, avec une direction de plus. La refaire en entier, dans l'ordre.
4. Continuer jusqu'à la première erreur : le score s'affiche. <Selon vittascience="Téléverser" makecode="Télécharger" /> ou **Reset** relance une partie.

## À l'écran

<video src="/img/software/blocs/projets/simon-video.webm" poster="/img/software/blocs/projets/simon-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : une suite de directions à refaire avec la croix, plus longue à chaque manche, jusqu'à une erreur : Perdu, Score : 4"></video>

La direction s'écrit du côté où elle se trouve : « Haut » en haut, « Gauche » à gauche. À la fin, « Perdu » et le score.

## Le programme

<Blocs sample="mcp23009e/simon" alt="Programme en blocs : au démarrage, affecter à sequence une liste vide et à reussi la valeur vrai ; répéter tant que reussi : dire Regarder, ajouter à sequence un élément aléatoire entre haut, bas, gauche et droite, montrer chaque direction de la liste ; dire À toi !, puis pour chaque direction attendre un appui : s'il est juste, montrer la direction, sinon affecter à reussi la valeur faux ; à la fin, écrire le score, jouer un son grave et dire Perdu avec le score ; définir montrer avec direction et duree : écrire la direction du bon côté de l'écran et jouer sa note ; définir dire avec titre et texte" />

## Comprendre le programme

- **Comment le programme retient-il la suite ?** Dans une liste, `sequence`. Chaque manche y ajoute une direction, tirée au hasard.
- **Pourquoi parcourir la liste deux fois ?** La boucle <Selon vittascience="pour chaque élément direction dans la liste" makecode="pour l'élément direction de sequence" /> sert une première fois à montrer la suite, une seconde fois à la vérifier.
- **Pourquoi le score vaut-il la longueur de `sequence` moins 1 ?** La dernière manche est ratée : elle ne compte pas.

**Défi** : montrer les directions deux fois plus vite.

<details>
<summary>Une solution</summary>

Dans la boucle qui montre la suite, remplacer 500 par 250 dans <Selon vittascience="montrer avec direction, duree" makecode="appel montrer" />.

</details>

**Différence avec MicroPython** : le programme en texte écrit la suite dans la console, sans son. Voir la page [en MicroPython](/docs/software/micropython/projets/jeux/simon).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/blocs/explorer/led-boutons/boutons).
