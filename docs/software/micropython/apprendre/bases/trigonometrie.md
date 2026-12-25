---
title: Cosinus et sinus
sidebar_position: 19
description: 'Faire tourner une aiguille.'
---

<!-- cspell:ignore bases celsius fahrenheit -->

# Cosinus et sinus

Pour placer un point sur un cercle, le cosinus de l'angle donne la position horizontale et le sinus la position verticale. La fonction `point()` renvoie les deux à la fois. Elle place les douze repères, puis le bout de l'aiguille.

![Écran rond de la carte : douze points gris en cercle et une aiguille jaune](/img/software/micropython/bases/trigonometrie.webp)

```python file=.external/micropython-steami-sample/examples/bases/trigonometrie/main.py simuler consigne="Regarder l'aiguille : elle avance d'un cran par seconde."

```

`cos()` et `sin()` attendent des radians, que `radians()` calcule depuis les degrés. L'angle 0 pointe vers la droite : retirer 90 degrés le met en haut. Sur l'écran, `y` augmente vers le bas, et l'aiguille tourne donc dans le sens d'une montre.

**Défi** : ajouter une seconde aiguille, plus courte et douze fois plus lente, comme celle des heures.

<details>
<summary>Une solution</summary>

La grande aiguille avance de 6 degrés par seconde, la petite de 6 / 12 = 0,5 degré :

```python norun
    x, y = point(secondes / 2, rayon * 0.5)
    ecran.line(cx, cy, x, y, GRAY)
```

Il faut aussi laisser à la petite aiguille le temps de faire un tour complet, donc compter jusqu'à 720 :

```python norun
    secondes = (secondes + 1) % 720
```

</details>

**Dossier** : <LienSample id="bases/trigonometrie" />.

**La suite** : [Mesurer avec les capteurs](/docs/software/micropython/apprendre/mesurer)
