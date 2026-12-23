---
title: 'Calculer avec une liste'
sidebar_position: 10
description: 'Moyenne, minimum et maximum.'
---

# Calculer avec une liste

Une liste garde des mesures pour les étudier ensemble. Ce programme prend dix températures, puis donne la plus petite, la plus grande et la moyenne. Souffler sur la carte pendant les deux secondes de mesure, pour les voir changer.

![La console, sous les blocs, où le programme écrit ses résultats](/img/software/blocs/outils-console.webp)

<Blocs sample="bases/listes-calculs" alt="Programme en blocs : au démarrage, affecter à mesures une liste vide ; répéter 10 fois : ajouter à mesures la température du BME280 arrondie avec 1 décimale, attendre 200 millisecondes ; écrire dans la console les mesures, le minimum, le maximum et la moyenne, somme de la liste divisée par sa longueur" />

La liste commence **vide**. **dans la liste mesures ajouter l'élément** place chaque température à la fin.

Les blocs **minimum**, **maximum** et **somme de la liste** lisent toute la liste. La moyenne est la somme divisée par la longueur.

**Défi** : écrire aussi l'écart entre la plus grande et la plus petite mesure.

<details>
<summary>Une solution</summary>

Ajouter un bloc **écrire dans la console** avec un bloc **créer le texte** : « Écart : », puis **maximum de la liste mesures** moins **minimum de la liste mesures**.

</details>

**Différence avec MicroPython** : en texte, une fonction donne aussi la liste triée. Voir la page [en MicroPython](/docs/software/micropython/apprendre/bases/listes-calculs).

**La suite** : [Écrire une valeur dans un texte](/docs/software/blocs/apprendre/bases/texte-formate)
