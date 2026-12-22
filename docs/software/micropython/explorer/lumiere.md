---
title: Lumière, couleur et gestes
sidebar_position: 7
---

import TOCInline from '@theme/TOCInline';

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Lumière, couleur et gestes (V1a et V1b)

Ces mesures demandent le capteur APDS-9960, présent sur la V1a et la V1b seulement : la V1c n'a pas de capteur de lumière, de couleur ni de gestes. Sur une V1c, le programme ci-dessous affiche le message `E20`, puis `Pas de capteur de lumière : not on this board`.

<TOCInline toc={toc} />

## Mesurer la lumière et la couleur

```python file=.external/micropython-steami-sample/examples/lumiere/couleur/main.py

```

**Dossier** : <LienSample id="lumiere/couleur" />.

`Light` et `Color` donnent des nombres bruts du capteur, sans unité, qui augmentent avec la lumière ; pas de lux. `couleur.read()` renvoie les trois composantes `(rouge, vert, bleu)`, et `red()`, `green()`, `blue()` en lisent une seule. `couleur.rgb()` donne la teinte, la plus forte composante ramenée à 255, prête à passer comme couleur à l'écran.

## Détecter les gestes

Les gestes de la main se lisent avec `Gesture` :

```python file=.external/micropython-steami-lib/lib/steami/examples/gesture.py

```

Au démarrage, l'exemple écrit `Gesture sensor:` suivi du nom de la puce, ou `No gesture sensor:` suivi de la cause. Il affiche ensuite le nom de chaque geste détecté (`LEFT`, `RIGHT`, `UP` ou `DOWN`) et rien tant qu'aucun geste n'a lieu : passer la main au-dessus du capteur. `NEAR` et `FAR` demandent une main immobile plus longtemps que les 200 ms de `read(200)` : ils n'apparaissent pas avec cet exemple ([détails](../reference/exemples/steami-board/distance-lumiere/gestes.md)).

`read()` renvoie `Gesture.LEFT`, `RIGHT`, `UP`, `DOWN`, `NEAR`, `FAR` ou `Gesture.NONE`, qui sont des textes (`Gesture.LEFT == "LEFT"`) ; `Gesture.name(direction)` donne le nom d'une direction à afficher. `read(200)` lit le geste en cours pendant 200 ms au plus. S'il n'y a pas de main au-dessus du capteur, `read()` renvoie `Gesture.NONE` tout de suite : il n'attend pas qu'un geste commence. L'appeler donc à chaque tour de boucle. Sans délai, `read()` ne lit que ce que le capteur a déjà enregistré et peut couper un geste en cours.

`Gesture` met le capteur en détection de gestes : pendant qu'une main passe au-dessus, la lumière et la couleur ne sont plus mesurées, puis reprennent.

Sur une V1c, les trois classes affichent le message `E20` et leur `begin()` renvoie `False`, sans chercher l'APDS-9960 sur le bus I²C. `Light` renvoie alors `0`, `Color` `(0, 0, 0)` et `Gesture` `Gesture.NONE`.

## Avec le pilote APDS-9960

Le programme de cette section vient des exemples de la bibliothèque (voir [Aller plus loin : les pilotes](../reference/capteurs.md#aller-plus-loin--les-pilotes)).

<ReleaseTabs>
<Release releases="v1a v1b">

Ce pilote donne la proximité infrarouge de l'APDS-9960, un nombre brut du capteur. La classe `Proximity`, elle, mesure la proximité avec le capteur de distance, sur les trois releases (voir [Mesurer la proximité](./distance.md#mesurer-la-proximité)). Ce programme ne s'adresse qu'à une V1a ou une V1b : une V1c n'a pas d'APDS-9960, et le programme s'y arrête sur une erreur.

```python file=.external/micropython-steami-lib/lib/apds9960/examples/proximity.py

```

`proximity()` donne un nombre brut, de 0 à 255, qui augmente quand un objet s'approche du capteur. Les autres exemples lisent la lumière ([`ambient_light.py`](../reference/exemples/apds9960.md#ambient_light)) et les gestes ([`gesture.py`](../reference/exemples/apds9960.md#gesture)).

Exemples à essayer sur la carte : [Exemples APDS9960](../reference/exemples/apds9960.md).

</Release>
<Release releases="v1c">

La V1c n'a pas de capteur de lumière, de couleur ni de gestes : l'APDS-9960 a été retiré. La proximité s'y mesure avec la classe `Proximity` et le capteur de distance (voir [Mesurer la proximité](./distance.md#mesurer-la-proximité)).

</Release>
</ReleaseTabs>

## Voir aussi

- La même page [en Arduino](../../arduino/explorer/lumiere.md) et [en blocs](../../blocs/explorer/lumiere.md).
