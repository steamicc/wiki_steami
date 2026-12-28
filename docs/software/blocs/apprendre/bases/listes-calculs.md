---
title: 'Calculer avec une liste'
sidebar_position: 10
description: 'Moyenne, minimum et maximum.'
---

# Calculer avec une liste

Une liste garde des mesures pour les étudier ensemble. Ce programme prend dix températures, puis donne la plus petite, la plus grande et la moyenne. Souffler sur la carte pendant les deux secondes de mesure, pour les voir changer.

<Vittascience>

![La console, sous les blocs, où le programme écrit ses résultats](/img/software/blocs/outils-console.webp)

</Vittascience>

<MakeCode>

Les résultats s'écrivent dans la console : cliquer sur **Afficher données**, sous la carte simulée, pour les lire.

</MakeCode>

<Blocs sample="bases/listes-calculs" alt="Programme en blocs : au démarrage, affecter à mesures une liste vide ; répéter 10 fois : ajouter à mesures la température du BME280 arrondie avec 1 décimale, attendre 200 millisecondes ; écrire dans la console les mesures, le minimum, le maximum et la moyenne, somme de la liste divisée par sa longueur" />

<Vittascience>

La liste commence **vide**. **dans la liste mesures ajouter l'élément** place chaque température à la fin.

Les blocs **minimum**, **maximum** et **somme de la liste** lisent toute la liste. La moyenne est la somme divisée par la longueur.

</Vittascience>

<MakeCode>

La liste commence **vide**. **mesures ajouter … à la fin** (**Tableaux**, sous **Avancé**) y place chaque température.

Un seul bloc lit toute la liste, et son menu choisit ce qu'il donne : **le plus petit**, **le plus grand** ou **somme** de `mesures`. La moyenne est la somme divisée par la longueur ; le menu propose aussi **moyenne**, qui fait ce calcul.

</MakeCode>

**Défi** : écrire aussi l'écart entre la plus grande et la plus petite mesure.

<details>
<summary>Une solution</summary>

<Vittascience>

Ajouter un bloc **écrire dans la console** avec un bloc **créer le texte** : « Écart : », puis **maximum de la liste mesures** moins **minimum de la liste mesures**.

</Vittascience>

<MakeCode>

Ajouter un bloc **envoyer le texte** avec un bloc **concaténation** : « Écart : », puis **le plus grand de mesures** moins **le plus petit de mesures**.

</MakeCode>

</details>

**Différence avec MicroPython** : en texte, une fonction donne aussi la liste triée. Voir la page [en MicroPython](/docs/software/micropython/apprendre/bases/listes-calculs).

**La suite** : [Écrire une valeur dans un texte](/docs/software/blocs/apprendre/bases/texte-formate)
