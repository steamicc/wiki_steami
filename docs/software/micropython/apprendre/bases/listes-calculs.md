---
title: Calculer avec une liste
sidebar_position: 10
description: 'Moyenne, minimum et maximum.'
---

<!-- cspell:ignore bases ERQMRXU VWHDPL ellimac formate prenom planetes -->

# Calculer avec une liste

Le programme prend dix mesures de température et les range dans une liste, puis en tire la plus petite, la plus grande et la moyenne. Souffler sur la carte pendant les deux premières secondes fait varier les mesures.

```python file=.external/micropython-steami-sample/examples/bases/listes-calculs/main.py simuler consigne="Faire glisser Température pendant les deux premières secondes : les mesures changent."

```

La console affiche :

```text
Mesures : [21.5, 21.5, 21.6, 21.9, 22.4, 22.8, 22.9, 22.7, 22.5, 22.3]
Minimum : 21.5
Maximum : 22.9
Moyenne : 22.21
Triées : [21.5, 21.5, 21.6, 21.9, 22.3, 22.4, 22.5, 22.7, 22.8, 22.9]
```

![Dix barres, une par mesure : 21,5 ; 21,5 ; 21,6 ; 21,9 ; 22,4 ; 22,8 ; 22,9 ; 22,7 ; 22,5 et 22,3 degrés. Les deux plus basses sont en bleu, la plus haute en rouge. Une ligne pointillée marque la moyenne, 22,21 degrés.](/img/diagrams/bases-listes-calculs.svg)

`append()` ajoute une valeur à la fin de la liste. La moyenne est la somme divisée par le nombre de valeurs : `sum(mesures) / len(mesures)`. `sorted()` donne une **nouvelle** liste triée, sans changer la première.

**Défi** : afficher la médiane, la valeur du milieu de la liste triée.

<details>
<summary>Une solution</summary>

Avec dix valeurs, il y en a deux au milieu, aux rangs 4 et 5. La médiane est leur moyenne :

```python norun
triees = sorted(mesures)
print('Triées :', triees)
print('Médiane :', round((triees[4] + triees[5]) / 2, 2))
```

</details>

**Dossier** : <LienSample id="bases/listes-calculs" />.

**La suite** : [Découper un texte](/docs/software/micropython/apprendre/bases/texte)
