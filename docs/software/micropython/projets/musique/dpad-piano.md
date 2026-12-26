---
title: Le piano au D-PAD
sidebar_position: 8
description: "Une note par direction, jouée tant qu'elle est tenue."
---

<!-- cspell:ignore activites projets appuyes frequence relachement -->

# Le piano au D-PAD

Jouer du piano sur la croix, avec quatre notes et deux octaves.

**Matériel** : la carte seule.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, joue le piano dans la page.

## Jouer

[![Les quatre notes de la croix : haut do, droite ré, bas mi, gauche fa](/img/diagrams/projet-piano.svg)](pathname:///img/diagrams/projet-piano.svg)

1. Garder une direction de la croix appuyée : la note dure tant que le bouton est tenu.
2. Appuyer sur une deuxième direction en même temps : la note monte d'une octave.
3. Jouer do, ré, mi, fa, puis fa, mi, ré, do.
4. Appuyer sur le **bouton MENU** pour arrêter.

## Dans la console

La note en cours, par exemple `Note : UP - 262 Hz (octave basse)`.

## Le programme

```python file=.external/micropython-steami-sample/examples/mcp23009e/dpad-piano/main.py simuler consigne="Activer le son, puis tenir une flèche de la croix : elle joue une note."

```

## Comprendre le programme

- **Pourquoi une seule note à la fois ?** Le buzzer ne peut jouer qu'une fréquence. Avec deux directions tenues, le programme garde la première dans l'ordre haut, droite, bas, gauche.
- **Comment monter d'une octave ?** En doublant la fréquence : le do passe de 262 à 523 hertz.
- **Comment la note dure-t-elle aussi longtemps que l'appui ?** `tone()` sans durée lance un son qui ne s'arrête pas tout seul. Le programme le coupe quand le bouton est relâché.

**Dossier** : <LienSample id="mcp23009e/dpad-piano" />.

**En Arduino** : [Le piano au D-PAD](/docs/software/arduino/projets/musique/dpad-piano).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/micropython/explorer/led-boutons/boutons).
