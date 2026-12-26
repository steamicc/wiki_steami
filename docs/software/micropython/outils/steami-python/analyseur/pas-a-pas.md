---
title: Suivre un programme pas à pas
sidebar_label: Pas à pas
sidebar_position: 6
description: 'Exécuter un programme MicroPython ligne par ligne dans le simulateur de STeaMi Python, et voir ses variables et ses échanges I²C à chaque étape.'
---

# Suivre un programme pas à pas

Que contient `total` au milieu de la boucle ? Une fois le programme lancé, impossible à dire : il est déjà fini. Le bouton **Pas à pas** passe le film au ralenti. Il arrête le programme avant chaque ligne et montre la valeur de ses variables. Il marche dans le simulateur seulement.

## Suivre une boucle

Ce programme fait la moyenne de trois températures :

```python run
from steami import Temperature

t = Temperature()
t.begin()

total = 0
for n in range(3):
    v = t.read()
    total = total + v

print("moyenne:", total / 3)
```

1. Ouvrir le programme dans STeaMi Python et vérifier que **Simulateur** est choisi.
2. Ouvrir l'onglet **Analyseur logique**, sous-onglet **I²C**, puis cliquer sur **Pas à pas**. Le programme s'arrête avant la ligne 1 : « Prochaine ligne : 1 ».
3. Cliquer sur **Étape suivante** jusqu'à « Prochaine ligne : 8 ». La ligne qui va s'exécuter est surlignée dans le code.
4. Cliquer encore une fois : la ligne 8 s'exécute. À gauche, **v** vaut maintenant **21.5 (changée)**. À droite s'affichent les **Échanges de la ligne 8** : ce que la carte et le capteur de température se sont dit pendant cette ligne, par le bus I²C (voir [Le bus I²C](./i2c.md)).
5. Avant une autre lecture, faire glisser le curseur **Température** : la valeur suivante de **v** change.
6. Continuer jusqu'à « Fin du programme », en surveillant **total** grossir à chaque tour. La moyenne est dans la console.

[![Le pas à pas arrêté avant la ligne 9, surlignée dans le code : les boutons Étape suivante, Continuer et Arrêter, les variables t, total, n et v, avec v = 21.5 (changée), et les 7 échanges de la ligne 8](/img/software/steami-python/analyseur-pas-a-pas.webp)](pathname:///img/software/steami-python/analyseur-pas-a-pas.webp)

## Les boutons

- **Étape suivante** exécute une ligne, puis s'arrête de nouveau.
- **Continuer** laisse le programme avancer sans s'arrêter. Le bouton devient **Mettre en pause**, pour reprendre pas à pas.
- **Arrêter** met fin au programme.

Un clic sur un échange montre ses octets et ses bits.

<details>
<summary>Question : après la ligne 9, deux variables ont changé. Pourquoi ?</summary>

La ligne 9 change **total**. Puis la boucle revient au début, et `for` donne à **n** sa valeur suivante. Le pas à pas ne s'arrête sur la ligne `for` que la première fois : les deux changements se voient donc à la même étape. À la fin du dernier tour, **n** ne change plus.

</details>

## La valeur d'une seule ligne

Pour connaître la valeur obtenue par une ligne sans arrêter le programme, cliquer sur cette ligne, puis sur **Essayer et observer la ligne …**. Dans une boucle, la valeur se met à jour : « Après la ligne 8 (3e passage) : v = 21.5 ».

Sur la vraie carte, le pas à pas n'existe pas, mais la valeur d'une ligne s'observe de la même façon.

## Voir aussi

- [Observer et corriger un programme](../simulateur/observer.md) : trouver une erreur avec les curseurs.
- [Comprendre une erreur](../console.md#comprendre-une-erreur) : quand le programme s'arrête tout seul.
