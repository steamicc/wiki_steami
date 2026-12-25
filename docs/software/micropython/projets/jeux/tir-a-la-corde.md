---
title: Un tir à la corde à deux
sidebar_position: 6
description: 'Deux joueurs, deux boutons : le plus rapide tire la corde.'
---

<!-- cspell:ignore activites projets -->

# Un tir à la corde à deux

S'affronter à deux sur la même carte : chacun appuie sur son bouton le plus vite possible pour tirer le nœud de son côté.

**Matériel** : une carte pour deux joueurs.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance le jeu dans la page.

## Essayer

[![Le nœud part du milieu, à 0. Un appui sur le bouton A le déplace d'un cran vers la gauche, un appui sur le bouton B d'un cran vers la droite. S'il est négatif, A mène ; s'il est positif, B mène](/img/diagrams/projet-tir-a-la-corde.svg)](pathname:///img/diagrams/projet-tir-a-la-corde.svg)

1. Se placer de chaque côté de la carte : un joueur prend le **bouton A**, l'autre le **bouton B**.
2. Attendre la fin du compte à rebours : 3, 2, 1.
3. Appuyer le plus vite possible. Chaque appui déplace le nœud d'un cran.
4. Le premier qui a 15 crans d'avance gagne. Appuyer sur le **bouton MENU** pour rejouer.

## À l'écran

<video src="/img/software/micropython/projets/tir-a-la-corde-video.webm" poster="/img/software/micropython/projets/tir-a-la-corde-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : le compte à rebours, le nœud tiré d'un côté puis de l'autre par les appuis sur les boutons A et B, puis l'écran B gagne !"></video>

La corde et son nœud, qui se rapproche du joueur en tête. À la fin, le nom du gagnant : « A gagne ! » ou « B gagne ! ».

## Le programme

```python file=.external/micropython-steami-sample/examples/projets/tir-a-la-corde/main.py simuler consigne="À deux : l'un sur A, l'autre sur B. Appuyer le plus vite possible pour tirer le nœud. MENU pour rejouer."

```

## Comprendre le programme

- **Pourquoi une seule variable suffit-elle ?** Le nœud vaut 0 au milieu. Le bouton A lui retire 1, le bouton B lui ajoute 1. Son signe dit donc qui mène.
- **Pourquoi `get_presses()` ?** Cette fonction donne le **nombre** d'appuis depuis la dernière fois. `was_pressed()` répond seulement oui ou non : deux appuis pendant un dessin de l'écran n'en feraient qu'un, et le joueur le plus rapide serait désavantagé.

**Défi** : donner trois crans d'avance au joueur B.

<details>
<summary>Une solution</summary>

Le nœud part de 3 au lieu de 0, donc déjà un peu du côté de B :

```python norun
    compter_a_rebours()
    noeud = 3
```

</details>

**Dossier** : <LienSample id="projets/tir-a-la-corde" />.

**En Arduino** : [Un tir à la corde à deux](/docs/software/arduino/projets/jeux/tir-a-la-corde).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/micropython/explorer/led-boutons/boutons).
