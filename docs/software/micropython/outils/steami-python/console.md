---
title: Console et erreurs
sidebar_position: 6
description: Lire la sortie d'un programme, taper des commandes MicroPython et comprendre une erreur dans l'éditeur STeaMi Python.
---

import TOCInline from '@theme/TOCInline';

# Console et erreurs

<TOCInline toc={toc} maxHeadingLevel={2} />

## Lire la sortie du programme

L'onglet **Console**, sous le code, affiche ce que le programme écrit avec `print()`. Il suit la dernière ligne. Remonter dans le texte met l'affichage en pause ; revenir en bas le relance.

Seules les 2 000 dernières lignes restent : un programme qui affiche sans pause dans une boucle chasse vite les premières. La corbeille, à droite des onglets, vide la console sans arrêter le programme.

## Taper une commande

Quand aucun programme ne tourne, la ligne `>>>` sous la console envoie une commande à la carte, qui répond aussitôt. Elle ne marche pas avec le [simulateur](./simulateur.md) : elle affiche alors « Seulement sur la carte ». C'est le **REPL**, la console interactive de MicroPython.

![La console : la commande print('Bonjour') a affiché Bonjour, 20 + 22 a donné 42 ; dans la ligne de commande, une boucle for de deux lignes est prête à partir](/img/software/steami-python/console.webp)

| Touche     | Effet                                                                 |
| ---------- | --------------------------------------------------------------------- |
| Entrée     | envoyer la commande                                                   |
| Maj+Entrée | aller à la ligne sans envoyer, pour écrire une boucle ou une fonction |
| ↑ et ↓     | retrouver les commandes précédentes                                   |
| Ctrl+C     | interrompre la commande en cours                                      |
| Ctrl+D     | redémarrer la carte et lancer le `main.py` qui y est enregistré       |

Les boutons **Ctrl-C** et **Ctrl-D** font la même chose à la souris.

Après un essai, les variables du programme sont encore en mémoire : une fois le programme arrêté, taper leur nom donne leur dernière valeur.

## Comprendre une erreur

Quand un programme s'arrête sur une erreur, la carte envoie un message en anglais. L'éditeur l'explique en français au-dessus, avec ce qu'il faut vérifier :

![Une erreur expliquée : sur fond rouge, « Nom inconnu : temp », le conseil de vérifier l'orthographe et le bouton Voir la ligne 8 de main.py ; dessous, le message d'origine NameError ; au-dessus, la ligne 8 du code est surlignée](/img/software/steami-python/erreur.webp)

**Voir la ligne …** ouvre le bon fichier et surligne la ligne. Dans cet exemple, le programme range la température dans `t`, puis l'affiche sous le nom `temp`, qui n'existe pas.

La ligne indiquée est celle où Python a dû s'arrêter. La faute est parfois juste avant, comme une parenthèse restée ouverte sur la ligne précédente.

Les erreurs les plus courantes :

| Message de la carte | Explication de l'éditeur                         | À vérifier en premier                                       |
| ------------------- | ------------------------------------------------ | ----------------------------------------------------------- |
| `SyntaxError`       | Erreur d'écriture du code                        | les deux-points, les parenthèses et les guillemets          |
| `IndentationError`  | Décalage incorrect au début d'une ligne          | le même décalage pour toutes les lignes d'un bloc           |
| `NameError`         | Nom inconnu                                      | l'orthographe, les majuscules, l'`import` oublié            |
| `AttributeError`    | Nom inconnu après un point                       | le nom de la fonction, et l'objet devant le point           |
| `ImportError`       | Module absent de la carte                        | un module fait pour l'ordinateur, comme `numpy`             |
| `TypeError`         | Appel incorrect, ou opération impossible         | le nombre de valeurs ; un texte additionné à un nombre      |
| `ValueError`        | Valeur refusée                                   | la valeur donnée à la fonction                              |
| `OSError`           | Un composant ne répond pas, fichier introuvable… | le branchement ou l'adresse du composant, le nom du fichier |
| `MemoryError`       | Mémoire de la carte pleine                       | une liste qui grandit sans fin                              |

## Voir aussi

- [Les courbes](./courbes.md) : tracer les nombres de la console.
- [Mémoire](../../avance/memoire.md) : quand la mémoire de la carte est pleine.
