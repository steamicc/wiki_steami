---
title: La serrure à combinaison
sidebar_position: 9
description: 'Un code secret à saisir au D-PAD.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# La serrure à combinaison

Retrouver le code secret, une suite de cinq directions à saisir au D-PAD. La console écrit `OUVERT` quand la suite est juste, `FAUX` dès la première erreur. Pour choisir son propre code, changer le tableau `kSecret`.

**Ce qu'on observe** : la console écrit `Serrure à combinaison`, entre deux lignes de `=`, puis `Saisir la séquence secrète du D-PAD.` Chaque appui, compté au relâchement du bouton, écrit la suite entrée jusque-là, par exemple `Saisie : HAUT-HAUT-BAS`. Dès qu'un bouton ne correspond pas au code, la console écrit `FAUX` et la saisie repart de zéro. La suite complète, `HAUT`, `HAUT`, `BAS`, `GAUCHE`, `DROITE`, fait écrire `OUVERT`, et la saisie repart aussi de zéro. Une ligne vide suit `FAUX` et `OUVERT`. La serrure n'ouvre rien : elle écrit seulement le résultat.

```cpp file=.external/arduino-steami-sample/examples/mcp23009e/combination-lock/combination-lock.ino

```

**Comment ça marche** : le code secret est le tableau `kSecret`, écrit en clair dans le programme. Les boutons se lisent avec `wait_for_button()` (voir [BinaryCounter](/docs/software/arduino/reference/exemples/mcp23009e#binarycounter)). Le tableau `entered` reçoit chaque bouton, et `enteredCount` compte les boutons entrés. Après chaque appui, le programme ne compare que le dernier bouton avec celui du code au même rang : les précédents ont déjà été vérifiés. Une différence remet `enteredCount` à 0 ; un compte égal à la longueur du code déverrouille, et le remet aussi à 0. La saisie ne dépasse donc jamais la longueur du code, qui est la taille de `entered`. Le bouton faux ne compte pas comme premier bouton de la saisie suivante : après `HAUT-HAUT-HAUT`, il faut reprendre au premier haut.

Les noms se comparent avec `strcmp()`, qui compare les textes. `==` comparerait les adresses des deux chaînes : le `"HAUT"` de `kButtons` et celui de `kSecret` sont écrits à deux endroits du programme, et rien ne garantit qu'ils soient rangés à la même adresse.

**En MicroPython** : [La serrure à combinaison](/docs/software/micropython/projets/objets/combination-lock), avec le même code secret ; les noms des boutons y sont en anglais (`UP-UP-DOWN`).

<EssayerExemple id="mcp23009e/combination-lock" source="sample" />

**Pour comprendre** : [Boutons et D-PAD](/docs/software/arduino/explorer/led-boutons/boutons).
