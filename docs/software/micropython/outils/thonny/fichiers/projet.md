---
title: Un projet en plusieurs fichiers
sidebar_position: 1
description: "Ranger son programme en modules, sur l'ordinateur puis sur la carte."
---

<!-- cspell:ignore activites projets -->

# Un projet en plusieurs fichiers

Un programme qui grandit se découpe en modules. Par exemple, un module de calcul :

```python title="mesure.py"
def moyenne(valeurs):
    return sum(valeurs) / len(valeurs)
```

et le programme qui l'utilise :

```python title="main.py"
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

**F5** n'envoie que le contenu de l'onglet ouvert : `import mesure` cherche `mesure.py` **sur la carte**. Enregistrer donc `mesure.py` sur l'**appareil MicroPython** avant de lancer `main.py`. Sinon :

```text
ImportError: no module named 'mesure'
```

Après une modification de `mesure.py`, l'enregistrer de nouveau sur la carte (Ctrl+S si son onglet est `[ mesure.py ]`) : **F5** sur `main.py` redémarre MicroPython, qui relit alors le module à jour.

Pour ranger les modules dans un dossier, créer `lib` sur la carte (clic droit, **Nouveau dossier**) et y placer `mesure.py` : MicroPython cherche aussi les modules dans `/flash/lib`.
