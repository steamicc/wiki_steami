---
title: La serrure à combinaison
sidebar_position: 9
description: 'Un code secret à saisir au D-PAD.'
---

<!-- cspell:ignore activites projets relachement -->

# La serrure à combinaison

Fabriquer une serrure qui s'ouvre avec un code secret : cinq directions à faire dans le bon ordre.

**Matériel** : la carte seule.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance la serrure dans la page.

## Essayer

[![Le code est haut, haut, bas, gauche, droite. Cinq appuis justes ouvrent la serrure. À la première erreur, il faut tout recommencer](/img/diagrams/projet-serrure.svg)](pathname:///img/diagrams/projet-serrure.svg)

1. Faire le code avec la croix : **haut, haut, bas, gauche, droite**.
2. Lire la console : `OUVERT` si tout est juste.
3. Recommencer en se trompant : `FAUX` s'écrit dès la première erreur, et il faut tout reprendre au début.
4. Changer le code dans `SECRET`, puis le faire deviner à quelqu'un.

## Dans la console

Après chaque appui, la suite déjà faite, par exemple `Saisie : UP-UP-DOWN` pour haut, haut, bas. Puis `OUVERT` ou `FAUX`.

## Le programme

```python file=.external/micropython-steami-sample/examples/mcp23009e/combination-lock/main.py simuler consigne="Faire la combinaison sur la croix : haut, haut, bas, gauche, droite."

```

## Comprendre le programme

- **Comment le programme vérifie-t-il le code ?** La liste `saisie` retient les appuis. Après chacun, il la compare au début de `SECRET`. À la première différence, il la vide.
- **La touche fausse compte-t-elle comme début du code suivant ?** Non. Après haut, haut, haut, il faut reprendre au premier haut.
- **Est-ce une vraie serrure ?** Non : le code est écrit en clair dans le programme. Qui peut le lire peut ouvrir.

**Dossier** : <LienSample id="mcp23009e/combination-lock" />.

**En Arduino** : [La serrure à combinaison](/docs/software/arduino/projets/objets/combination-lock), avec le même code secret.

**Pour comprendre** : [Boutons et D-PAD](/docs/software/micropython/explorer/led-boutons/boutons).
