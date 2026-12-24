---
title: Pierre, feuille, ciseaux
sidebar_position: 2
description: 'Jouer contre la carte, ou à deux cartes par radio.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Pierre, feuille, ciseaux

Jouer à pierre-feuille-ciseaux contre la carte, ou à deux avec deux cartes.

**Matériel** : une carte pour jouer seul. Pour jouer à deux, deux cartes avec ce même croquis et la [pile radio](/docs/software/preparer/pile-radio) sur chacune.

## Essayer

[![La feuille, numéro 1, bat la pierre, numéro 0. Les ciseaux, numéro 2, battent la feuille. La pierre bat les ciseaux. Le reste de la division par 3 de mon choix moins celui de l'autre donne 0 pour une égalité, 1 si je gagne, 2 si je perds](/img/diagrams/projet-pierre-feuille-ciseaux.svg)](pathname:///img/diagrams/projet-pierre-feuille-ciseaux.svg)

1. Choisir avec la croix : **gauche** pour pierre, **haut** pour feuille, **droite** pour ciseaux.
2. La carte joue en même temps, au hasard. L'écran montre le résultat ; une victoire donne un point.
3. Choisir de nouveau pour continuer : la partie ne s'arrête pas toute seule.

Pour jouer à deux, appuyer sur le **bouton MENU** de chaque carte. Les choix s'échangent alors par radio.

## À l'écran

<video src="/img/software/micropython/projets/pierre-feuille-ciseaux-video.webm" poster="/img/software/micropython/projets/pierre-feuille-ciseaux-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : quatre manches contre la carte, puis le bouton MENU et deux manches contre une autre carte, avec le choix, le résultat et le score"></video>

D'abord les trois choix, placés comme les directions de la croix. Ensuite, le choix de l'adversaire en haut et le résultat au centre. En bas, le score : les points du joueur, puis ceux de l'adversaire.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/projets/pierre-feuille-ciseaux/pierre-feuille-ciseaux.ino

```

<EssayerExemple id="projets/pierre-feuille-ciseaux" source="sample" />

## Comprendre le croquis

- **Pourquoi numéroter les choix ?** Pierre vaut 0, feuille 1, ciseaux 2. Chaque choix bat alors celui qui le précède, et pierre bat ciseaux.
- **Comment trouver le gagnant avec un seul calcul ?** `(monChoix - sonChoix + 3) % 3` fait une soustraction, puis garde le reste de la division par 3. Ce reste vaut 0 pour une égalité, 1 si le joueur gagne, 2 s'il perd.
- **Un exemple** : pierre contre ciseaux donne 0 − 2 = −2, puis −2 + 3 = 1. La pierre gagne.
- **Pourquoi `+ 3` ?** En C++, le reste d'un nombre négatif est négatif : `-2 % 3` vaut -2. Ajouter 3 évite ce cas.

**Défi** : terminer la partie dès qu'un joueur a 5 points, puis en recommencer une.

<details>
<summary>Une solution</summary>

À la fin de `jouer()`, juste avant `inviter()`, regarder le plus grand des deux scores :

```cpp norun
  if (max(mesPoints, sesPoints) == 5) {
    Serial.println("Partie finie");
    mesPoints = 0;
    sesPoints = 0;
  }
  inviter();
```

</details>

**En MicroPython** : [Pierre, feuille, ciseaux](/docs/software/micropython/projets/jeux/pierre-feuille-ciseaux).

**Pour comprendre** : [Messages radio](/docs/software/arduino/explorer/radio/messages-radio).
