---
title: Essayer une version modifiée d'un pilote
sidebar_position: 4
description: "Remplacer un pilote du firmware le temps d'un essai."
---

<!-- cspell:ignore activites projets précompiler -->

# Essayer une version modifiée d'un pilote

Pour corriger ou étendre un pilote, il faut que la carte charge la copie modifiée, et non la version figée dans le firmware. MicroPython cherche un module dans cet ordre :

| Ordre | Emplacement            | Contenu                                         |
| ----- | ---------------------- | ----------------------------------------------- |
| 1     | dossier courant        | la racine `/flash` de la carte                  |
| 2     | `.frozen`              | les pilotes et `steami`, figés dans le firmware |
| 3     | `/flash`, `/flash/lib` | les bibliothèques installées                    |

![MicroPython cherche un module d’abord à la racine /flash, puis dans le firmware, puis dans /flash/lib. Une copie modifiée d’un pilote est chargée si elle est à la racine ; dans /flash/lib, elle est ignorée, car la version du firmware est trouvée avant.](/img/diagrams/pratique-ordre-des-modules.svg)

Un pilote copié dans `lib/` est donc **ignoré** : la version du firmware passe avant. Pour essayer une version modifiée, copier son dossier à la **racine** de la carte. Pour le pilote ISM330DL, depuis un clone de [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib) :

1. dans la partie **Cet ordinateur**, ouvrir `lib/ism330dl/` ;
2. clic droit sur le dossier `ism330dl` (celui qui contient `__init__.py` et `device.py`), puis **Téléversement vers /flash** ;
3. lancer un exemple, par exemple `lib/ism330dl/examples/basic_read.py`, ouvert dans Thonny, avec **F5**.

Pour revenir au pilote du firmware, supprimer le dossier `ism330dl` de la racine de la carte.

Un module `.py` copié sur la carte est compilé dans la mémoire vive à chaque import, alors qu'un module du firmware ne l'est pas. Plusieurs gros pilotes en `.py` peuvent épuiser la mémoire (`MemoryError`) : n'en copier qu'un ou deux à la fois, ou les précompiler en `.mpy` (voir [Mémoire](/docs/software/micropython/explorer/avance/memoire)).
