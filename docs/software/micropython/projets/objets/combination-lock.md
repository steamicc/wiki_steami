---
title: La serrure à combinaison
sidebar_position: 9
description: 'Un code secret à saisir au D-PAD.'
---

<!-- cspell:ignore activites projets relachement -->

# La serrure à combinaison

Retrouver le code secret, une suite de cinq directions à saisir au D-PAD. La console écrit `OUVERT` quand la suite est juste, `FAUX` dès la première erreur. Pour choisir son propre code, changer la liste `SECRET`.

**Ce qu'on observe** : la console écrit `Serrure à combinaison` et `Saisir la séquence secrète du D-PAD.` Chaque appui écrit la suite saisie jusque-là, au relâchement du bouton, par exemple `Saisie : UP-UP-DOWN`. Dès qu'un bouton ne correspond pas au code, la console écrit `FAUX` et la saisie repart de zéro. La suite complète, haut, haut, bas, gauche, droite, fait écrire `OUVERT`, et la saisie repart aussi de zéro. La serrure n'ouvre rien : elle écrit seulement le résultat. Boucle sans fin. Si le D-PAD ne répond pas, la console écrit `D-PAD absent :` suivi de la raison, et le programme s'arrête.

```python file=.external/micropython-steami-sample/examples/mcp23009e/combination-lock/main.py

```

**Dossier** : <LienSample id="mcp23009e/combination-lock" />.

**Comment ça marche** : le code secret est la liste `SECRET`, écrite en clair dans le programme. `boutons.begin()` vérifie que l'expandeur répond, puis `boutons.is_pressed(nom)` dit si une flèche est enfoncée. La fonction `attendre_bouton()` attend d'abord que les quatre flèches soient relâchées (`attendre_relachement()`), puis lit les flèches toutes les 20 ms, dans l'ordre haut, bas, gauche, droite, jusqu'à en trouver une enfoncée, attend qu'elle soit relâchée, et seulement alors renvoie son nom. Un bouton compte ainsi une fois par appui, même gardé enfoncé ; si deux boutons sont enfoncés ensemble, le premier de cet ordre l'emporte. La liste `saisie` reçoit chaque nom renvoyé. Après chaque appui, le programme compare `saisie` avec le début de `SECRET` de même longueur : une différence vide `saisie`, et une égalité sur toute la longueur du code déverrouille. Le bouton faux ne compte pas comme premier bouton de la saisie suivante : après `UP-UP-UP`, il faut reprendre au premier haut.

**En Arduino** : [La serrure à combinaison](/docs/software/arduino/projets/objets/combination-lock), avec le même code secret.

**Pour comprendre** : [Boutons et D-PAD](/docs/software/micropython/explorer/led-boutons/boutons).
