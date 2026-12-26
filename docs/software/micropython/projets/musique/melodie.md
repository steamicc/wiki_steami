---
title: Trois mélodies
sidebar_position: 2
description: 'Joyeuse, triste ou épique, au choix des boutons A, B et MENU.'
---

<!-- cspell:ignore activites projets -->

# Trois mélodies

Jouer trois mélodies avec trois boutons, puis composer la sienne.

**Matériel** : la carte seule.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, joue les trois mélodies dans la page.

## Écouter

[![Une mélodie est une suite de notes. Chaque note a une fréquence, qui fait sa hauteur, et une durée. Un court silence sépare les notes](/img/diagrams/projet-notes.svg)](pathname:///img/diagrams/projet-notes.svg)

1. Appuyer sur le **bouton A** : une mélodie joyeuse.
2. Appuyer sur le **bouton B** : une mélodie triste.
3. Appuyer sur le **bouton MENU** : une mélodie épique.
4. Changer des nombres dans une des trois listes, puis relancer pour entendre le résultat.

## Le programme

```python file=.external/micropython-steami-sample/examples/io/melodie/main.py simuler consigne="Activer le son, puis choisir la mélodie : A pour joyeuse, B pour triste, MENU pour épique."

```

## Comprendre le programme

- **Comment une mélodie est-elle écrite ?** C'est une liste de notes. Chaque note a deux nombres : sa **fréquence** en hertz, puis sa **durée** en millisecondes. Une fréquence de 0 est un silence : en glisser un court entre deux notes identiques, pour les entendre séparées.
- **Comment choisir une fréquence ?** Plus elle est grande, plus le son est aigu. Le la du milieu vaut 440 ; deux fois plus, 880, donne encore un la, une octave plus haut.
- **Pourquoi l'une paraît-elle triste et l'autre joyeuse ?** Comparer les durées : les notes de la mélodie triste sont longues, celles de la joyeuse courtes et plus aiguës.

**Dossier** : <LienSample id="io/melodie" />.

**En Arduino** : [Trois mélodies](/docs/software/arduino/projets/musique/melodie).

**Pour comprendre** : [Buzzer](/docs/software/micropython/explorer/son/buzzer).
