---
title: Les listes
sidebar_position: 9
description: 'Parcourir les planètes.'
---

<!-- cspell:ignore bases ERQMRXU VWHDPL ellimac formate prenom planetes -->

# Les listes

Une liste garde plusieurs valeurs dans l'ordre. Un [texte](/docs/software/micropython/apprendre/bases/texte) se lit de la même façon, lettre par lettre.

La liste `planetes` contient huit noms. Chacun a un numéro, son **rang**, qui commence à 0 : `planetes[0]` est Mercure. La croix fait avancer ou reculer le rang.

![Écran rond de la carte : Planètes, puis Terre au centre et 3 sur 8 en bas](/img/software/micropython/bases/listes.webp)

```python file=.external/micropython-steami-sample/examples/bases/listes/main.py simuler consigne="Appuyer à droite ou à gauche sur la croix pour changer de planète."

```

`len(planetes)` donne le nombre d'éléments. `% len(planetes)` ramène à 0 après Neptune, et à la dernière planète quand on recule depuis la première.

**Défi** : faire ajouter par le bouton A la planète affichée à une liste de préférées, sans doublon.

<details>
<summary>Une solution</summary>

Créer une liste vide, avant la boucle :

```python norun
rang = 0
preferees = []
```

Puis, dans la boucle, juste avant d'effacer l'écran, ajouter la planète si elle n'y est pas déjà :

```python norun
    planete = planetes[rang]
    if boutons.was_pressed('A') and planete not in preferees:
        preferees.append(planete)
        print(preferees)
```

</details>

**Dossier** : <LienSample id="bases/listes" />.

**La suite** : [Calculer avec une liste](/docs/software/micropython/apprendre/bases/listes-calculs)
