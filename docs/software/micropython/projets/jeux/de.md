---
title: Un dé à secouer
sidebar_position: 1
description: "Secouer la carte lance un ou deux dés, et l'écran compte les totaux."
---

<!-- cspell:ignore activites projets -->

# Un dé à secouer

Secouer la carte lance le dé. A passe à deux dés, B montre combien de fois chaque total est sorti.

![Écran rond de la carte : deux dés blancs et leur total](/img/software/micropython/projets/de.webp)

```python file=.external/micropython-steami-sample/examples/projets/de/main.py

```

Avec un dé, les six bâtons grandissent à peu près ensemble. Avec deux, le 7 sort plus souvent : six lancers sur 36 le donnent, un seul donne 2. Il faut beaucoup de lancers pour le voir.

**Défi** : truquer le dé pour que le 6 sorte trois fois plus souvent que les autres. Combien de lancers faut-il pour que les bâtons trahissent la triche ?

<details>
<summary>Une solution</summary>

Tirer dans une liste où le 6 est écrit trois fois :

```python norun
from random import choice
```

```python norun
            des = [choice([1, 2, 3, 4, 5, 6, 6, 6]) for _ in range(nombre_de_des)]
```

</details>

**Dossier** : <LienSample id="projets/de" />.

**En Arduino** : [Un dé à secouer](/docs/software/arduino/projets/jeux/de).

**Pour comprendre** : [Accélération et vitesse de rotation](/docs/software/micropython/explorer/mouvement/acceleration).
