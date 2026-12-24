---
title: Un tour de magie
sidebar_position: 5
description: 'Un aimant caché commande la carte.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets elif -->

# Un tour de magie

Faire sortir un visage d'un chapeau d'un simple geste de la main. Le secret : un petit aimant caché entre les doigts.

**Matériel** : la carte et un petit aimant. Garder l'aimant loin des cartes bancaires.

## Essayer

[![Une main vide au-dessus de la carte ne change pas le champ magnétique : rien ne se passe. Une main qui cache un aimant le change de plus de 40 microteslas : le visage sort du chapeau](/img/diagrams/projet-tour-de-magie.svg)](pathname:///img/diagrams/projet-tour-de-magie.svg)

1. Laisser l'aimant loin de la carte, puis démarrer le croquis. Attendre que le chapeau s'affiche.
2. Cacher l'aimant entre ses doigts, sans le montrer.
3. Demander à un camarade de passer la main au-dessus de la carte : rien ne se passe.
4. Passer sa propre main, avec l'aimant : le visage sort du chapeau.
5. Éloigner la main : le visage se cache.

## À l'écran

<video src="/img/software/micropython/projets/tour-de-magie-video.webm" poster="/img/software/micropython/projets/tour-de-magie-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : un aimant s'approche, et un visage jaune sort du chapeau ; l'aimant s'éloigne, et il y rentre"></video>

Un chapeau, puis le visage qui en sort quand l'aimant approche.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/projets/tour-de-magie/tour-de-magie.ino

```

<EssayerExemple id="projets/tour-de-magie" source="sample" />

## Comprendre le croquis

- **Que sent la carte ?** Son magnétomètre mesure le champ magnétique, celui qui oriente aussi les boussoles. Une main ne le change pas ; un aimant, oui.
- **Pourquoi démarrer sans l'aimant ?** Même sans lui, le champ n'est pas nul : la Terre en crée un, et un meuble en fer le modifie. Le croquis mesure donc d'abord cette valeur normale, `repos`.
- **Quand le visage sort-il ?** Quand le champ s'écarte de `repos` de plus de 40 microteslas (`SEUIL_UT`).
- **Le tour ne marche pas ?** Approcher davantage l'aimant, ou redémarrer la carte en l'éloignant bien.

**Défi** : inverser le tour : le visage est là au départ, et l'aimant le fait disparaître.

<details>
<summary>Une solution</summary>

Échanger les deux cas, en déplaçant `!` :

```cpp norun
  if (!aimant && !sorti) {
```

et, plus bas :

```cpp norun
  } else if (sorti && aimant) {
```

</details>

**En MicroPython** : [Un tour de magie](/docs/software/micropython/projets/objets/tour-de-magie).

**Pour comprendre** : [Le champ magnétique](/docs/software/arduino/explorer/mouvement/boussole#mesurer-le-champ-magnétique).
