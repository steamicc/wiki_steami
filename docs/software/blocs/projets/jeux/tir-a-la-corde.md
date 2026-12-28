---
title: 'Un tir à la corde'
sidebar_position: 6
description: 'Deux joueurs, deux boutons : le plus rapide gagne.'
---

<!-- cspell:ignore noeud -->

# Un tir à la corde

S'affronter à deux sur la même carte : chacun appuie sur son bouton le plus vite possible pour tirer le nœud de son côté.

**Matériel** : une carte pour deux joueurs.

## Essayer

[![Le nœud part du milieu, à 0. Un appui sur le bouton A le déplace d'un cran vers la gauche, un appui sur le bouton B d'un cran vers la droite. S'il est négatif, A mène ; s'il est positif, B mène](/img/diagrams/projet-tir-a-la-corde.svg)](pathname:///img/diagrams/projet-tir-a-la-corde.svg)

1. Se placer de chaque côté de la carte : un joueur prend le **bouton A**, l'autre le **bouton B**.
2. Appuyer le plus vite possible. Chaque appui déplace le nœud d'un cran.
3. Le premier qui a 12 crans d'avance gagne. Appuyer sur le **bouton MENU** pour rejouer.

## À l'écran

<video src="/img/software/blocs/projets/tir-a-la-corde-video.webm" poster="/img/software/blocs/projets/tir-a-la-corde-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : le nœud tiré d'un côté puis de l'autre par les appuis sur A et sur B, puis l'écran B gagne !"></video>

La corde et son nœud, qui se rapproche du joueur en tête. À la fin, le nom du gagnant : « A gagne ! » ou « B gagne ! ».

## Le programme

<Blocs sample="projets/tir-a-la-corde" alt="Programme en blocs : définir dessiner avec noeud : dessiner la corde, un cercle rouge à gauche, un cercle bleu à droite et le nœud à la position 64 + 3 × noeud ; répéter indéfiniment : affecter 0 à noeud et dessiner ; répéter tant que la valeur absolue de noeud < 12 : A retire 1 à noeud, B ajoute 1, puis redessiner ; jouer un son, afficher A gagne ! si noeud < 0, sinon B gagne !, le visage content et Menu : rejouer ; attendre le bouton Menu" />

## Comprendre le programme

- **Pourquoi une seule variable suffit-elle ?** `noeud` vaut 0 au milieu. Le bouton A lui retire 1, le bouton B lui ajoute 1. Son signe dit donc qui mène.
- **Comment la partie s'arrête-t-elle des deux côtés ?** Le programme regarde la **valeur absolue** de `noeud`, c'est-à-dire le nombre sans son signe : −12 et 12 donnent tous les deux 12.

**Défi** : donner trois crans d'avance au joueur A.

<details>
<summary>Une solution</summary>

Au début de la boucle, donner à `noeud` la valeur -3 au lieu de 0.

</details>

**Différence avec MicroPython** : le programme en texte commence par un compte à rebours. Voir la page [en MicroPython](/docs/software/micropython/projets/jeux/tir-a-la-corde).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/blocs/explorer/led-boutons/boutons).
