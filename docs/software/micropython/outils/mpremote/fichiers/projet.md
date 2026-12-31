---
title: Un projet en plusieurs fichiers
sidebar_position: 1
description: "Ranger son programme en modules, sur l'ordinateur puis sur la carte."
---

<!-- cspell:ignore activites projets -->

# Un projet en plusieurs fichiers

Un projet grossit vite : mieux vaut ranger les fonctions réutilisables dans un module à part. Exemple avec deux fichiers dans le dossier de travail.

```python title="mesure.py"
from time import sleep_ms

def moyenne(capteur, n=10):
    """Moyenne de n lectures du capteur, une toutes les 50 ms."""
    total = 0
    for _ in range(n):
        total += capteur.read()
        sleep_ms(50)
    return total / n
```

```python title="main.py"
from time import sleep

from mesure import moyenne
from steami import Temperature

temperature = Temperature()
while True:
    print("Température moyenne : {:.2f} °C".format(moyenne(temperature)))
    sleep(1)
```

Selon la commande, la carte reçoit un fichier, voit tout le dossier ou le garde :

[![Le dossier de l'ordinateur contient main.py et mesure.py. mpremote run main.py n'envoie que main.py : import mesure échoue sur ImportError. mpremote mount . prête le dossier entier, vu par la carte sous /remote : le programme marche, rien n'est copié. mpremote cp copie les deux fichiers dans /flash : le programme marche et démarre seul.](/img/diagrams/mpremote-projet.svg)](pathname:///img/diagrams/mpremote-projet.svg)

## Mettre au point avec mount

`mpremote run main.py` échouerait sur `ImportError: no module named 'mesure'` : `run` n'envoie que `main.py`, et `mesure.py` reste sur l'ordinateur. `mount` prête le dossier entier à la carte :

```bash
mpremote soft-reset mount . run main.py
```

```text
Local directory . is mounted at /remote
[STeaMi] Board V1c (detected: BME280 at 0x76, no revision in the board config)
Température moyenne : 22.07 °C
Température moyenne : 22.07 °C
```

La carte voit le dossier sous le nom `/remote` et y trouve `mesure.py`. Modifier un des deux fichiers, enregistrer, relancer : `soft-reset` les fait relire, rien n'est copié, rien ne s'accumule sur la carte.

Ce programme tourne sans fin : ne pas l'arrêter par Ctrl-C, qui bloquerait mpremote. Le lancer plutôt depuis la console, `mpremote soft-reset mount . repl` puis `import main`, où Ctrl-C l'arrête et Ctrl-] quitte (voir [Un programme sans fin avec mount](/docs/software/micropython/outils/mpremote/commandes#un-programme-sans-fin-avec-mount)). `mpremote tree` montre ensuite que rien n'a été copié :

![Dans un terminal : mpremote mount . repl, import main, quatre lignes Température moyenne, l'arrêt par Ctrl-C, puis mpremote tree, qui ne montre que boot.py dans /flash](/img/software/mpremote/mount.webp)

## Installer sur la carte

Une fois le projet au point, copier les deux fichiers, puis redémarrer :

```bash
mpremote cp mesure.py :mesure.py + cp main.py :main.py + reset
```

Copier les modules avant `main.py` : si la carte redémarrait entre les deux copies, `main.py` ne trouverait pas `mesure`. Pour un dossier de nombreux fichiers, `mpremote cp -r projet/ :` copie tout le dossier `projet` sur la carte.

Les modules du projet peuvent aussi aller dans `/flash/lib`, pour ne garder à la racine que `main.py` : MicroPython cherche les modules dans le dossier courant (`/flash` au démarrage), puis dans `/flash/lib`.

```bash
mpremote mkdir :lib
mpremote cp mesure.py :lib/mesure.py
```

Si le dossier existe déjà, `mkdir` affiche une erreur : passer directement à la copie.
