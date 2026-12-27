---
title: Les fonctions
sidebar_position: 13
description: 'Donner un nom à quelques lignes.'
---

<!-- cspell:ignore bases celsius fahrenheit -->

# Les fonctions

Une fonction range des lignes sous un nom, pour les réutiliser. Le programme principal devient court et se lit comme une liste d'actions.

`def clignoter(couleur, fois=3):` crée la fonction, sans rien exécuter. `clignoter(Led.RED)` l'appelle. La LED clignote trois fois en rouge, cinq fois en vert, puis une fois en bleu.

```python file=.external/micropython-steami-sample/examples/bases/fonctions/main.py simuler consigne="Compter les clignotements : trois rouges, cinq verts, un bleu."

```

![La fonction clignoter allume, attend, éteint, et recommence autant de fois que le dit le paramètre fois. Trois appels : clignoter(Led.RED) donne trois éclairs rouges, clignoter(Led.GREEN, 5) cinq éclairs verts, clignoter(Led.BLUE, fois=1) un éclair bleu.](/img/diagrams/bases-fonctions.svg)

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

**La suite** : [Une fonction qui donne un résultat](/docs/software/micropython/apprendre/bases/fonctions-resultat)
