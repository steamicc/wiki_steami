---
title: Widgets
sidebar_position: 2
description: 'Afficher une valeur, une jauge ou une courbe sans calculer de coordonnées.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import EssayerExemple from '@site/src/components/EssayerExemple';

# Widgets

`SteamiScreen` est une `SteamiDisplay` qui place elle-même le texte sur l'écran rond et dessine des widgets : titre, valeur, barre, jauge, graphe, menu, boussole, montre, visages, texte défilant. Le même programme donne la même image sur les deux écrans.

## Mettre en page avec SteamiScreen

Pour afficher une mesure sans calculer de coordonnées, `SteamiScreen` place elle-même le texte sur l'écran rond :

```cpp file=.external/arduino-steami-sample/examples/ecran/humidite/humidite.ino

```

<EssayerExemple id="ecran/humidite" source="sample" />

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Humidité en titre, 23.7 % au centre, une barre remplie au quart et BME280 en bas](/img/software/arduino/jumelles/ecran-humidite-v1c.webp)

</Release>
</ReleaseTabs>

`SteamiScreen` est une `SteamiDisplay` : `begin()`, `clear()`, `show()`, `error()`, les couleurs, le texte et les fonctions de [dessin](../dessiner/index.md) restent disponibles. Chaque tour de `loop()` refait toute l'image : `clear()` la remplit de noir, les fonctions dessinent dans l'ordre des appels, et un dessin plus tardif passe par-dessus les précédents, puis `show()` envoie l'image.

Elle ajoute des fonctions qui calculent leur place à partir de la taille de l'écran :

- `title(texte)` écrit une ligne en haut, en gris (`STEAMI_GRAY`) par défaut ; un titre de 11 caractères au plus reste tout en haut ;
- `subtitle(ligne1, ligne2, ligne3)` écrit une à trois lignes en bas, en gris foncé (`STEAMI_DARK`) par défaut ;
- `value(v, unité)` écrit un nombre en grands chiffres blancs, avec son unité en dessous ; un `float` s'écrit avec un chiffre après le point (`setDecimals()` en change le nombre, 4 au plus), un entier sans décimale, et `NAN` s'écrit `--` ;
- `bar(v, max)` trace une barre horizontale sous le centre, remplie de la gauche en proportion de `v / max` (100 par défaut), vide pour `NAN` ;
- `text(texte, position)` écrit un texte à une position de l'écran, coupé à ce qui tient dans le cercle.
- `scroll(texte, délaiMs, couleur)` fait défiler une ligne de texte de la droite vers la gauche, sur les lignes du milieu de l'écran, et ne rend la main qu'une fois le dernier caractère sorti : 2 pixels par image, 80 ms par image et du blanc par défaut. Seules les lignes de la bande du texte sont envoyées à l'écran, le reste de l'image est conservé, ce qui convient à un fond noir. L'exemple [ScreenScroll](../../../reference/exemples/steami-board/ecran/texte-defilant.md) en montre deux passages.

La position est l'une des neuf constantes `SteamiAt` : `CENTER` et les points cardinaux `N`, `NE`, `E`, `SE`, `S`, `SW`, `W`, `NW`, le nord en haut. `value()` l'accepte aussi, avec une étiquette en petites lettres au-dessus : `value(t, "°C", SteamiAt::W, "TEMP")` place une température à gauche ; deux valeurs côte à côte, à `W` et `E`, gardent la même taille. Chaque fonction accepte une couleur en argument facultatif, comme `title("Pression", STEAMI_YELLOW)` ou `bar(h, 100, STEAMI_GREEN)`.

Positions et marges sont données pour l'écran de 128 pixels et agrandies dans le rapport 240/128 sur celui de la V1c, où le texte est deux fois plus haut : le même programme donne la même image sur les deux écrans. `maxChars()` donne le nombre de caractères qui tiennent sur toute la largeur de l'écran : 16 sur une V1a ou une V1b, 30 sur une V1c ; sur l'écran rond, seule la ligne du milieu est aussi large. Aucun texte ne sort du cercle : une valeur trop large passe à des chiffres plus petits, un texte trop long est coupé, sans points de suspension.

Les exemples [ScreenTemperature](../../../reference/exemples/steami-board/ecran/temperature.md), [ScreenBattery](../../../reference/exemples/steami-board/ecran/batterie.md) et [ScreenComfort](../../../reference/exemples/steami-board/ecran/confort.md) affichent ainsi une température, la charge de la batterie avec une barre, et deux valeurs côte à côte.

## Les widgets

`SteamiScreen` dessine aussi des widgets à la mesure de l'écran rond : une jauge, une boussole, une montre, des visages, un graphe, un menu et un texte défilant. Ils se dessinent eux aussi entre `clear()` et `show()`, dans l'ordre des appels.

- [Titre, valeur et barre](./titre-valeur-barre.md)
- [Jauge](./jauge.md)
- [Graphe](./graphe.md)
- [Menu](./menu.md)
- [Boussole](./boussole.md)
- [Montre](./montre.md)
- [Visages](./visages.md)
- [Texte défilant](./texte-defilant.md)
