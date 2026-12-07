---
title: Reconnaître la carte
sidebar_position: 4
description: Savoir en blocs si le programme tourne sur une STeaMi V1a, V1b ou V1c, et quelles fonctions elle porte.
---

# Reconnaître la carte

Les trois révisions de la carte STeaMi (V1a, V1b et V1c) n'ont pas tout à fait les mêmes capteurs : la V1c n'a plus le capteur de lumière, de couleur et de gestes, par exemple. Deux blocs de la catégorie **Entrées/Sorties › STeaMi** permettent d'écrire un seul programme pour toutes.

| Bloc                           | Ce qu'il donne                                                                                     |
| ------------------------------ | -------------------------------------------------------------------------------------------------- |
| **version de la carte STeaMi** | le nom de la révision : `V1a`, `V1b` ou `V1c`                                                      |
| **la carte dispose de … ?**    | vrai si la carte a la fonction choisie (température, distance, boussole, lumière ambiante, écran…) |

## Un programme pour toutes les cartes

Ce programme écrit la révision dans la console et sur l'écran, puis dit si la carte mesure la distance :

![Programme en blocs : au démarrage, effacer l'écran, écrire la version de la carte dans la console, dessiner la version en titre, si la carte dispose de la distance dessiner le sous-titre « distance : oui », sinon « distance : non », actualiser l'écran](/img/software/blocs/carte-version.png)

Sur une V1c, la console écrit `V1c` et l'écran montre :

![Photo de l'écran rond d'une V1c : V1c en titre, « distance : oui » en bas](/img/software/blocs/carte-version-v1c.png)

Le MicroPython produit par ces blocs :

```python run
import machine
from steami import Screen
from steami import Steami
from steami import Function

steami_screen = Screen()
steami_screen.begin()

steami_screen.clear()
steami_screen.show()
print(str(Steami.release_name()))
steami_screen.title(str(Steami.release_name()))
if Steami.has(Function.DISTANCE):
  steami_screen.subtitle(*str('distance : oui').split("\n"))
else:
  steami_screen.subtitle(*str('distance : non').split("\n"))
steami_screen.show()
```

Un bloc de capteur absent de la carte n'arrête pas le programme : il renvoie 0, et la console l'explique une fois, en anglais. Sur une V1c, le bloc **lumière ambiante** écrit :

```text
[STeaMi] Light: this STeaMi is a V1c, it has no light sensor (APDS-9960 is on V1a/V1b only). read() will return 0. (E20)
```

Pour ne pas afficher ce 0 comme une vraie mesure, tester d'abord **la carte dispose de la lumière ambiante ?**.

### Aller plus loin : les drivers partagés

Les blocs couvrent l'usage courant de chaque capteur. Une mesure ou un réglage qu'ils n'offrent pas, comme la plage de mesure du gyroscope, passe par le pilote du composant, en MicroPython : voir [Aller plus loin : les drivers partagés](../micropython/carte#aller-plus-loin--les-drivers-partagés).

## Utiliser ses propres drivers

Un programme MicroPython peut aussi créer lui-même le pilote d'un composant, par exemple d'un module branché sur la carte. Les blocs ne le font pas : voir [Utiliser ses propres drivers](../micropython/carte#utiliser-ses-propres-drivers).

## Voir aussi

- La même page [en MicroPython](../micropython/carte) et [en Arduino](../arduino/carte).
- [Reconnaître la carte en MicroPython](../micropython/carte) : ce que fait `Steami` et comment la carte est détectée.
- [Révisions de la carte](../../hardware/revisions) : les différences entre V1a, V1b et V1c.
