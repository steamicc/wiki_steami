---
title: Un tir à la corde à deux
sidebar_position: 6
description: 'Deux joueurs, deux boutons : le plus rapide tire la corde.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Un tir à la corde à deux

Deux joueurs, une seule carte : l'un appuie sur A, l'autre sur B, le plus vite possible. Le premier qui amène le nœud de son côté gagne. MENU relance.

![Écran rond de la carte : B gagne !, et une corde dont le nœud blanc touche le disque bleu B](/img/software/micropython/projets/tir-a-la-corde.webp)

```cpp file=.external/arduino-steami-sample/examples/projets/tir-a-la-corde/tir-a-la-corde.ino

```

<EssayerExemple id="projets/tir-a-la-corde" source="sample" />

`getPresses()` donne le nombre d'appuis depuis le dernier appel. `wasPressed()` répondrait seulement oui ou non : deux appuis pendant un dessin de l'écran n'en feraient qu'un.

**Défi** : donner trois crans d'avance au joueur B.

<details>
<summary>Une solution</summary>

Dans `jouer()`, le nœud part de 3 au lieu de 0, donc déjà un peu du côté de B :

```cpp norun
  int noeud = 3;
```

</details>

**En MicroPython** : [Un tir à la corde à deux](/docs/software/micropython/projets/jeux/tir-a-la-corde).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/arduino/explorer/led-boutons/boutons).
