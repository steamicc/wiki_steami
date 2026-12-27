---
title: 'Exemple graph_demo.py : graphe'
sidebar_position: 8
sidebar_label: 'Graphe'
description: 'Exemple graph_demo.py de la bibliothèque steami_screen de MicroPython : tracer la courbe des 20 dernières distances mesurées, une par seconde.'
---

<!-- cspell:ignore ddap celsius minmax pullup -->

# Exemple graph_demo.py : graphe

Exemple `graph_demo.py` de la bibliothèque `steami_screen` ([micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami_screen/examples)).

**Objectif** : tracer la courbe des 20 dernières distances mesurées, une par seconde, pour voir la distance évoluer sur une vingtaine de secondes.

## Ce qu'on observe

En haut, la dernière distance mesurée, sans décimale, par exemple `182`, en blanc. En dessous, un cadre : un axe vertical à gauche, un axe horizontal en bas, les bornes `1k` (1000) en haut, `500` au milieu et `0` en bas, en petits chiffres gris foncé, et une ligne pointillée au milieu, à 500 mm. La courbe, en gris clair, relie les 20 dernières mesures, une par seconde : la plus ancienne à gauche, la plus récente à droite. Elle avance donc vers la gauche, et montre à peu près les 20 dernières secondes. En bas, `Distance mm` et `20s window` (fenêtre de 20 secondes) en gris foncé. Approcher la main du capteur, sur le bord de la partie ronde à droite de l'écran, fait plonger la courbe.

<video src="/img/software/micropython/exemples/graphe-video.webm" poster="/img/software/micropython/exemples/graphe-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran : chaque seconde, un point de plus s'ajoute à la courbe, qui monte et descend avec la distance ; une fois les vingt points affichés, la courbe défile vers la gauche"></video>

Au démarrage, avant la deuxième mesure, le cadre s'affiche sans courbe ; ensuite, la courbe s'étale déjà sur toute la largeur du cadre, avec des points plus espacés, tant que 20 mesures ne sont pas gardées. Une distance au-delà de 1000 mm reste en haut du cadre. Sur une V1c, les bornes s'écrivent à l'intérieur du cadre ; sur une V1a ou une V1b, à gauche de l'axe.

La console ne reçoit que les lignes de la bibliothèque. Si le capteur ne répond pas, elle reçoit le message `E10` de `Distance` : aucune mesure n'est gardée, et l'écran affiche le cadre vide, avec `--` à la place de la dernière valeur.

## Le programme

```python file=.external/micropython-steami-lib/lib/steami_screen/examples/graph_demo.py

```

## Comment ça marche

`Distance` utilise le VL53L1X, présent sur les trois releases (voir [Distance](../../../../explorer/distance/index.md)). `read()` renvoie des millimètres, ou `-1` quand le capteur ne répond pas, qu'aucune cible n'est vue ou que l'attente expire : le programme ne garde que les valeurs positives ou nulles.

Le widget est décrit dans [Graphe](../../../../explorer/ecran/widgets/graphe.md) ; voici ce que cet exemple y règle.

- `data` est une liste Python qui garde les 20 dernières mesures (`MAX_POINTS`) : `append()` ajoute la plus récente à la fin, et `pop(0)` fait oublier la plus ancienne une fois la liste pleine.
- `graph(data, min_val=0, max_val=1000)` dessine tout le graphe : la partie entière de la dernière valeur au-dessus du cadre, les trois bornes, la ligne pointillée du milieu, les axes et la courbe. Une borne de 1000 ou d'un multiple de 1000 s'écrit avec `k`. Il ne faut pas y ajouter de `value()`, qui écrirait la valeur une seconde fois. Avec moins de 2 valeurs, le cadre s'affiche sans courbe. Un quatrième argument facultatif, `color=`, change la couleur de la courbe, gris clair (`LIGHT`) par défaut.
- `subtitle("Distance mm", "20s window")` écrit deux lignes en bas : la grandeur et son unité, puis la durée que montre la courbe. Le programme n'appelle pas `title()` : sur l'écran de 128 pixels, un titre de plus d'une dizaine de caractères, comme `Distance (mm)`, chevaucherait la dernière valeur.

## En Arduino

Le même exemple s'appelle [ScreenGraph](../../../../../arduino/reference/exemples/steami-board/ecran/graphe.md) dans la bibliothèque Arduino, avec le même widget. Il trace la pression sur une V1c, ou la lumière sur une V1a ou une V1b, et garde ses mesures dans un `SteamiHistory<20>`, l'équivalent de la liste `data`.
