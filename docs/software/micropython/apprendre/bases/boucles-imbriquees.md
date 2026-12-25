---
title: Une boucle dans une boucle
sidebar_position: 8
description: 'Dessiner un damier.'
---

<!-- cspell:ignore bases imbriquees -->

# Une boucle dans une boucle

Un damier a des lignes et des colonnes. La première boucle choisit la ligne ; pour chaque ligne, la seconde parcourt toutes les colonnes. Avec 8 lignes et 8 colonnes, le dessin se fait 64 fois : une fois par case.

![Écran rond de la carte rempli par un damier jaune et bleu de huit cases de côté](/img/software/micropython/bases/boucles-imbriquees.webp)

```python file=.external/micropython-steami-sample/examples/bases/boucles-imbriquees/main.py simuler consigne="Regarder le damier se dessiner."

```

`%` donne le reste d'une division. `(ligne + colonne) % 2` vaut 0 quand la somme est paire : une case sur deux est jaune.

**Défi** : dessiner un escalier : une case sur la première ligne, deux sur la deuxième, et ainsi de suite.

<details>
<summary>Une solution</summary>

Le nombre de colonnes dépend de la ligne, et la première ligne porte le numéro 0 :

```python norun
    for colonne in range(ligne + 1):
        if (ligne + colonne) % 2 == 0:
            couleur = YELLOW
        else:
            couleur = BLUE
        ecran.rect(colonne * cote, ligne * cote, cote, cote, couleur, fill=True)
```

Il n'y a plus que 1 + 2 + … + 8 = 36 cases. La dernière ligne du programme peut les compter :

```python norun
print(sum(range(CASES + 1)), 'cases')
```

</details>

**Dossier** : <LienSample id="bases/boucles-imbriquees" />.

**La suite** : [Les listes](/docs/software/micropython/apprendre/bases/listes)
