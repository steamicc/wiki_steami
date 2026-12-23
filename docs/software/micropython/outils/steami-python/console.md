---
title: Console et erreurs
sidebar_position: 6
description: Lire la sortie d'un programme, taper des commandes MicroPython, répondre à un programme, repérer une erreur pendant la frappe et la comprendre au lancement dans l'éditeur STeaMi Python.
---

<!-- cspell:ignore pritn randint numpy hypot isqrt randrange pgcd -->

import TOCInline from '@theme/TOCInline';

# Console et erreurs

<TOCInline toc={toc} maxHeadingLevel={2} />

## Lire la sortie du programme

L'onglet **Console**, sous le code, affiche ce que le programme écrit avec `print()`. Il suit la dernière ligne. Remonter dans le texte met l'affichage en pause ; revenir en bas le relance.

Seules les 2 000 dernières lignes restent : un programme qui affiche sans pause dans une boucle chasse vite les premières. La corbeille, à droite des onglets, vide la console sans arrêter le programme.

## Taper une commande

Quand aucun programme ne tourne, la ligne `>>>` sous la console envoie une commande à la carte, qui répond aussitôt. C'est le **REPL**, la console interactive de MicroPython. Avec le [simulateur](./simulateur/index.md), c'est la carte simulée qui répond : `Led().on(Led.RED)` allume sa LED.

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

Le simulateur a trois différences :

- Ctrl+D relance le dernier programme essayé, sur une carte simulée neuve ;
- un programme qui calcule sans pause, comme `while True: pass`, est coupé de force par **Arrêter** : ses variables sont perdues ;
- entre deux commandes, les minuteries (`Timer`) et la radio du programme ne tournent pas.

## Répondre à un programme

`input()` pose une question et attend la réponse. Ce jeu fait deviner un nombre :

```python norun
from random import randint

secret = randint(1, 100)
essai = 0

while essai != secret:
    essai = int(input("Nombre ? "))
    if essai < secret:
        print("Plus grand")
    elif essai > secret:
        print("Plus petit")

print("Gagné !")
```

1. Cliquer sur **Essayer** : « Nombre ? » s'affiche dans la console.
2. Taper un nombre dans la ligne sous la console, puis Entrée. Le programme répond et repose la question.
3. Pour abandonner, cliquer sur **Arrêter**.

![Le jeu dans le simulateur : la console affiche Nombre ? 0, Plus grand, Nombre ? 101, Plus petit, puis Nombre ? ; dessous, la ligne propose « Réponse au programme, puis Entrée »](/img/software/steami-python/console-input.webp)

La même ligne répond à un programme lancé sur la vraie carte. Deux différences :

- la carte refuse les accents dans une réponse : écrire « Zoe » plutôt que « Zoé » ;
- la ligne ne s'ouvre que si un fichier du projet utilise `input()` ou `sys.stdin`.

## Repérer une erreur avant de lancer

L'éditeur relit le programme pendant la frappe. Il souligne la première erreur trouvée, avec une marque dans la marge et un bouton en bas à droite du code. Deux couleurs disent si le programme peut démarrer.

**En rouge**, une erreur d'écriture : le programme ne peut pas démarrer.

![Une parenthèse jamais fermée à la ligne 8 : un triangle rouge dans la marge, la ligne soulignée en rouge, le message « Cette parenthèse n'est jamais fermée. » et le bouton Erreur ligne 8](/img/software/steami-python/erreur-ecriture.webp)

**En orange**, un nom que rien ne crée dans le programme : il peut démarrer, mais s'arrêtera en arrivant à cette ligne.

![pritn écrit à la place de print à la ligne 8 : un rond orange avec un point d'interrogation dans la marge, le message « Nom inconnu : pritn. Peut-être print ? » et le bouton Nom inconnu ligne 8](/img/software/steami-python/erreur-nom.webp)

Pour lire le message, placer le curseur sur la ligne, passer la souris dessus, ou cliquer sur le bouton en bas à droite. Il propose souvent la correction :

| Message                                                                         | À faire                                                                          |
| ------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| « Il manque : à la fin de cette ligne. »                                        | ajouter les deux-points après `if`, `for`, `while` ou `def`                      |
| « Pour comparer, écrire == (deux signes égal). »                                | remplacer `=` par `==` dans la condition                                         |
| « Décaler cette ligne de quatre espaces… »                                      | appuyer sur Tab au début de la ligne                                             |
| « Nom inconnu : sleep. Il manque peut-être un import : from time import sleep » | ajouter cette ligne en haut du programme                                         |
| « Nom inconnu : … Le créer avant de s'en servir… »                              | créer la variable plus haut, ou mettre le mot entre guillemets si c'est un texte |
| « Nom inconnu après led : onn. Peut-être on ? »                                 | corriger le nom écrit après le point                                             |

La marque apparaît environ une demi-seconde après la frappe, un peu plus tard si la ligne est encore en cours d'écriture. Une seule erreur est signalée à la fois, les rouges d'abord : la corriger fait apparaître la suivante. **Essayer** et **Envoyer** restent possibles.

L'éditeur ne voit pas tout : dans le doute, il ne dit rien. C'est le cas des noms d'un fichier qui contient `import *`, ou d'un nom écrit après le paramètre d'une fonction. L'erreur apparaît alors dans la console, au lancement.

### Un nom que la carte n'a pas

Un programme écrit pour un ordinateur utilise parfois un nom absent de MicroPython. Celui-ci mesure le temps mis pour appuyer sur un bouton :

![time.monotonic() à la ligne 8, marqué en orange, avec le message « monotonic n'existe pas dans MicroPython. Utiliser time.ticks_ms() à la place : le temps est en millisecondes, pas en secondes. Pour une durée : time.ticks_diff(fin, debut). »](/img/software/steami-python/erreur-nom-absent.webp)

Le même programme, écrit pour la carte :

```python run
import time
from steami import Buttons

boutons = Buttons()
boutons.begin()

print("Appuyer sur un bouton")
debut = time.ticks_ms()
boutons.wait_for_press()
fin = time.ticks_ms()
print(time.ticks_diff(fin, debut), "ms")
```

`time.ticks_diff()` remplace la soustraction : le compteur de la carte revient à zéro de temps en temps, et `fin - debut` serait alors faux.

Les noms d'ordinateur les plus courants :

| Sur un ordinateur                         | Sur la carte                                                        |
| ----------------------------------------- | ------------------------------------------------------------------- |
| `time.monotonic()`, `time.perf_counter()` | `time.ticks_ms()`, en millisecondes                                 |
| `math.hypot(x, y)`                        | `math.sqrt(x**2 + y**2)`                                            |
| `math.isqrt(n)`                           | `int(math.sqrt(n))`, pour un nombre inférieur à 16 millions         |
| `math.gcd(a, b)`                          | une fonction à écrire, qui calcule le PGCD                          |
| `random.choices(liste, k=3)`              | `random.choice(liste)`, une fois par tirage                         |
| `random.shuffle(liste)`                   | tirer les éléments un par un, avec `random.randrange()` et `.pop()` |

Un nom prévu pour une autre carte est signalé aussi : « machine.TouchPad n'existe pas sur cette carte. »

Un programme prévu à la fois pour la carte et pour un ordinateur, par exemple avec `except ImportError`, n'est pas signalé pour ces noms.

## Comprendre une erreur

Quand un programme s'arrête sur une erreur, la carte ou le simulateur envoie un message en anglais. L'éditeur l'explique en français au-dessus, avec ce qu'il faut vérifier :

![Une erreur expliquée : sur fond rouge, « Nom inconnu : temp », le conseil de vérifier l'orthographe et le bouton Voir la ligne 8 de main.py ; dessous, le message d'origine NameError ; au-dessus, la ligne 8 du code est surlignée, et le nom temp marqué en orange](/img/software/steami-python/erreur.webp)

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
- [Mémoire](../../explorer/avance/memoire.md) : quand la mémoire de la carte est pleine.
