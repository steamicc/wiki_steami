---
title: La serrure à combinaison
sidebar_position: 9
description: 'Un code secret à saisir au D-PAD.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# La serrure à combinaison

Fabriquer une serrure qui s'ouvre avec un code secret : cinq directions à faire dans le bon ordre.

**Matériel** : la carte seule.

## Essayer

[![Le code est haut, haut, bas, gauche, droite. Cinq appuis justes ouvrent la serrure. À la première erreur, il faut tout recommencer](/img/diagrams/projet-serrure.svg)](pathname:///img/diagrams/projet-serrure.svg)

1. Faire le code avec la croix : **haut, haut, bas, gauche, droite**.
2. Lire la console : `OUVERT` si tout est juste.
3. Recommencer en se trompant : `FAUX` s'écrit dès la première erreur, et il faut tout reprendre au début.
4. Changer le code dans `kSecret`, puis le faire deviner à quelqu'un.

## Dans la console

Après chaque appui, la suite déjà faite, par exemple `Saisie : HAUT-HAUT-BAS`. Puis `OUVERT` ou `FAUX`.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/mcp23009e/combination-lock/combination-lock.ino

```

<EssayerExemple id="mcp23009e/combination-lock" source="sample" />

## Comprendre le croquis

- **Comment le croquis vérifie-t-il le code ?** Il compare chaque appui à la direction attendue à cette place. Les appuis précédents étaient justes, sinon tout aurait déjà recommencé.
- **La touche fausse compte-t-elle comme début du code suivant ?** Non. Après haut, haut, haut, il faut reprendre au premier haut.
- **Pourquoi `strcmp()` ?** En C++, `==` comparerait l'endroit où deux textes sont rangés, pas leurs lettres. `strcmp()` compare les lettres.
- **Est-ce une vraie serrure ?** Non : le code est écrit en clair dans le croquis. Qui peut le lire peut ouvrir.

**En MicroPython** : [La serrure à combinaison](/docs/software/micropython/projets/objets/combination-lock), avec le même code secret ; les noms des boutons y sont en anglais (`UP-UP-DOWN`).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/arduino/explorer/led-boutons/boutons).
