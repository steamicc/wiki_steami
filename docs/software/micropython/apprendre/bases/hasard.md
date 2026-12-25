---
title: Le hasard
sidebar_position: 3
description: 'Tirer une activité au sort.'
---

<!-- cspell:ignore bases booleens binaire allumee randint -->

# Le hasard

Le module `random` tire au sort. `choice(liste)` prend un élément de la liste, `randint(1, 6)` donne un nombre entier de 1 à 6, les deux compris. Un appui sur A propose une activité.

![Écran rond de la carte : Que faire ?, l'activité tirée au sort et Bouton A](/img/software/micropython/bases/hasard.webp)

```python file=.external/micropython-steami-sample/examples/bases/hasard/main.py simuler consigne="Appuyer sur A plusieurs fois : chaque appui tire une activité au sort."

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

**La suite** : [Si, sinon si, sinon](/docs/software/micropython/apprendre/bases/conditions)
