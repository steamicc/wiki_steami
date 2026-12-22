---
title: Boucles
sidebar_position: 3
description: 'Répéter des lignes avec for et while, et placer une boucle dans une autre, en MicroPython sur la carte STeaMi.'
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore bases imbriquees -->

# Boucles

Une boucle répète des lignes sans les recopier. `for` convient quand le nombre de tours est connu d'avance, `while` quand il dépend de ce qui se passe.

<TOCInline toc={toc} />

## La boucle for {#boucle-for}

`for` donne à une variable toutes les valeurs d'une suite, l'une après l'autre. Ici, `nombre` vaut 5, puis 4, 3, 2 et 1 : un compte à rebours.

![Écran rond de la carte : Départ dans, puis le nombre 3 en grand](/img/software/micropython/bases/boucle-for.webp)

```python file=.external/micropython-steami-sample/examples/bases/boucle-for/main.py

```

`range(5, 0, -1)` se lit : partir de 5, s'arrêter **avant** 0, avancer de -1. Avec un seul nombre, `range(5)` donne 0, 1, 2, 3 et 4.

**Défi** : faire entendre un bip court à chaque nombre.

<details>
<summary>Une solution</summary>

Ajouter une ligne **dans** la boucle, donc décalée comme les autres. `tone()` prend la hauteur en hertz et la durée en millisecondes :

```python norun
    ecran.show()
    tone(440, 100)
    sleep(1)
```

</details>

**Dossier** : <LienSample id="bases/boucle-for" />.

## La boucle while {#boucle-while}

`while` recommence **tant que** sa condition est vraie. La carte attend qu'une main s'approche à moins de 20 cm, puis sourit. Personne ne sait d'avance combien de tours il faudra.

![Écran rond de la carte : un visage souriant](/img/software/micropython/bases/boucle-while.webp)

```python file=.external/micropython-steami-sample/examples/bases/boucle-while/main.py

```

`capteur.read()` est écrit deux fois : avant la boucle, pour la première question, et dans la boucle, pour les suivantes. Sans la seconde lecture, `distance` ne changerait jamais et la boucle serait sans fin. La distance vaut -1 quand rien n'est devant le capteur, d'où `distance < 0`.

**Défi** : sourire seulement si la main est entre 10 et 20 cm.

<details>
<summary>Une solution</summary>

Il suffit de changer un nombre. -1 est plus petit que 100 : la nouvelle condition couvre aussi le cas où rien n'est devant le capteur.

```python norun
while distance < 100 or distance > 200:
    sleep_ms(100)
    distance = capteur.read()
```

</details>

**Dossier** : <LienSample id="bases/boucle-while" />.

## Une boucle dans une boucle {#boucles-imbriquees}

Un damier a des lignes et des colonnes. La première boucle choisit la ligne ; pour chaque ligne, la seconde parcourt toutes les colonnes. Avec 8 lignes et 8 colonnes, la case du milieu est dessinée 64 fois.

![Écran rond de la carte rempli par un damier jaune et bleu de huit cases de côté](/img/software/micropython/bases/boucles-imbriquees.webp)

```python file=.external/micropython-steami-sample/examples/bases/boucles-imbriquees/main.py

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
