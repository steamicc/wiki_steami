---
title: Des blocs au code
sidebar_position: 5
description: Lire le MicroPython produit par les blocs de vittascience.steami.cc, bloc par bloc, et passer à la programmation en texte.
---

import TOCInline from '@theme/TOCInline';

# Des blocs au code

Chaque programme en blocs est un programme MicroPython. Le lire aide à passer des blocs au texte, et à retrouver ses programmes dans les pages [MicroPython](../../micropython/index.md) du wiki.

Sur cette page, comme dans toute la section, les onglets **Blocs** et **MicroPython** au-dessus de chaque programme passent de l'un à l'autre. L'onglet **MicroPython** montre le code que le site produit à partir de ces blocs.

<TOCInline toc={toc} />

## Lire le code produit

Le mode mixte (voir [Utiliser Vittascience](../outils/index.md#les-modes-blocs-mixte-et-code)) montre aussi le code à côté des blocs. Voici le [premier programme](../demarrer/premier-essai.md), à lire dans ses deux onglets :

<Blocs sample="carte/premier-programme" alt="Programme en blocs : répéter indéfiniment effacer l'écran, afficher le titre Bonjour, afficher la valeur arrondie de la température avec 1 décimale en °C, actualiser l'écran, écrire la température dans la console, attendre 1 seconde" />

Son code a trois parties :

1. **Les imports** : `from steami import Screen` charge la partie de la bibliothèque `steami` dont les blocs ont besoin, et `import utime` le module du temps, pour **attendre 1 seconde**.
2. **La préparation** : `steami_screen = Screen()` crée l'objet qui dessine, puis `steami_screen.begin()` allume l'écran. Le site ajoute ces lignes une seule fois, même si plusieurs blocs utilisent l'écran.
3. **Le programme** : les blocs de **Au démarrage** s'exécutent une fois, puis ceux de **Répéter indéfiniment** dans une boucle `while True:`. Ici, **Au démarrage** est vide : le code passe directement à la boucle.

Chaque bloc de la carte devient un appel de méthode : **[Écran] afficher le titre** devient `steami_screen.title(...)`, **[BME280] température** devient `steami_temperature.read()`. Les pages MicroPython décrivent ces méthodes : [`Screen`](../../micropython/explorer/ecran/index.md), [`Temperature`](../../micropython/explorer/environnement/index.md).

## Bloc par bloc

Les blocs des catégories générales (boucles, logique, variables, texte) deviennent les mots du langage Python :

| Bloc                                       | Code MicroPython                        |
| ------------------------------------------ | --------------------------------------- |
| **Au démarrage**                           | les lignes avant la boucle              |
| **Répéter indéfiniment**                   | `while True:`                           |
| **attendre …** (secondes ou millisecondes) | `utime.sleep(…)` ou `utime.sleep_ms(…)` |
| **si … alors**, **sinon**                  | `if …:`, `else:`                        |
| **affecter à … la valeur …**               | `nom = …`                               |
| **nul**                                    | `None`                                  |
| **quitter la boucle**                      | `break`                                 |
| **créer le texte**                         | `'…' + str(…)`                          |
| **écrire dans la console**                 | `print(…)`                              |
| **définir … avec : …**, **retour**         | `def nom(…):`, `return …`               |

En Python, l'indentation, c'est-à-dire le décalage des lignes vers la droite, montre ce qui est à l'intérieur d'un bloc : les blocs emboîtés dans **si … alors** deviennent les lignes décalées sous le `if`.

### Si … sinon

<Blocs sample="io/lire-boutons" alt="Programme en blocs : répéter indéfiniment, si le bouton A est appuyé alors allumer la LED rouge sinon éteindre la LED rouge ; la même chose avec le bouton B et la LED verte, puis avec le bouton Menu et la LED bleue" />

Le bloc **si … alors … sinon** devient `if …:` suivi des lignes à exécuter quand la condition est vraie, puis `else:` suivi des autres. Les choix d'un menu deviennent des valeurs du code : le bouton **A** devient le texte `'A'`, la LED **rouge** devient la constante `Led.RED`.

### Variable, nul et sortie de boucle

<Blocs sample="io/attendre-un-appui" alt="Programme en blocs : au démarrage, écrire Appuyer sur un bouton (MENU pour finir) dans la console ; répéter indéfiniment, affecter à nom la valeur attendre un appui pendant 10000 ms et renvoyer le bouton, si nom = nul alors écrire Aucun appui depuis 10 s : fin et quitter la boucle, écrire Bouton suivi du nom dans la console, si nom = MENU alors quitter la boucle" />

- **affecter à nom la valeur …** devient `nom = ...` : la variable garde le nom du bouton appuyé.
- **nul** devient `None`, la valeur que donne **attendre un appui pendant … ms et renvoyer le bouton** quand le délai passe sans appui.
- **quitter la boucle** devient `break` : la boucle `while True:` s'arrête, et le programme avec elle.
- **créer le texte** colle les morceaux avec `+`. `str(nom)` transforme la valeur en texte avant de la coller.

### Fonction et retour

<Blocs sample="boussole/inclinee" alt="Programme en blocs : une fonction degres qui écrit un cap arrondi suivi de °, ou nan ; au démarrage, écrire Boussole prête dans la console ; répéter indéfiniment, si le bouton Menu a été appuyé, écrire la consigne dans la console puis, si calibrer la boussole pendant 12 s sans enregistrer a réussi, écrire Calibration terminée, sinon écrire qu'un axe n'a pas assez tourné ; affecter à a_plat le cap, affecter à compense le cap corrigé de l'inclinaison, écrire à plat et compensé avec les deux caps dans la console, attendre 500 millisecondes" />

- Le bloc **définir** de la fonction `degres`, avec son paramètre `cap`, devient `def degres(cap):`, et le bloc **retour** devient `return`. Le programme appelle ensuite `degres(a_plat)` et `degres(compense)` : la même mise en forme sert pour les deux caps.
- Le bloc **test … si vrai … si faux** tient sur une ligne : `'nan' if cap != cap else ...`.
- `cap != cap` repère la valeur `nan` (« pas un nombre »), que donne la boussole quand il lui manque un capteur : c'est la seule valeur différente d'elle-même.
- La fonction est écrite avant la boucle, qui l'appelle.

## Du code aux blocs

En mode code, le texte se modifie à la main. Le site traduit alors le code en blocs : il y parvient pour le code qu'il sait produire, mais pas pour tout le Python. Une ligne sans bloc équivalent devient un bloc **Code non traduit**, qui garde la ligne telle quelle.

Le bouton **Ouvrir dans Vittascience** des pages MicroPython du wiki ouvre leur programme sur ce site, traduit de la même façon : voir [Ouvrir dans Vittascience](../../micropython/outils/vittascience/index.md#tester-sur-vittascience).

## Écrire le programme à la main {#aller-plus-loin-en-micropython}

Le programme qui attend un appui existe aussi écrit à la main, dans [Attendre un appui](/docs/software/micropython/explorer/led-boutons/boutons/attendre) en MicroPython. Il fait la même chose, mais s'écrit un peu autrement :

```python file=.external/micropython-steami-sample/examples/io/attendre-un-appui/main.py

```

- Les objets portent un nom choisi (`boutons`) plutôt que le nom donné par le site (`steami_buttons`).
- `nom is None` est la façon habituelle en Python de tester **nul**.
- `print('Bouton', nom)` écrit plusieurs valeurs séparées par une espace, sans les coller avec `+` ni passer par `str()`.

Ce que les blocs ne font pas se programme en MicroPython, dans le mode code du site ou avec [mpremote](../../micropython/outils/mpremote/index.md) : les bus I2C et SPI, les timers et les interruptions, la mise en veille, plusieurs tâches à la fois. Voir [Mémoire, timers et veille](../../micropython/explorer/avance/index.md).

## Voir aussi

- [Bases de Python](../../micropython/apprendre/bases/index.md) : les mots du langage, une notion à la fois.
- [MicroPython](../../micropython/index.md) : la bibliothèque `steami` et ses pilotes.

**La suite** : [Réaliser un projet](/docs/software/blocs/projets), en blocs, ou les [Bases de Python](/docs/software/micropython/apprendre/bases) pour continuer en texte.
