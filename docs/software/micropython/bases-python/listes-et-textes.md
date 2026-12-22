---
title: Listes et textes
sidebar_position: 4
description: 'Ranger des valeurs dans une liste, calculer une moyenne, découper et composer des textes en MicroPython sur la carte STeaMi.'
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore bases ERQMRXU VWHDPL ellimac formate prenom planetes -->

# Listes et textes

Une liste garde plusieurs valeurs dans l'ordre. Un texte se lit de la même façon, lettre par lettre : les mêmes outils servent aux deux.

<TOCInline toc={toc} />

## Les listes {#listes}

La liste `planetes` contient huit noms. Chacun a un numéro, son **rang**, qui commence à 0 : `planetes[0]` est Mercure. La croix fait avancer ou reculer le rang.

![Écran rond de la carte : Planètes, puis Terre au centre et 3 sur 8 en bas](/img/software/micropython/bases/listes.webp)

```python file=.external/micropython-steami-sample/examples/bases/listes/main.py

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

## Calculer avec une liste {#listes-calculs}

Le programme prend dix mesures de température et les range dans une liste, puis en tire la plus petite, la plus grande et la moyenne. Souffler sur la carte pendant les deux premières secondes fait varier les mesures.

```python file=.external/micropython-steami-sample/examples/bases/listes-calculs/main.py

```

La console affiche :

```text
Mesures : [21.5, 21.5, 21.6, 21.9, 22.4, 22.8, 22.9, 22.7, 22.5, 22.3]
Minimum : 21.5
Maximum : 22.9
Moyenne : 22.21
Triées : [21.5, 21.5, 21.6, 21.9, 22.3, 22.4, 22.5, 22.7, 22.8, 22.9]
```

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

## Découper un texte {#texte}

`prenom[0]` est la première lettre, `prenom[0:3]` les trois premières : de 0 inclus à 3 exclu. La boucle place chaque lettre devant les précédentes, ce qui retourne le prénom.

![Écran rond de la carte : Camille en haut, un grand C au centre et ellimaC en bas](/img/software/micropython/bases/texte.webp)

```python file=.external/micropython-steami-sample/examples/bases/texte/main.py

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

## Écrire une valeur dans un texte {#texte-formate}

Un texte précédé de `f` peut contenir des valeurs entre accolades. Python remplace chaque accolade par sa valeur.

```python file=.external/micropython-steami-sample/examples/bases/texte-formate/main.py

```

La console affiche :

```text
Il fait 21.5 °C, avec 45 % d'humidité.
```

Après le `:`, `.1f` demande une décimale et `.0f` aucune. La valeur gardée dans la variable ne change pas, seul l'affichage est arrondi.

**Défi** : ajouter la pression à la phrase, en hectopascals.

<details>
<summary>Une solution</summary>

Importer et démarrer le capteur, comme les deux autres :

```python norun
from steami import Humidity, Pressure, Temperature

barometre = Pressure()
barometre.begin()
```

Puis ajouter une phrase dans la boucle. Les accolades acceptent aussi un appel de fonction :

```python norun
    print(f'La pression est de {barometre.read():.0f} hPa.')
```

</details>

**Dossier** : <LienSample id="bases/texte-formate" />.

## Les lettres sont des nombres {#code-secret}

Pour la carte, chaque lettre est un nombre : 65 pour A, 66 pour B. `ord()` donne le nombre d'une lettre, `chr()` la lettre d'un nombre. Le programme décale chaque lettre de trois rangs, comme le faisait Jules César, puis fait le décalage inverse pour retrouver le message.

```python file=.external/micropython-steami-sample/examples/bases/code-secret/main.py

```

La console affiche :

```text
Message : BONJOUR STEAMI
Chiffré : ERQMRXU VWHDPL
Déchiffré : BONJOUR STEAMI
```

`% 26` fait revenir à A après Z. Les espaces ne sont pas des lettres de A à Z : le `if` les laisse passer sans les changer.

**Défi** : retrouver le message sans connaître la clé, en essayant les 25 possibles.

<details>
<summary>Une solution</summary>

Une boucle suffit, et une seule ligne a un sens, celle de la clé 3 :

```python norun
for cle in range(1, 26):
    print(cle, decaler(secret, -cle))
```

Un code qui n'a que 25 clés ne protège rien.

</details>

**Dossier** : <LienSample id="bases/code-secret" />.
