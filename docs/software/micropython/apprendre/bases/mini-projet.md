---
title: 'Mini-projet : rouge ou bleu ?'
sidebar_position: 16
description: 'Un petit jeu de hasard qui réunit les notions principales de Python.'
---

<!-- cspell:ignore Rossum Novmicro -->

# Mini-projet : rouge ou bleu ?

Les pages précédentes montrent une notion à la fois. Un vrai programme en mélange plusieurs. Celui-ci est un jeu de pile ou face avec des couleurs : parier sur le rouge ou le bleu, puis laisser la carte tirer au sort.

**Matériel** : la carte seule, aucun montage. **Durée** : environ 40 minutes.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance le jeu sur une carte affichée dans la page.

## Le programme

Le bouton A parie sur le rouge, le bouton B sur le bleu. La LED montre ce choix, puis la couleur tirée au sort. La console écrit `Gagné !` si les deux couleurs sont les mêmes, `Perdu !` sinon.

```python file=.external/micropython-steami-sample/examples/inovmicro/t06-bases-micropython/main.py simuler consigne="Appuyer sur A pour parier sur le rouge, sur B pour parier sur le bleu. Lire ensuite le texte affiché : gagné ou perdu ?"

```

**Dossier** : <LienSample id="inovmicro/t06-bases-micropython" />.

![Deux vues du bas de la carte simulée : bouton A appuyé, LED rouge ; bouton B appuyé, LED bleue](/img/software/fiches/duel-rouge-bleu.webp)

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

Pour aller encore plus loin, arrêter la partie après cinq victoires **ou** dix manches, avec [et, ou, non](/docs/software/micropython/apprendre/bases/et-ou-non). Une seule notion ne sert pas ici : [une boucle dans une boucle](/docs/software/micropython/apprendre/bases/boucles-imbriquees). Elle attend un autre projet.

## Pour comprendre

- [Python](https://fr.wikipedia.org/wiki/Python_%28langage%29) : un langage créé par Guido van Rossum, et nommé d'après les Monty Python, pas d'après le serpent.
- [MicroPython](https://fr.wikipedia.org/wiki/MicroPython) : le Python des petites cartes électroniques.

_D'après la fiche [Découvrir les bases de MicroPython](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/t06-bases-micropython) du Wiki@LAB, qui propose aussi un déroulé pour la classe. Projet I-Novmicro #2, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._

**La suite** : [Sept secondes, pile](/docs/software/micropython/projets/jeux/sept-secondes), un premier projet court, avec un défi. Tous les autres sont dans [Réaliser un projet](/docs/software/micropython/projets).
