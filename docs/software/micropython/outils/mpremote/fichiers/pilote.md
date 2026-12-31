---
title: Essayer une version modifiée d'un pilote
sidebar_position: 4
description: "Remplacer un pilote du firmware le temps d'un essai."
---

<!-- cspell:ignore activites projets -->

# Essayer une version modifiée d'un pilote

Pour corriger ou étendre un pilote de [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib), il faut que la carte charge **la copie modifiée**, et non la version intégrée au firmware. L'ordre de recherche des modules décide :

[![import ism330dl cherche le module dans quatre endroits, dans l'ordre, et s'arrête au premier trouvé : 1, le dossier courant, /flash au démarrage ou /remote avec mount ; 2, les modules du firmware ; 3, /flash ; 4, /flash/lib. Une copie modifiée posée dans le dossier courant passe donc avant le pilote du firmware ; posée dans /flash/lib, elle est ignorée.](/img/diagrams/mpremote-recherche-modules.svg)](pathname:///img/diagrams/mpremote-recherche-modules.svg)

| Ordre | Où MicroPython cherche                                             | Une copie posée là…                                        |
| ----- | ------------------------------------------------------------------ | ---------------------------------------------------------- |
| 1     | le dossier courant : `/flash` au démarrage, `/remote` avec `mount` | **passe avant** la version du firmware                     |
| 2     | les modules intégrés au firmware                                   |                                                            |
| 3     | `/flash`                                                           |                                                            |
| 4     | `/flash/lib`                                                       | **est ignorée** : la version du firmware est trouvée avant |

Une copie dans `/flash/lib` ne sert donc à rien pour un pilote déjà intégré au firmware (voir [Mémoire](/docs/software/micropython/explorer/avance/memoire)).

**Sans rien copier**, depuis la racine d'un clone de micropython-steami-lib, monter le dossier du pilote et lancer un de ses exemples :

```bash
mpremote soft-reset mount lib/ism330dl run lib/ism330dl/examples/basic_read.py
```

`/remote` contient alors le dossier `ism330dl` du pilote : `import ism330dl` le trouve avant la version du firmware.

**Pour l'installer**, copier le dossier entier du paquet à la racine de `/flash`, pas dans `/flash/lib` :

```bash
mpremote cp -r lib/ism330dl/ism330dl :
```

Pour revenir à la version du firmware, supprimer la copie : `mpremote rm -r :ism330dl`.

Un module `.py` copié ou monté est compilé dans la mémoire vive de la carte à chaque import, alors qu'un module du firmware ne l'est pas. Plusieurs gros pilotes en `.py` peuvent épuiser la mémoire (`MemoryError`) : n'en charger qu'un ou deux à la fois, ou les précompiler en `.mpy` (voir [Mémoire](/docs/software/micropython/explorer/avance/memoire)).
