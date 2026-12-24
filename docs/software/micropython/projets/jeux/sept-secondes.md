---
title: Sept secondes, pile
sidebar_position: 5
description: 'Arrêter le chronomètre à sept secondes, sans le voir.'
---

<!-- cspell:ignore activites projets -->

# Sept secondes, pile

Appuyer sur A, compter sept secondes dans sa tête, appuyer de nouveau. L'écran montre le temps réel et garde le meilleur écart.

![Écran rond de la carte : Trop court, 6.93 s en vert et le record](/img/software/micropython/projets/sept-secondes.webp)

```python file=.external/micropython-steami-sample/examples/projets/sept-secondes/main.py

```

`ticks_ms()` compte les millisecondes. Une seule lecture ne dit rien, mais la différence entre deux donne une durée : `ticks_diff(ticks_ms(), debut)`. `abs()` retire le signe : une seconde trop tôt ou trop tard, l'écart est le même.

**Défi** : afficher aussi l'écart moyen de tous les essais. Diminue-t-il avec l'entraînement ?

<details>
<summary>Une solution</summary>

Avant la boucle, créer deux variables :

```python norun
total = 0
essais = 0
```

Après chaque essai, les mettre à jour :

```python norun
    ecart = abs(duree - CIBLE_MS)
    total += ecart
    essais += 1
```

Puis afficher la moyenne à la place de « A : rejouer » :

```python norun
    ecran.subtitle('Record {:.2f} s'.format(record / 1000), 'Moyenne {:.2f} s'.format(total / essais / 1000))
```

</details>

**Dossier** : <LienSample id="projets/sept-secondes" />.

**En Arduino** : [Sept secondes, pile](/docs/software/arduino/projets/jeux/sept-secondes).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/micropython/explorer/led-boutons/boutons).
