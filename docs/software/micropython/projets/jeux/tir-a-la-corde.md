---
title: Un tir à la corde à deux
sidebar_position: 6
description: 'Deux joueurs, deux boutons : le plus rapide tire la corde.'
---

<!-- cspell:ignore activites projets -->

# Un tir à la corde à deux

Deux joueurs, une seule carte : l'un appuie sur A, l'autre sur B, le plus vite possible. Le premier qui amène le nœud de son côté gagne. MENU relance.

![Écran rond de la carte : B gagne !, et une corde dont le nœud blanc touche le disque bleu B](/img/software/micropython/projets/tir-a-la-corde.webp)

```python file=.external/micropython-steami-sample/examples/projets/tir-a-la-corde/main.py

```

`get_presses()` donne le nombre d'appuis depuis le dernier appel. `was_pressed()` répondrait seulement oui ou non : deux appuis pendant un dessin de l'écran n'en feraient qu'un.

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
