---
title: Lire les boutons
sidebar_position: 2
description: 'Un duel de réflexes : le premier qui appuie allume sa LED.'
---

<!-- cspell:ignore elif Novmicro -->

# Lire les boutons

Appeler l'ascenseur, sonner à une porte, demander l'arrêt du bus, sauter dans un jeu vidéo : chaque fois, un doigt appuie sur un **bouton-poussoir**, et quelque chose se produit. Tant que le doigt appuie, deux contacts se touchent et le courant passe. Quand il lâche, un ressort les sépare.

La STeaMi porte trois de ces boutons sur sa face avant : **A**, **B** et **MENU**. De quoi organiser un duel de réflexes, comme dans un jeu télévisé.

**Matériel** : la carte seule, aucun montage. **Durée** : environ 25 minutes, à deux joueurs et un arbitre.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance le duel sur une carte affichée dans la page.

![La carte STeaMi vue de face : le bouton multidirectionnel à gauche, les trois boutons-poussoirs sous l'écran](/img/software/fiches/bouton.webp)

## Le duel de réflexes

L'arbitre dit « Top ! ». Le premier qui appuie allume sa LED : rouge pour le bouton A, bleue pour le bouton B. L'autre bouton est alors sans effet. Quand les deux boutons sont relâchés, la LED s'éteint et un nouveau tour commence.

```python file=.external/micropython-steami-sample/examples/inovmicro/i03-boutons/main.py simuler consigne="Garder le doigt sur A (LED rouge) ou sur B (LED bleue), puis relâcher."

```

**Dossier** : <LienSample id="inovmicro/i03-boutons" />.

![Deux vues du bas de la carte simulée : bouton A appuyé, LED rouge ; bouton B appuyé, LED bleue](/img/software/fiches/duel-rouge-bleu.webp)

## Comment ça marche

- **La préparation** : `Buttons()` représente les boutons et `begin()` les prépare. `Led()` représente la LED.
- **La lecture** : `boutons.is_pressed('A')` vaut `True` si le bouton A est tenu en ce moment, `False` sinon. Même chose pour B.
- **La décision** : le bloc `if` / `elif` / `elif` examine trois cas, dans l'ordre : les deux boutons sont relâchés, A est appuyé, B est appuyé.
- **Le drapeau** : `tour_libre` retient si quelqu'un a déjà gagné. Le premier appui le passe à `False`, et les deux derniers cas deviennent impossibles. Il revient à `True` quand les deux boutons sont relâchés.
- **La pause** : `sleep_ms(20)` espace les lectures. Si les deux joueurs appuient pendant la même pause, c'est A qui gagne, parce que le programme le teste en premier.
- **L'arrêt** : la partie `finally:` éteint la LED quand le programme est interrompu.

`is_pressed()` dit si le bouton est tenu **en ce moment**. `was_pressed()` dit s'il **a été appuyé** depuis la dernière question : chaque appui ne compte qu'une fois, même si le doigt reste dessus. C'est la fonction à choisir pour compter des appuis.

## À essayer

1. Remplacer `Led.BLUE` par `Led.GREEN` : le joueur B gagne en vert.
2. Tester B avant A, en échangeant les deux blocs `elif` : l'avantage change de camp.
3. Changer la pause de 20 pour 1000 : un appui bref passe inaperçu entre deux lectures.

**Défi** : compter les tours gagnés par chaque joueur et écrire le score dans la console.

<details>
<summary>Une solution</summary>

```python norun
# Avant la boucle, à côté de tour_libre = True
score_a = 0
score_b = 0

# Dans le cas du bouton A, juste après leds.on(Led.RED)
score_a = score_a + 1
print('A :', score_a, ' B :', score_b)

# Dans le cas du bouton B, juste après leds.on(Led.BLUE)
score_b = score_b + 1
print('A :', score_a, ' B :', score_b)
```

</details>

<a id="par-les-broches"></a>La page [Boutons et D-PAD](/docs/software/micropython/explorer/led-boutons/boutons) présente les sept boutons de la carte, avec les quatre directions. Pour les lire sans la bibliothèque, voir [Sans les classes de la bibliothèque](/docs/software/micropython/explorer/led-boutons/boutons/pilote).

## Pour comprendre

- [Bouton-poussoir](https://fr.wikipedia.org/wiki/Bouton-poussoir) : les différents types de boutons et leurs usages.
- [Automate fini](https://fr.wikipedia.org/wiki/Automate_fini) : un programme qui passe d'un état à l'autre, comme ici « tour libre » et « tour gagné ». Les ascenseurs et les distributeurs fonctionnent ainsi.

_D'après la fiche [Utiliser des boutons-poussoirs](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i03-boutons) du Wiki@LAB, qui propose aussi un déroulé pour la classe. Projet I-Novmicro #2, adapté de Let's STEAM, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._

**La suite** : [Jouer un son](/docs/software/micropython/apprendre/premiers-programmes/son)
