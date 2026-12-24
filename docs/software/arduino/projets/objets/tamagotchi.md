---
title: Le Tamagotchi de la batterie
sidebar_position: 10
description: 'Une créature à nourrir et à distraire, qui grandit quand la batterie se vide.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets Tamagotchi tamagotchi -->

# Le Tamagotchi de la batterie

S'occuper d'une petite créature qui vit dans la carte : lui donner à manger quand elle a faim, jouer avec elle quand elle s'ennuie. Elle grandit à mesure que la batterie se vide.

**Matériel** : une carte avec sa batterie. Sans batterie, le jeu ne peut pas marcher.

## Jouer

[![Deux besoins, deux réponses : à « J'ai faim », répondre manger ; à « Je m'ennuie », répondre jouer. Il y a 5 secondes pour choisir](/img/diagrams/projet-tamagotchi.svg)](pathname:///img/diagrams/projet-tamagotchi.svg)

1. Lire ce que demande la créature : « J'ai faim » ou « Je m'ennuie ».
2. Choisir la réponse, `manger` ou `jouer`, avec le **haut** ou le **bas** de la croix.
3. Valider avec la **gauche** de la croix, en moins de 5 secondes.
4. Bonne réponse : elle est contente. Mauvaise réponse, ou trop tard : elle se fâche.
5. Continuer : un nouveau besoin arrive aussitôt après.

Pour la voir grandir, débrancher le câble USB : la batterie se vide alors peu à peu.

## À l'écran

<video src="/img/software/micropython/projets/tamagotchi-video.webm" poster="/img/software/micropython/projets/tamagotchi-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : la créature a faim ou s'ennuie ; la croix choisit manger ou jouer, une bonne réponse la rend contente, une mauvaise la fâche"></video>

De haut en bas : la charge de la batterie, le besoin, la créature et le menu. Le signe `>` montre la réponse choisie. Quand la batterie passe sous 10 %, « Fin de partie ».

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/bq27441/tamagotchi/tamagotchi.ino

```

<EssayerExemple id="bq27441/tamagotchi" source="sample" />

## Comprendre le croquis

- **Quand la créature grandit-elle ?** Elle est petite au-dessus de 70 % de batterie, moyenne entre 40 et 70 %, grande en dessous de 40 %. Avec le câble USB branché, la batterie se recharge : elle reste petite, et peut même rapetisser.
- **Comment est-elle dessinée ?** Avec un tableau de textes : chaque `#` devient un petit carré blanc. Pour l'agrandir, le croquis dessine des carrés plus gros.
- **Pourquoi un bouton gardé enfoncé ne compte-t-il qu'une fois ?** Le croquis attend qu'il soit relâché.
- **Voir la fin tout de suite** : remplacer `GAME_OVER_PERCENT = 10` par `GAME_OVER_PERCENT = 101`. Le jeu s'arrête après la première réponse.

**En MicroPython** : [Le Tamagotchi de la batterie](/docs/software/micropython/projets/objets/tamagotchi).

**Pour comprendre** : [Lire la charge, la tension et le courant](/docs/software/arduino/explorer/batterie/charge).
