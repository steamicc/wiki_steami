---
title: Titre, valeur et barre
sidebar_position: 1
description: 'Afficher une mesure avec un titre, son unité et une barre.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Titre, valeur et barre

```python file=.external/micropython-steami-lib/lib/steami_screen/examples/comfort_bar_demo.py

```

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : Temp en titre, TEMP au-dessus de 29.7 C, une barre remplie aux trois quarts](/img/software/micropython/jumelles/ecran-comfort-bar-demo-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Temp en titre, TEMP au-dessus de 28.8 C, une barre verte remplie aux trois quarts](/img/software/micropython/jumelles/ecran-comfort-bar-demo-v1c.webp)

</Release>
</ReleaseTabs>

Ce programme affiche la température de la carte, lue par `steami.Temperature` (BME280 sur une V1c, WSEN-HIDS sur une V1a ou une V1b), avec une barre qui se remplit jusqu'à 40 °C. Il est expliqué dans [Exemples STEAMI_SCREEN](../../../reference/exemples/steami-board/ecran/temperature.md).

- `title(texte)` écrit une ligne en haut, en gris (`GRAY`) par défaut ;
- `subtitle(ligne1, ligne2, …)` écrit une ou plusieurs lignes en bas, en gris foncé (`DARK`) par défaut ;
- `value(v, unit=…, label=…)` écrit une valeur en grands chiffres blancs, avec son unité en dessous et une étiquette en petites lettres au-dessus. Un `float` qui vaut `nan` ou qui est trop grand s'écrit `--`. `at="W"` ou `at="E"` place la valeur à gauche ou à droite, pour en afficher deux côte à côte ; `scale` (2 par défaut) règle la taille des chiffres ; sur une V1c, elle diminue d'elle-même quand la valeur est trop large ;
- `bar(v, max_val=100)` trace une barre horizontale sous le centre, remplie de la gauche en proportion de `v / max_val`, vide pour `nan` ou une valeur négative. `y_offset`, en pixels de l'écran de 128, la déplace vers le bas, ou vers le haut s'il est négatif.

## Deux valeurs côte à côte

`at="W"` et `at="E"` placent deux mesures de part et d'autre d'un trait :

```python file=.external/micropython-steami-sample/examples/ecran/deux-valeurs/main.py

```

**Dossier** : <LienSample id="ecran/deux-valeurs" />.

**À l'écran** :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : Confort en titre, 21.8 °C à gauche, 47.3 % à droite et Confortable en bas](/img/software/micropython/jumelles/ecran-deux-valeurs-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Confort en titre, 21.8 °C à gauche d'un trait vertical, 47.3 % à droite et Confortable en vert en bas](/img/software/micropython/jumelles/ecran-deux-valeurs-v1c.webp)

</Release>
</ReleaseTabs>

- Le trait est tracé par `line()`, avant les valeurs, à partir du centre et du rayon de l'écran : il se place seul sur les deux écrans.
- Sur l'écran de 128 pixels, quatre caractères occupent toute une moitié : les deux valeurs se touchent et couvrent le trait. `round(t)`, sans décimale, les sépare.

## D'autres exemples

D'autres exemples utilisent ces widgets : [hello_world.py](../../../reference/exemples/steami-board/ecran/bonjour.md), un compteur, [Une station climat](/docs/software/micropython/projets/instruments/station-env), une station de température, d'humidité et de pression, et [battery_demo.py](../../../reference/exemples/steami-board/ecran/batterie.md), la charge de la batterie en % avec une barre verte et la tension en mV, lues par `steami.Battery`.
