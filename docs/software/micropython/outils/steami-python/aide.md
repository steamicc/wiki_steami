---
title: Aide et référence
sidebar_position: 3
description: Écrire un programme MicroPython avec l'aide de l'éditeur STeaMi Python, noms et valeurs proposés pendant la frappe, paramètres, explication au survol et onglet Référence.
---

<!-- cspell:ignore Échap -->

import TOCInline from '@theme/TOCInline';

# Aide et référence

L'éditeur aide à écrire le programme de deux façons : il propose les noms pendant la frappe, et l'onglet **Référence** montre ce que la carte sait faire. Les explications sont en français, et aucune carte n'est nécessaire.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Pendant la frappe

Une liste de noms s'ouvre après un point, ou après deux lettres. Les plus utiles viennent en premier, et une phrase explique le nom choisi.

![Le code « capteur. » et la liste ouverte dessous : read() est choisi, avec la phrase « Donne la distance en millimètres, ou -1 sans objet en vue », puis error(), cm(), begin(), chip(), is_available() et status()](/img/software/steami-python/completion.webp)

| Touche                 | Effet                           |
| ---------------------- | ------------------------------- |
| Flèches haut et bas    | choisir un autre nom            |
| Entrée ou Tab, ou clic | écrire le nom choisi            |
| Échap                  | fermer la liste                 |
| Ctrl+Espace            | ouvrir la liste sans rien taper |

Quand le nom est déjà écrit en entier, comme `print`, **Entrée** passe simplement à la ligne, sauf après un point, où elle le choisit. **Tab** choisit toujours le nom : il ajoute les parenthèses et, s'il manque, l'import.

En début de ligne, la liste ne garde que ce qui peut y servir seul : `print()` y est proposé, mais `len()` ne l'est qu'à l'intérieur d'une ligne, par exemple après `=`.

Après un point, l'éditeur propose ce que sait faire l'objet : il le déduit du programme, par exemple de la ligne `capteur = Distance()`. Les textes et les listes de Python sont aussi reconnus : après `noms = ["Ana", "Leo"]`, `noms.` propose `append()`, `pop()`, `insert()`, etc. Les classes écrites dans le programme ou dans un autre fichier du projet le sont également : après `r = Robot()`, `r.` propose les méthodes de `Robot`, et `self.` fait de même à l'intérieur de la classe.

Quand l'éditeur ne reconnaît pas l'objet, par exemple le paramètre d'une fonction, la liste ne s'ouvre pas après le point. Écrire deux lettres de plus propose alors ce que savent faire les textes, les listes et les dictionnaires.

### Les noms à importer

La liste propose aussi des noms que le programme n'a pas encore importés, avec leur module écrit en gris à droite. Choisir un de ces noms ajoute l'import en haut du programme ; Ctrl+Z retire les deux d'un coup.

![Le code « ecran = Scr » et la liste ouverte dessous : Screen(), avec le module steami à droite et la phrase « Affiche du texte, des mesures et des dessins »](/img/software/steami-python/imports.webp)

Les noms des autres fichiers du projet sont proposés de la même façon : si `robot.py` contient la classe `Robot`, la choisir ajoute `from robot import Robot`.

## Les paramètres d'une fonction

Entre les parenthèses d'une fonction connue, une bulle rappelle ses paramètres. Celui qui est en train d'être écrit est en gras. Un paramètre suivi de `=` a déjà une valeur : il peut être omis. Une fois les paramètres obligatoires écrits, la liste propose les autres par leur nom, par exemple `color=` avec la mention « Facultatif : GRAY par défaut. »

![Le code « ecran.text("Bonjour", » et la bulle dessous : text(text, at='CENTER', color=WHITE, scale=1), avec at en gras, et la phrase « Écrit un texte au centre, ou vers un bord »](/img/software/steami-python/parametres.webp)

## Les valeurs attendues

Quand une fonction attend une valeur parmi quelques-unes, la liste s'ouvre seule et les propose :

![Le code « ecran.title("Bonjour", color= » et la liste ouverte dessous : RED est choisi, avec la mention « Rouge », puis GREEN, BLUE, YELLOW, WHITE, LIGHT, GRAY, DARK et BLACK, chacune avec le module steami_screen à droite](/img/software/steami-python/valeurs.webp)

| Code                      | Valeurs proposées                        |
| ------------------------- | ---------------------------------------- |
| `ecran.title("…", color=` | les couleurs de l'écran : `RED`, etc.    |
| `led.on(`                 | les couleurs de la LED : `Led.RED`, etc. |
| `boutons.is_pressed(`     | les noms des boutons : `'A'`, etc.       |
| `Pin("P0", mode=`         | les modes d'une broche : `Pin.OUT`, etc. |

Si la valeur choisie n'est pas encore importée, l'éditeur ajoute aussi son [import](#les-noms-à-importer).

La liste s'ouvre aussi après `==`, quand l'éditeur connaît les résultats possibles : `if geste.read() ==` propose `Gesture.LEFT`, `Gesture.RIGHT`, etc. (le capteur de gestes n'existe que sur les V1a et V1b).

Ces propositions sont une aide, pas un contrôle : l'éditeur ne signale pas une valeur qui ne convient pas.

## Comprendre un nom du programme

Laisser la souris sur un nom du programme affiche ses paramètres et ce qu'il fait. Cela marche aussi dans l'aperçu d'un [exemple](./exemples.md). **Voir dans la référence** ouvre la fiche correspondante.

Sur une variable, la bulle dit ce qu'elle contient : « Nombre entier » pour `mesure = capteur.read()`, « Liste de textes » pour `noms = ["Ana", "Leo"]`.

![La souris sur title, dans ecran.title("Temperature") : une bulle affiche title(text, color=GRAY), « Écrit un titre en haut », et le lien Voir dans la référence](/img/software/steami-python/survol.webp)

## L'onglet Référence

L'onglet **Référence**, dans le panneau de gauche, range les fonctions par usage : écran, boutons, LED et son, capteurs, radio et fichiers, temps, modules Jacdac, bases de Python.

<img src="/img/software/steami-python/reference.webp" alt="L'onglet Référence : le champ « Que doit faire la carte ? », puis les groupes Écran, Boutons, LED et son, et Capteurs, avec leurs fiches" width="232" />

Cliquer sur une ligne ouvre sa **fiche** : les fonctions, leurs paramètres, une phrase pour chacune et un lien vers la page du wiki. **En savoir plus** et **Autres fonctions** déplient le reste.

<img src="/img/software/steami-python/reference-fiche.webp" alt="La fiche Distance : le lien Toutes les fonctions, les fonctions read() et cm() avec un bouton Insérer chacune, et un lien vers la page Distance du wiki STeaMi" width="232" />

La mention **V1a et V1b** signale un composant absent de la V1c (voir [Révisions de la carte](../../../../hardware/revisions.md)).

## Chercher et insérer une ligne

![La recherche « distance » et son résultat inséré, avec 4 pastilles : 1 le champ de recherche, 2 le bouton Insérer de read(), 3 le message « Ligne ajoutée au curseur. Ajouté aussi : l'import de Distance et la ligne distance = Distance() », 4 le bouton Annuler ; dans le code, les trois lignes changées sont surlignées](/img/software/steami-python/insertion.webp)

1. Dans le code, placer le curseur là où la ligne doit aller.
2. Écrire dans le champ **Que doit faire la carte ?** (1) un verbe, un capteur ou le nom d'une fonction : « allumer », « distance », « title ». Les accents ne comptent pas.
3. Cliquer sur **Insérer** (2). L'éditeur ajoute la ligne et, s'ils manquent, l'import et la création de l'objet. Un objet déjà créé par le programme est réutilisé.
4. Lire le message au-dessus du code (3) : il dit ce qui a été ajouté, et où. **Annuler** (4) ou Ctrl+Z retire le tout.

La ligne ne va pas toujours exactement au curseur : l'éditeur la place à un endroit où elle s'exécute, par exemple dans une boucle sans fin plutôt qu'après. Quand aucune place ne convient, il n'ajoute rien et explique pourquoi.

La ligne insérée est un point de départ : `mesure = distance.read()` lit la distance, mais ne l'affiche pas. Ajouter `print(mesure)` pour la voir dans la [console](./console.md).

## Les touches du code

L'éditeur colore le Python, garde le décalage d'une ligne à la suivante et numérote les lignes. Tab décale une ligne de quatre espaces, Maj+Tab la ramène. Ctrl+Z annule la dernière modification ; chaque fichier a son propre historique.

Tab sert au code, et à accepter le nom proposé : pour sortir de la zone de code au clavier, appuyer sur Échap, puis sur Tab.

## Voir aussi

- [Les exemples](./exemples.md) : partir d'un programme complet plutôt que d'une ligne.
- [Console et erreurs](./console.md) : comprendre ce qui ne marche pas.
- [Explorer la carte en MicroPython](../../explorer/index.md) : toutes les mesures de la carte, expliquées.
