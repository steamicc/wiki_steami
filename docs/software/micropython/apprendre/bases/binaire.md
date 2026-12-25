---
title: Compter en binaire
sidebar_position: 17
description: "Écrire un nombre avec huit ronds à l'écran."
---

<!-- cspell:ignore bases booleens binaire allumee randint -->

# Compter en binaire

La carte ne connaît que des 0 et des 1, les bits. Huit bits suffisent pour écrire les nombres de 0 à 255. Chaque rond montre un bit : jaune pour 1, vide pour 0. De droite à gauche, les ronds valent 1, 2, 4, 8, 16, 32, 64 et 128.

![Écran rond de la carte : huit ronds alignés, dont trois jaunes, qui écrivent le nombre 21 en binaire](/img/software/micropython/bases/binaire.webp)

```python file=.external/micropython-steami-sample/examples/bases/binaire/main.py simuler consigne="Sur la croix, haut et bas changent le nombre de 1, droite et gauche de 16."

```

Le nombre 21 s'écrit 16 + 4 + 1, soit `00010101`. `nombre >> bit` décale les bits vers la droite, `& 1` garde le dernier : le programme lit ainsi les bits un par un. `nombre % 256` fait revenir à 0 après 255.

**Défi** : faire compter la carte toute seule, une fois par seconde.

<details>
<summary>Une solution</summary>

Remplacer la dernière ligne. Le rond de droite change à chaque seconde, le suivant toutes les deux secondes, puis toutes les quatre…

```python norun
    nombre += 1
    sleep_ms(1000)
```

</details>

**Dossier** : <LienSample id="bases/binaire" />.

**La suite** : [Les lettres sont des nombres](/docs/software/micropython/apprendre/bases/code-secret)
