---
title: Un projet en plusieurs fichiers
sidebar_position: 1
description: "Ranger son programme en modules, sur l'ordinateur puis sur la carte."
---

<!-- cspell:ignore activites projets -->

# Un projet en plusieurs fichiers

L'éditeur ne contient qu'un fichier, envoyé sous le nom `main.py`. Les autres modules vont sur la carte par le panneau **Fichiers** (voir [Le panneau Fichiers](/docs/software/micropython/outils/vittascience/fichiers#le-panneau-fichiers)). Par exemple, un module de calcul :

```python norun title="mesure.py"
def moyenne(valeurs):
    return sum(valeurs) / len(valeurs)
```

et le programme qui l'utilise :

```python norun title="main.py"
from time import sleep

from steami import Temperature

from mesure import moyenne

capteur = Temperature()
capteur.begin()

valeurs = []
for i in range(10):
    valeurs.append(capteur.read())
    sleep(0.2)

print("Moyenne :", moyenne(valeurs), "°C")
```

![À gauche, main.py et mesure.py sont tous les deux sur la carte : l’import réussit et la moyenne s’affiche. À droite, mesure.py est resté sur l’ordinateur : l’import échoue avec le message ImportError, no module named mesure.](/img/diagrams/pratique-modules-sur-la-carte.svg)

1. Écrire `mesure.py` sur l'ordinateur, puis l'importer sur la carte avec **Importer**.
2. Écrire `main.py` dans l'éditeur, puis cliquer sur **Téléverser**.
3. Après une modification de `mesure.py`, l'importer de nouveau, puis téléverser.

Le simulateur ne voit pas les fichiers de la carte : il ne trouve pas ce module. Pour un projet qui grandit, [STeaMi Python](/docs/software/micropython/outils/steami-python/projets) range tous les fichiers dans des onglets, et son simulateur les connaît.
