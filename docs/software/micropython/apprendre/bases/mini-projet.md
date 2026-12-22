---
title: 'Mini-projet : rouge ou bleu ?'
sidebar_position: 19
description: 'Un petit jeu de hasard qui réunit les notions principales de Python.'
---

<!-- cspell:ignore Rossum Novmicro -->

# Mini-projet : rouge ou bleu ?

Les pages précédentes montrent une notion à la fois. Un vrai programme en mélange plusieurs. Celui-ci est un jeu de pile ou face avec des couleurs : parier sur le rouge ou le bleu, puis laisser la carte tirer au sort.

**Matériel** : la carte seule, aucun montage. **Durée** : environ 40 minutes.

## Le programme

Le bouton A parie sur le rouge, le bouton B sur le bleu. La LED montre ce choix, puis la couleur tirée au sort. La console écrit `Gagné !` si les deux couleurs sont les mêmes, `Perdu !` sinon.

```python file=.external/micropython-steami-sample/examples/inovmicro/t06-bases-micropython/main.py

```

**Dossier** : <LienSample id="inovmicro/t06-bases-micropython" />.

![La carte STeaMi V1c vue de face, sa LED allumée en rouge](/img/software/fiches/led-rouge.webp)

## Comment ça marche

Lire d'abord le bas du programme, sous `try:`. Il raconte une manche : poser la question, lire le choix, le montrer, tirer au sort, montrer le tirage, comparer. Les détails sont rangés plus haut, dans deux fonctions.

| Notion                                                                                              | Dans le programme                                                                    |
| --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| [Les variables](/docs/software/micropython/apprendre/bases/variables)                               | `choix` et `tirage` gardent les deux couleurs jusqu'à la comparaison                 |
| [Vrai ou faux](/docs/software/micropython/apprendre/bases/booleens)                                 | `choix == tirage` vaut `True` ou `False`                                             |
| [Les listes](/docs/software/micropython/apprendre/bases/listes)                                     | `COULEURS` contient les couleurs possibles                                           |
| [Le hasard](/docs/software/micropython/apprendre/bases/hasard)                                      | `choice(COULEURS)` en prend une                                                      |
| [Si, sinon si, sinon](/docs/software/micropython/apprendre/bases/conditions)                        | `if` choisit entre `Gagné !` et `Perdu !`                                            |
| [La boucle while](/docs/software/micropython/apprendre/bases/boucle-while)                          | `while True:` enchaîne les manches sans fin                                          |
| [Les fonctions](/docs/software/micropython/apprendre/bases/fonctions)                               | `montrer()` allume la LED, avec deux paramètres : la couleur et la durée             |
| [Une fonction qui donne un résultat](/docs/software/micropython/apprendre/bases/fonctions-resultat) | `lire_choix()` renvoie `'rouge'` ou `'bleu'`                                         |
| [Rattraper une erreur](/docs/software/micropython/apprendre/bases/erreurs)                          | `finally:`, qui va avec `try:`, éteint la LED même quand le programme est interrompu |

Dans `lire_choix()`, `return` termine la fonction, donc aussi sa boucle. Un autre bouton que A ou B ne renvoie rien : la boucle recommence et attend l'appui suivant.

Les durées sont des constantes, écrites en majuscules au début. Pour changer le rythme du jeu, il suffit de les modifier à cet endroit.

## À essayer

1. Accélérer le jeu : réduire `DUREE_CHOIX_MS`, `DUREE_TIRAGE_MS` et `PAUSE_MS`.
2. Fêter une victoire avec [une boucle for](/docs/software/micropython/apprendre/bases/boucle-for) : faire clignoter la LED trois fois en vert.
3. Ajouter une troisième couleur, avec le bouton MENU. Trois endroits changent : la liste, `lire_choix()` et `montrer()`.
4. Écrire la couleur tirée en majuscules, avec `tirage.upper()` (voir [Découper un texte](/docs/software/micropython/apprendre/bases/texte)).
5. Garder tous les tirages dans une liste et compter les rouges (voir [Calculer avec une liste](/docs/software/micropython/apprendre/bases/listes-calculs)). Après beaucoup de manches, il y en a environ la moitié.

**Défi** : compter les victoires et écrire le score après chaque manche, par exemple `Gagné ! Score : 3 / 5`.

<details>
<summary>Une solution</summary>

Créer deux compteurs avant `try:`. Dans la boucle, ils reviendraient à zéro à chaque manche.

```python norun
victoires = 0
manches = 0
```

Puis remplacer les quatre lignes de la comparaison. Un [texte précédé de f](/docs/software/micropython/apprendre/bases/texte-formate) place les nombres dans la phrase :

```python norun
        manches += 1
        if choix == tirage:
            victoires += 1
            print(f'Gagné ! Score : {victoires} / {manches}')
        else:
            print(f'Perdu ! Score : {victoires} / {manches}')
```

</details>

Pour aller encore plus loin, arrêter la partie après cinq victoires **ou** dix manches, avec [et, ou, non](/docs/software/micropython/apprendre/bases/et-ou-non). Quatre pages ne servent pas ici : [une boucle dans une boucle](/docs/software/micropython/apprendre/bases/boucles-imbriquees), [compter en binaire](/docs/software/micropython/apprendre/bases/binaire), [les lettres sont des nombres](/docs/software/micropython/apprendre/bases/code-secret) et [cosinus et sinus](/docs/software/micropython/apprendre/bases/trigonometrie). Elles attendent un autre projet.

## Pour comprendre

- [Python](https://fr.wikipedia.org/wiki/Python_%28langage%29) : un langage créé par Guido van Rossum, et nommé d'après les Monty Python, pas d'après le serpent.
- [MicroPython](https://fr.wikipedia.org/wiki/MicroPython) : le Python des petites cartes électroniques.
- [Réaliser un projet](/docs/software/micropython/projets) : d'autres programmes complets à transformer.

_D'après la fiche [Découvrir les bases de MicroPython](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/t06-bases-micropython) du Wiki@LAB, qui propose aussi un déroulé pour la classe. Projet I-Novmicro #2, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
