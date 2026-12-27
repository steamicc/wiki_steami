---
title: 'Exemple hello_world.py : bonjour'
sidebar_position: 2
sidebar_label: 'Bonjour'
description: "Exemple hello_world.py de la bibliothèque steami_screen de MicroPython : le plus petit programme d'écran, avec un titre, un compteur et deux lignes de texte."
---

<!-- cspell:ignore ddap celsius minmax pullup -->

# Exemple hello_world.py : bonjour

Exemple `hello_world.py` de la bibliothèque `steami_screen` ([micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami_screen/examples)).

**Objectif** : afficher un titre, un compteur et deux lignes de texte, le plus petit programme d'écran.

## Ce qu'on observe

`HELLO` s'écrit en gris en haut, un compteur en grands chiffres blancs au centre, sous le petit mot `Demo` en gris, et deux lignes en gris foncé en bas : `screen`, puis `Hello world`. Le compteur part de `0` et augmente de 1 environ chaque seconde, un peu moins vite en réalité : la pause d'une seconde s'ajoute au temps de dessiner l'image et de l'envoyer à l'écran. Chaque nouveau lancement le fait repartir de `0`. Sur une V1a ou une V1b, la même disposition s'affiche en niveaux de gris sur l'écran de 128 pixels.

![Écran rond d'une V1c pendant l'exemple : HELLO en gris en haut, Demo puis 7 en grands chiffres blancs au centre, screen et Hello world en gris foncé en bas](/img/software/micropython/exemples/bonjour.webp)

L'exemple n'utilise aucun capteur et n'écrit rien dans la console : seule la bibliothèque y écrit la ligne de la release, puis le message `E30` ou `E31` si l'écran ne démarre pas.

## Le programme

```python file=.external/micropython-steami-lib/lib/steami_screen/examples/hello_world.py

```

## Comment ça marche

Chaque tour de boucle suit le schéma de [Le pilote en bref](./index.md) : `clear()`, les widgets, puis `show()`. Les widgets sont décrits dans [Titre, valeur et barre](../../../../explorer/ecran/widgets/titre-valeur-barre.md).

- `title("HELLO")` écrit le titre en haut, en gris (`GRAY`) par défaut.
- `subtitle("screen", "Hello world")` écrit deux lignes centrées en bas, dans l'ordre des arguments, en gris foncé (`DARK`) par défaut.
- `value(counter, label="Demo")` écrit le compteur au centre, sans unité. L'étiquette, nommée par `label=`, s'écrit au-dessus de la valeur en petites lettres grises ; les autres arguments gardent leur valeur par défaut. Un entier s'écrit sans décimale.

## En Arduino

La version Arduino de l'exemple s'appelle [ScreenHelloWorld](../../../../../arduino/reference/exemples/steami-board/ecran/bonjour.md).
