---
title: Les courbes
sidebar_position: 7
description: Tracer en direct les nombres qu'affiche un programme MicroPython dans l'éditeur STeaMi Python, et les exporter en CSV.
---

import TOCInline from '@theme/TOCInline';

# Les courbes

L'onglet **Courbes**, sous le code, trace en direct les nombres que le programme affiche avec `print()`. Il n'y a rien à installer ni à importer : seule compte la forme des lignes affichées.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Tracer une première courbe

Ce programme affiche la température dix fois par seconde :

```python run
from time import sleep_ms
from steami import Temperature

capteur = Temperature()
capteur.begin()

while True:
    print("temp:", capteur.read())
    sleep_ms(100)
```

Cliquer sur **Ouvrir dans STeaMi Python**, au-dessus du programme. Dans l'éditeur, cliquer sur **Essayer**, puis ouvrir l'onglet **Courbes**. Avec la carte, poser un doigt près du capteur de température : la courbe monte. Dans le [simulateur](./simulateur/index.md), faire glisser le curseur **Température**.

## Ce que le programme doit afficher

Une ligne par mesure, faite de nombres, avec ou sans nom, avec ou sans unité :

| Le programme écrit                    | La ligne affichée           | Résultat                                          |
| ------------------------------------- | --------------------------- | ------------------------------------------------- |
| `print(t)`                            | `21.5`                      | une courbe                                        |
| `print(x, y, sep=", ")`               | `0.1, 0.2`                  | deux courbes sur le même graphique                |
| `print((x, y, z))`                    | `(0.1, 0.2, 0.98)`          | trois courbes sur le même graphique               |
| `print("temp:", t)`                   | `temp: 21.5`                | un graphique nommé `temp`                         |
| `print("temp:", t, "hum:", h)`        | `temp: 21.5 hum: 40`        | deux graphiques, `temp` et `hum`                  |
| `print("Distance :", d, "mm")`        | `Distance : 123 mm`         | un graphique nommé `Distance (mm)`                |
| `print("accel.x:", x, "accel.y:", y)` | `accel.x: 0.1 accel.y: 0.2` | un graphique `accel`, avec les courbes `x` et `y` |

Le nom peut avoir plusieurs mots. L'**unité** se place après le nombre, ou entre parenthèses après le nom : elle rejoint alors le nom du graphique et celui de la colonne du fichier CSV. Une ligne peut contenir plusieurs mesures, comme `P : 1013.2 hPa  T : 21.5 °C`.

Le **point** dans un nom réunit plusieurs courbes sur un même graphique, ce qui convient aux valeurs de même unité. Sans point, chaque nom a son graphique et son échelle.

### Un tableau de mesures {#tableau}

Un programme qui remplit un fichier CSV affiche souvent les mêmes lignes dans la console : d'abord les noms des colonnes, séparés par des points-virgules, puis une ligne par mesure. L'éditeur les trace aussi :

```text
temps_ms;distance_mm
0;120
50;124
100;135
```

- Chaque colonne de mesures a son graphique, qui porte son nom.
- Une colonne `temps_ms` ou `temps_s`, suivie d'au moins une autre colonne, donne le temps de chaque ligne. La courbe est donc juste même si le programme affiche toutes ses mesures à la fin. Un temps qui repart de zéro commence une nouvelle série.
- Les colonnes `serie`, `essai`, `point` et `reprise`, ainsi que les textes, ne sont pas tracées, mais elles restent dans le fichier CSV.

C'est la forme des programmes des activités [ExAO](../../../pour-la-classe/exao/index.md).

### Ce qui n'est pas tracé {#pas-trace}

Les autres lignes restent dans la console, sans être tracées :

- une phrase, comme `Il fait 21.5 °C dans la salle` ;
- un mot inconnu après le nombre, comme `Score : 12 points`. Les unités lues sont celles des mesures courantes : `°C`, `%`, `hPa`, `mm`, `cm`, `m`, `g`, `mA`, `V`, `dB`, `ms`, `s`, `Hz`, `lx`… ;
- un nom qui contient un nombre à part, comme `Tour 3 : 12 ms` : il y aurait un graphique par tour. Écrire plutôt `Tour : 12 ms` ;
- un nombre à virgule décimale, comme `21,5 °C`. `print()` écrit toujours un point.

Les lignes du bloc **tracer le graphe** de [Vittascience](../../../blocs/outils/vittascience/console.md#le-graphique) sont tracées aussi.

## Lire et exporter

![L'onglet Courbes : à droite des onglets, les durées 10 s, 30 s, 1 min et Tout, puis les icônes Pause, Télécharger, Effacer et Agrandir ; un graphique temp avec une courbe, et un graphique accel avec les courbes x, y et z, chacune avec sa dernière valeur](/img/software/steami-python/courbes.webp)

Les outils sont à droite des onglets, dans cet ordre :

- **10 s**, **30 s**, **1 min** et **Tout** choisissent la durée affichée. L'échelle verticale s'adapte aux valeurs visibles.
- **Pause** fige l'affichage pour l'observer. Les mesures continuent d'arriver et s'affichent à la reprise.
- **Télécharger les courbes (CSV)** enregistre les valeurs dans un fichier qu'un tableur en français ouvre directement : point-virgule entre les colonnes, virgule décimale, et une première colonne `temps (s)`.
- **Effacer les courbes** recommence à zéro.

## Limites

- Le temps est relevé à l'arrivée dans le navigateur, à quelques millisecondes près ou davantage. Pour une mesure où le temps compte, le faire afficher par le programme, dans la colonne `temps_ms` d'un [tableau](#tableau).
- Au-delà de 8 graphiques, ou de 6 courbes par graphique, les valeurs ne sont pas tracées.
- Ajouter une pause dans la boucle, comme `sleep_ms(100)` : une courbe n'a pas besoin de milliers de points par seconde.

## Voir aussi

- [Le bouton Essayer sur la carte](../essayer-sur-la-carte.md#courbes) : les mêmes courbes, dans une page du wiki.
- [Explorer la carte](../../explorer/index.md) : des mesures à tracer.
- [Graphe](../../explorer/ecran/widgets/graphe.md) : tracer une courbe sur l'écran de la carte.
