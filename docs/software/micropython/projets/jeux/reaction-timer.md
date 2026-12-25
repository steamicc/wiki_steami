---
title: Le chronomètre de réaction
sidebar_position: 9
description: "Appuyer dès que GO ! s'écrit dans la console : combien de millisecondes ?"
---

<!-- cspell:ignore activites projets appuye getrandbits -->

# Le chronomètre de réaction

Mesurer ses réflexes : appuyer le plus vite possible quand le signal apparaît. La carte donne le temps de réaction, en millisecondes. 1000 millisecondes font une seconde.

**Matériel** : la carte seule.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance le jeu dans la page.

## Jouer

[![D'abord une attente dont la durée change à chaque fois, puis le signal, puis l'appui. Le temps de réaction va du signal à l'appui](/img/diagrams/projet-reaction.svg)](pathname:///img/diagrams/projet-reaction.svg)

1. Regarder la console, le pouce près de la croix, sans appuyer.
2. Quand `GO !` s'écrit, appuyer le plus vite possible sur n'importe quelle direction.
3. Lire son temps, puis attendre la manche suivante.
4. Après cinq manches, lire son meilleur temps et sa moyenne.

Appuyer avant `GO !` est un faux départ : la manche ne compte pas.

## Dans la console

Pour chaque manche, le bouton appuyé et le temps, par exemple `Temps de réaction : 254 ms`. À la fin, le nombre de manches valables, le meilleur temps et la moyenne.

## Le programme

```python file=.external/micropython-steami-sample/examples/mcp23009e/reaction-timer/main.py simuler consigne="Attendre que GO ! s'écrive, puis appuyer le plus vite possible sur la croix."

```

## Comprendre le programme

- **Pourquoi l'attente change-t-elle à chaque fois ?** Pour empêcher de deviner. Elle est tirée au hasard, entre une et cinq secondes environ.
- **Comment mesurer le temps de réaction ?** Le programme note l'heure quand il écrit `GO !`, puis à l'appui, avec `ticks_ms()`. `ticks_diff()` donne la différence.
- **Qu'est-ce qu'une interruption ?** Le programme ne passe pas son temps à regarder le bouton. C'est l'appui qui le prévient, en lançant une petite fonction qui note l'heure. `fabriquer_callback()` en prépare une par direction.
- **La mesure est-elle exacte ?** À peu près : elle comprend aussi le court délai d'affichage de `GO !` dans la console.

**Dossier** : <LienSample id="mcp23009e/reaction-timer" />.

**En Arduino** : [Le chronomètre de réaction](/docs/software/arduino/projets/jeux/reaction-timer) donne le départ avec la LED RGB, se joue avec le seul bouton haut, sans faux départ, et enchaîne les manches sans fin.

**Pour comprendre** : [Boutons et D-PAD](/docs/software/micropython/explorer/led-boutons/boutons).
