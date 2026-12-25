---
title: Les variables
sidebar_position: 1
description: 'Compter des appuis et retenir le résultat.'
---

<!-- cspell:ignore bases booleens binaire allumee randint -->

# Les variables

Un programme retient des valeurs : un score, un état allumé ou éteint, un nom. Chacune a un nom, choisi par le programmeur.

Une variable garde une valeur sous un nom. `compte = 0` la crée, `compte += 1` lui ajoute 1. Ici, A ajoute 1, B retire 1 et MENU remet à zéro.

![Écran rond de la carte : le titre Compteur, le nombre 2 en grand, puis A +1 et B -1](/img/software/micropython/bases/variables.webp)

```python file=.external/micropython-steami-sample/examples/bases/variables/main.py simuler consigne="A ajoute 1, B retire 1, MENU remet à zéro."

```

`compte = 0` est écrit **avant** `while True:`. Placée dans la boucle, cette ligne remettrait le compteur à zéro à chaque tour, plusieurs fois par seconde.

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

**La suite** : [Vrai ou faux](/docs/software/micropython/apprendre/bases/booleens)
