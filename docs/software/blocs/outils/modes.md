---
title: Blocs, mixte et code
sidebar_position: 2
description: Passer des blocs au MicroPython et retour sur vittascience.steami.cc, avec les modes blocs, mixte et code.
---

# Blocs, mixte et code

Trois boutons, en haut à droite, choisissent ce que montre l'éditeur :

![Le mode mixte : (1) le bouton Mode blocs, (2) Mode hybride, actif, (3) Mode code ; (4) les blocs à gauche, (5) le MicroPython correspondant à droite](/img/software/blocs/outils-mixte.webp)

| N°  | Bouton                   | Ce qu'il montre                                                                                |
| --- | ------------------------ | ---------------------------------------------------------------------------------------------- |
| 1   | **Mode blocs**           | les blocs seuls                                                                                |
| 2   | **Mode hybride** (mixte) | les blocs (4) et, à côté, le MicroPython qu'ils produisent (5), mis à jour à chaque changement |
| 3   | **Mode code**            | le MicroPython seul, modifiable à la main                                                      |

Un petit cadenas, au-dessus du bouton **Mode code**, le **verrouille** : l'éditeur reste alors en mode code.

## Lire le MicroPython

Le mode mixte est le plus simple pour apprendre : chaque bloc posé ou modifié change aussitôt le texte à droite. Le bloc **[Écran] afficher le titre** devient `steami_screen.title(...)`, **Répéter indéfiniment** devient `while True:`. La page [Des blocs au code](../apprendre/des-blocs-au-code.md) explique ce texte ligne par ligne.

## Du code aux blocs

En mode code, le texte se modifie au clavier. En revenant au mode blocs ou mixte, le site traduit le texte en blocs. Une ligne qu'il ne sait pas traduire devient un bloc gris **Code non traduit**, qui la garde telle quelle : le programme reste juste, même si une partie n'est pas en blocs.

Exemple : ce code utilise le module `gc`, qui mesure la mémoire libre et n'a pas de bloc.

```python norun
import gc
from steami import Temperature
t = Temperature()
print(gc.mem_free())
print(t.read())
```

Revenu en mode mixte, `import gc` devient un bloc **Code non traduit**. Les deux `print()` deviennent des blocs **écrire dans la console**, avec la température dans le second :

![Le code traduit en blocs : Au démarrage, un bloc gris Code non traduit qui contient import gc, puis écrire dans la console gc.mem_free(), puis écrire dans la console [BME280] température](/img/software/blocs/outils-non-traduit.webp)

## Télécharger le programme

Le menu de **Téléverser** (la petite flèche à sa droite) a l'entrée **Télécharger .py** : elle demande un nom, puis enregistre le programme sur l'ordinateur, comme **Enregistrer le projet** (voir [Ouvrir et enregistrer un projet](./index.md#ouvrir-et-enregistrer-un-projet)). Le fichier contient les blocs, dans un commentaire, et le MicroPython : il s'ouvre de nouveau sur le site. C'est aussi un programme Python ordinaire, à ouvrir avec [Thonny](../../micropython/outils/thonny/index.md) ou à lancer avec [mpremote](../../micropython/outils/mpremote/index.md).

## Voir aussi

- [Des blocs au code](../apprendre/des-blocs-au-code.md) : lire le MicroPython produit par les blocs.
- [L'éditeur de blocs](./editeur.md).
