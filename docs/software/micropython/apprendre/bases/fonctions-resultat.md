---
title: Une fonction qui donne un résultat
sidebar_position: 14
description: 'Convertir des degrés.'
---

<!-- cspell:ignore bases celsius fahrenheit -->

# Une fonction qui donne un résultat

Une [fonction](/docs/software/micropython/apprendre/bases/fonctions) peut rendre un résultat : `return` renvoie une valeur à la ligne qui l'a appelée. `en_fahrenheit(20)` vaut 68 : l'appel s'utilise comme un nombre.

![Écran rond de la carte : Fahrenheit, 70.7 F en grand et 21.5 C en bas](/img/software/micropython/bases/fonctions-resultat.webp)

```python file=.external/micropython-steami-sample/examples/bases/fonctions-resultat/main.py simuler consigne="Faire glisser Température : l'écran donne la valeur en degrés Fahrenheit."

```

`return` termine aussi la fonction : une ligne écrite après lui ne serait jamais exécutée. Une fonction sans `return` donne `None`, « rien ».

**Défi** : écrire une fonction `en_kelvin(celsius)`, qui ajoute 273,15, et afficher son résultat dans la console.

<details>
<summary>Une solution</summary>

La fonction, à côté de l'autre :

```python norun
def en_kelvin(celsius):
    return celsius + 273.15
```

L'appel, dans la boucle. En Python, la virgule d'un nombre s'écrit avec un point :

```python norun
    print(round(en_kelvin(celsius), 1), 'K')
```

</details>

**Dossier** : <LienSample id="bases/fonctions-resultat" />.

**La suite** : [Rattraper une erreur](/docs/software/micropython/apprendre/bases/erreurs)
