---
title: Widgets
sidebar_position: 2
description: 'Afficher une valeur, une jauge ou une courbe sans calculer de coordonnées.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Widgets

Les widgets de `Screen` dessinent en un appel un élément complet, placé pour l'écran rond de la carte : titre, valeur, barre, jauge, graphe, menu, boussole, montre, visages, texte défilant. Le même appel donne la même image sur les deux écrans.

## Mettre en page avec Screen

Pour afficher une mesure sans calculer de coordonnées, `Screen` place elle-même le texte sur l'écran rond. Ce programme affiche l'humidité chaque seconde : le titre en haut, la valeur au centre avec son unité, une barre de 0 à 100, et le nom du capteur en bas.

```python file=.external/micropython-steami-sample/examples/ecran/humidite/main.py

```

**Dossier** : <LienSample id="ecran/humidite" />.

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : Humidite en titre, 30.5 % au centre, une barre remplie au quart et WSEN-HIDS en bas](/img/software/micropython/jumelles/ecran-humidite-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Humidité en titre, 21.8 % au centre, une barre remplie au quart et BME280 en bas](/img/software/micropython/jumelles/ecran-humidite-v1c.webp)

</Release>
</ReleaseTabs>

Chaque tour refait toute l'image : `clear()` la remplit de noir, les widgets dessinent dans l'ordre des appels, puis `show()` l'envoie à l'écran. Chaque widget a sa page (voir [Les widgets](#les-widgets)). Sans mesure, `value()` écrit `--` et la barre reste vide.

## Les widgets

Les widgets calculent leur place à partir de la taille de l'écran : le même appel donne la même image sur les deux écrans. Ils se dessinent eux aussi entre `clear()` et `show()`, dans l'ordre des appels. Chacun accepte une couleur en argument facultatif `color=`.

- [Titre, valeur et barre](./titre-valeur-barre.md)
- [Jauge](./jauge.md)
- [Graphe](./graphe.md)
- [Menu](./menu.md)
- [Boussole](./boussole.md)
- [Montre](./montre.md)
- [Visages](./visages.md)
- [Texte défilant](./texte-defilant.md)

## Combiner les widgets

Tous les widgets ne vont pas ensemble : certains occupent tout l'écran. Ces combinaisons tiennent sur les deux écrans, à dessiner dans cet ordre :

| À afficher             | Appels, dans l'ordre                                       |
| ---------------------- | ---------------------------------------------------------- |
| Une mesure             | `title()`, `value()`, `subtitle()`                         |
| Une mesure et sa barre | `title()`, `value()`, `bar()`, `subtitle()`                |
| Deux mesures           | `title()`, `value(at="W")`, `value(at="E")`, `subtitle()`  |
| Une jauge              | `gauge()` d'abord, puis `title()`, `value()`, `subtitle()` |
| Une courbe             | `title()`, `graph()`, `subtitle()`                         |
| Un menu                | `title()`, `menu()`                                        |
| Un visage légendé      | `title()`, `face(compact=True)`, `subtitle()`              |

- `compass()` et `watch()` s'emploient seuls : un titre passerait sur la rose ou sur le cadran.
- Après `menu()`, pas de `subtitle()` : sur l'écran de 128 pixels, la dernière ligne du menu et le sous-titre se superposent.

La page [L'écran et ses maquettes](../../../reference/ecran-et-maquettes.md) montre chacun de ces écrans.
