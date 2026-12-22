---
title: Variables, vrai ou faux, hasard
sidebar_position: 1
description: 'Garder une valeur dans une variable, retenir un oui ou un non, tirer au sort et compter en binaire, en MicroPython sur la carte STeaMi.'
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore bases booleens binaire allumee randint -->

# Variables, vrai ou faux, hasard

Un programme retient des valeurs : un score, un état allumé ou éteint, un nom. Chacune a un nom, choisi par le programmeur. Ces quatre programmes les font changer avec les boutons.

<TOCInline toc={toc} />

## Les variables {#variables}

Une variable garde une valeur sous un nom. `compte = 0` la crée, `compte += 1` lui ajoute 1. Ici, A ajoute 1, B retire 1 et MENU remet à zéro.

![Écran rond de la carte : le titre Compteur, le nombre 2 en grand, puis A +1 et B -1](/img/software/micropython/bases/variables.webp)

```python file=.external/micropython-steami-sample/examples/bases/variables/main.py

```

`compte = 0` est écrit **avant** `while True:`. Placée dans la boucle, cette ligne remettrait le compteur à zéro à chaque tour, vingt fois par seconde.

**Défi** : empêcher le compteur de passer sous zéro.

<details>
<summary>Une solution</summary>

B n'agit que si le compteur est encore au-dessus de zéro :

```python norun
    if boutons.was_pressed('B') and compte > 0:
        compte -= 1
```

</details>

**Dossier** : <LienSample id="bases/variables" />.

## Vrai ou faux {#booleens}

Une variable peut ne garder qu'un oui ou un non : `True` (vrai) ou `False` (faux). On l'appelle un booléen. Ici, `allumee` retient l'état de la LED, et chaque appui sur A l'inverse.

![La LED de la carte allumée en vert, entre la croix et les boutons A, B et MENU](/img/software/micropython/bases/booleens.webp)

```python file=.external/micropython-steami-sample/examples/bases/booleens/main.py

```

La console affiche :

```text
Allumée : True
Allumée : False
```

`not allumee` donne le contraire de `allumee`. Le même bouton sert donc à allumer et à éteindre, comme un interrupteur.

**Défi** : ajouter le bouton B, qui éteint toujours la LED.

<details>
<summary>Une solution</summary>

Ajouter deux lignes juste avant `if allumee:` :

```python norun
    if boutons.was_pressed('B'):
        allumee = False
```

</details>

**Dossier** : <LienSample id="bases/booleens" />.

## Le hasard {#hasard}

Le module `random` tire au sort. `choice(liste)` prend un élément de la liste, `randint(1, 6)` donne un nombre entier de 1 à 6, les deux compris. Un appui sur A propose une activité.

![Écran rond de la carte : Que faire ?, l'activité tirée au sort et Bouton A](/img/software/micropython/bases/hasard.webp)

```python file=.external/micropython-steami-sample/examples/bases/hasard/main.py

```

Chaque tirage oublie le précédent : la même activité peut sortir deux fois de suite, comme un dé peut donner deux 6.

**Défi** : afficher aussi une durée au hasard, entre 5 et 30 minutes.

<details>
<summary>Une solution</summary>

Importer aussi `randint` :

```python norun
from random import choice, randint
```

Puis remplacer le texte du bas, après le tirage. `str()` change le nombre en texte, pour pouvoir le coller à un autre :

```python norun
        ecran.text(activite)
        ecran.subtitle(str(randint(5, 30)) + ' minutes')
```

</details>

**Dossier** : <LienSample id="bases/hasard" />.

## Compter en binaire {#binaire}

La carte ne connaît que des 0 et des 1, les bits. Huit bits suffisent pour écrire les nombres de 0 à 255. Chaque rond montre un bit : jaune pour 1, vide pour 0. De droite à gauche, les ronds valent 1, 2, 4, 8, 16, 32, 64 et 128.

![Écran rond de la carte : huit ronds alignés, dont trois jaunes, qui écrivent le nombre 21 en binaire](/img/software/micropython/bases/binaire.webp)

```python file=.external/micropython-steami-sample/examples/bases/binaire/main.py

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
