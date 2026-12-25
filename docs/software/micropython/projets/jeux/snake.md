---
title: Snake
sidebar_position: 11
description: 'Le serpent grandit dans un écran rond, sans coins où se cacher.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Snake

Guider un serpent pour qu'il mange le plus de pommes possible. Il grandit à chaque pomme, et il devient de plus en plus difficile de ne pas se mordre.

**Matériel** : la carte seule.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance le jeu dans la page.

## Jouer

[![Le serpent avance vers la droite. Le bouton A le fait tourner à sa droite, donc vers le bas ; le bouton B, à sa gauche, donc vers le haut. Quand il mange une pomme, sa tête avance et sa queue reste : il a une case de plus](/img/diagrams/projet-snake.svg)](pathname:///img/diagrams/projet-snake.svg)

1. Appuyer sur le **bouton MENU** pour commencer. Le serpent avance tout seul.
2. Le faire tourner : à droite avec le **bouton A**, à gauche avec le **bouton B**. C'est la droite et la gauche **du serpent**, pas celles de l'écran.
3. Manger les pommes rouges : chacune donne un point et une case de plus.
4. Éviter le bord du cercle et le corps du serpent : les toucher fait perdre.
5. Appuyer sur le **bouton MENU** pour rejouer. Il n'y a pas de pause.

## À l'écran

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : SERPENT ROND au centre, puis MENU : jouer et A/B : tourner en gris](/img/software/micropython/activites/snake-v1b.webp)

</Release>
<Release releases="v1c">

<video src="/img/software/micropython/projets/snake-video.webm" poster="/img/software/micropython/projets/snake-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : le menu, le serpent qui mange des pommes et grandit, puis il touche le bord et l'écran PERDU !, Score : 6 s'affiche"></video>

</Release>
</ReleaseTabs>

Au démarrage, le titre et les commandes. Pendant la partie, le serpent en blanc, la pomme en rouge et, en bas, le score.

## Le programme

```python file=.external/micropython-steami-sample/examples/activites/snake/main.py simuler consigne="MENU pour commencer. A fait tourner le serpent à sa droite, B à sa gauche."

```

## Comprendre le programme

- **Comment le serpent avance-t-il ?** Il est fait de cases. À chaque image, le programme ajoute une case devant la tête et retire la dernière de la queue. Tout le corps semble avancer.
- **Comment grandit-il ?** Quand il mange une pomme, sa queue n'est pas retirée : il a une case de plus.
- **Pourquoi certaines cases sont-elles interdites ?** La grille a 32 cases de côté, mais l'écran est rond : les coins ne se voient pas. Le jeu n'utilise que les cases du cercle.

**Dossier** : <LienSample id="activites/snake" />.

**En Arduino** : [Snake](/docs/software/arduino/projets/jeux/snake).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/micropython/explorer/led-boutons/boutons).
