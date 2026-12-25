---
title: Découper un texte
sidebar_position: 11
description: 'Retourner un prénom.'
---

<!-- cspell:ignore bases ERQMRXU VWHDPL ellimac formate prenom planetes -->

# Découper un texte

Un texte se lit lettre par lettre, comme une [liste](/docs/software/micropython/apprendre/bases/listes) : chaque lettre a un rang, qui commence à 0. `prenom[0]` est la première lettre, `prenom[0:3]` les trois premières : de 0 inclus à 3 exclu. La boucle place chaque lettre devant les précédentes, ce qui retourne le prénom.

![Écran rond de la carte : Camille en haut, un grand C au centre et ellimaC en bas](/img/software/micropython/bases/texte.webp)

```python file=.external/micropython-steami-sample/examples/bases/texte/main.py simuler consigne="Regarder l'écran, puis lire le texte affiché par le programme."

```

La console affiche :

```text
Longueur : 7
Majuscules : CAMILLE
Première lettre : C
Trois premières : Cam
À l'envers : ellimaC
Contient un i : True
```

Un texte ne se modifie pas : `prenom.upper()` donne un nouveau texte en majuscules, et `prenom` reste comme avant. `'i' in prenom` répond par vrai ou faux.

**Défi** : dire si le prénom est un palindrome, c'est-à-dire s'il se lit pareil dans les deux sens, comme Anna.

<details>
<summary>Une solution</summary>

Comparer le prénom et son envers. `lower()` met tout en minuscules, car `A` et `a` sont deux lettres différentes pour Python :

```python norun
print('Palindrome :', prenom.lower() == envers.lower())
```

</details>

**Dossier** : <LienSample id="bases/texte" />.

**La suite** : [Écrire une valeur dans un texte](/docs/software/micropython/apprendre/bases/texte-formate)
