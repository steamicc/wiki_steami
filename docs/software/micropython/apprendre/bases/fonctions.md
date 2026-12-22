---
title: Fonctions et erreurs
sidebar_position: 5
description: 'Écrire ses propres fonctions, renvoyer un résultat, dessiner avec cosinus et sinus et rattraper une erreur en MicroPython sur la carte STeaMi.'
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore bases celsius fahrenheit -->

# Fonctions et erreurs

Une fonction range des lignes sous un nom, pour les réutiliser. Le programme principal devient court et se lit comme une liste d'actions.

<TOCInline toc={toc} />

## Les fonctions {#fonctions}

`def clignoter(couleur, fois=3):` crée la fonction, sans rien exécuter. `clignoter(Led.RED)` l'appelle. La LED clignote trois fois en rouge, cinq fois en vert, puis une fois en bleu.

```python file=.external/micropython-steami-sample/examples/bases/fonctions/main.py

```

`couleur` et `fois` sont les **paramètres**. `fois=3` donne une valeur par défaut, utilisée quand l'appel n'en précise pas.

**Défi** : ajouter un troisième paramètre, la durée de chaque clignotement.

<details>
<summary>Une solution</summary>

Avec une valeur par défaut, les anciens appels continuent de fonctionner :

```python norun
def clignoter(couleur, fois=3, duree=200):
    for i in range(fois):
        led.on(couleur)
        sleep_ms(duree)
        led.off(couleur)
        sleep_ms(duree)
```

Un clignotement lent, par exemple :

```python norun
clignoter(Led.BLUE, fois=2, duree=1000)
```

</details>

**Dossier** : <LienSample id="bases/fonctions" />.

## Une fonction qui donne un résultat {#fonctions-resultat}

`return` renvoie une valeur à la ligne qui a appelé la fonction. `en_fahrenheit(20)` vaut 68 : l'appel s'utilise comme un nombre.

![Écran rond de la carte : Fahrenheit, 70.7 F en grand et 21.5 C en bas](/img/software/micropython/bases/fonctions-resultat.webp)

```python file=.external/micropython-steami-sample/examples/bases/fonctions-resultat/main.py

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

## Cosinus et sinus {#trigonometrie}

Pour placer un point sur un cercle, le cosinus de l'angle donne la position horizontale et le sinus la position verticale. La fonction `point()` renvoie les deux à la fois. Elle place les douze repères, puis le bout de l'aiguille.

![Écran rond de la carte : douze points gris en cercle et une aiguille jaune](/img/software/micropython/bases/trigonometrie.webp)

```python file=.external/micropython-steami-sample/examples/bases/trigonometrie/main.py

```

`cos()` et `sin()` attendent des radians, que `radians()` calcule depuis les degrés. L'angle 0 pointe vers la droite : retirer 90 degrés le met en haut. Sur l'écran, `y` augmente vers le bas, et l'aiguille tourne donc dans le sens d'une montre.

**Défi** : ajouter une seconde aiguille, plus courte et douze fois plus lente, comme celle des heures.

<details>
<summary>Une solution</summary>

La grande aiguille avance de 6 degrés par seconde, la petite de 6 / 12 = 0,5 degré :

```python norun
    x, y = point(secondes / 2, rayon * 0.5)
    ecran.line(cx, cy, x, y, GRAY)
```

Il faut aussi laisser à la petite aiguille le temps de faire un tour complet, donc compter jusqu'à 720 :

```python norun
    secondes = (secondes + 1) % 720
```

</details>

**Dossier** : <LienSample id="bases/trigonometrie" />.

## Rattraper une erreur {#erreurs}

`int('douze')` n'a pas de réponse : Python lève une erreur `ValueError`, qui arrête le programme. `try` essaie une ligne, `except` dit quoi faire si l'erreur arrive, et la boucle continue avec le texte suivant.

```python file=.external/micropython-steami-sample/examples/bases/erreurs/main.py

```

La console affiche :

```text
12 ajouté
douze n'est pas un nombre entier : ignoré
30 ajouté
4.5 n'est pas un nombre entier : ignoré
8 ajouté
Total : 50
```

Nommer l'erreur attendue est important. `except:` seul cacherait aussi les fautes du programme, et empêcherait de l'arrêter avec Ctrl-C.

**Défi** : accepter aussi les nombres à virgule. Le total doit alors donner 54.5.

<details>
<summary>Une solution</summary>

`float()` lit les nombres à virgule comme les entiers. Seul `douze` est encore ignoré :

```python norun
    try:
        nombre = float(texte)
    except ValueError:
        print(texte, "n'est pas un nombre : ignoré")
```

</details>

**Dossier** : <LienSample id="bases/erreurs" />.
