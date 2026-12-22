---
title: Le jeu de Simon
sidebar_position: 10
description: "Répéter au D-PAD une suite de directions qui s'allonge."
---

<!-- cspell:ignore activites projets getrandbits reussi -->

# Le jeu de Simon

Un jeu de mémoire : la console écrit une suite de directions, à refaire avec le D-PAD sans la relire. La suite s'allonge d'une direction à chaque manche, et la partie s'arrête à la première erreur.

**Ce qu'on observe** : la console écrit `Jeu de Simon` et `Refaire la séquence avec le D-PAD.` Chaque manche écrit `Séquence :`, puis une suite de directions, une par ligne toutes les demi-secondes, par exemple `UP`, puis `À répéter :`. Il faut alors refaire la suite avec le D-PAD, un bouton à la fois : chaque bouton relâché écrit `Appui : UP`. Si toute la suite est juste, la console écrit `Correct ! Score : 1` et une ligne de tirets, et la manche suivante, 0,8 s plus tard, reprend la même suite, plus une direction tirée au hasard. Au premier bouton faux, la console écrit `Mauvaise séquence !` et `Score final :` suivi du score, et **le programme s'arrête** : le bouton **Essayer sur la carte** relance une partie. Le jeu ne limite pas le temps de réponse. Ni la LED ni le buzzer ne servent : la suite reste écrite dans la console, et le jeu n'exerce la mémoire qu'à condition de ne pas la relire. Si le D-PAD ne répond pas, la console écrit `D-PAD absent :` suivi de la raison, et le programme s'arrête.

```python file=.external/micropython-steami-sample/examples/mcp23009e/simon/main.py

```

**Dossier** : <LienSample id="mcp23009e/simon" />.

**Comment ça marche** : la suite est la liste `sequence`, qui grandit d'une direction à chaque manche réussie ; `score` compte les manches réussies. La nouvelle direction est tirée avec `getrandbits(8) % len(NOMS)` : un nombre de 0 à 255, ramené de 0 à 3, avec la même chance pour chaque direction, puisque 256 est un multiple de 4. La saisie passe par `attendre_bouton()`, qui attend que les flèches soient relâchées, puis qu'une flèche soit enfoncée (`boutons.is_pressed()`, lue toutes les 20 ms) et relâchée : un bouton compte une fois par appui, au relâchement, et si deux boutons sont enfoncés ensemble, le premier de la liste `NOMS` (haut, bas, gauche, droite) l'emporte. Pour chaque direction attendue, le programme compare le bouton reçu à `attendu` ; au premier écart, `reussi` passe à `False` et la boucle sort.

**En Arduino** : [Le jeu de Simon](/docs/software/arduino/projets/jeux/simon) suit la même règle, mais montre la suite avec les couleurs de la LED RGB, et recommence une partie après une erreur.

**Pour comprendre** : [Boutons et D-PAD](/docs/software/micropython/explorer/led-boutons/boutons).
