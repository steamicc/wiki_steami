---
title: Lumière, couleur et gestes
sidebar_label: Lumière, couleur et gestes
sidebar_position: 7
---

import TOCInline from '@theme/TOCInline';

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore lumiere -->

# Lumière, couleur et gestes

Les croquis de cette page viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), où chacun est compilé pour la STeaMi. Ils y sont republiés sous licence GPL-3.0. Le bouton **Essayer sur la carte** au-dessus du croquis envoie sur la carte le programme compilé. Chaque programme affiche ses mesures dans le moniteur série, à 115200 bauds.

Avant de commencer, installer la bibliothèque STeaMi : voir [Avant de commencer](/docs/software/arduino/reference/capteurs#avant-de-commencer) sur la page Les capteurs : classes et composants.

Ces mesures demandent le capteur APDS-9960, présent sur la V1a et la V1b seulement : la V1c n'a pas de capteur de lumière, de couleur ni de gestes. Sur une V1c, les programmes ci-dessous se téléversent, puis affichent le message `E20` et des mesures à 0 (voir plus bas).

<TOCInline toc={toc} />

## Mesurer la lumière et la couleur

```cpp file=.external/arduino-steami-sample/examples/lumiere/couleur/couleur.ino

```

<EssayerExemple id="lumiere/couleur" source="sample" />

`SteamiLight` et `SteamiColor` donnent des nombres bruts du capteur, sans unité, qui augmentent avec la lumière ; pas de lux ni de couleur prête à afficher. `couleur.read(rouge, vert, bleu)` remplit les trois composantes et renvoie `false` si la mesure manque ; `red()`, `green()` et `blue()` en lisent une seule.

## Détecter les gestes

Les gestes de la main se lisent avec `SteamiGesture`. Leur décodage n'a pas encore été vérifié sur une carte.

```cpp file=.external/arduino-steami-sample/examples/lumiere/gestes/gestes.ino

```

<EssayerExemple id="lumiere/gestes" source="sample" />

`read()` renvoie `LEFT`, `RIGHT`, `UP`, `DOWN`, `NEAR`, `FAR` ou `NONE` (de la forme `SteamiGesture::LEFT`), et `SteamiGesture::name(direction)` son nom en texte. `read(200)` lit le geste en cours pendant 200 ms au plus. S'il n'y a pas de main au-dessus du capteur, `read()` renvoie `NONE` tout de suite, quel que soit le délai : il n'attend pas qu'un geste commence. On l'appelle donc à chaque tour de `loop()`, comme ce programme et l'exemple **Gesture** avec `read(200)`. Sans délai, `read()` ne lit que ce que le capteur a déjà enregistré et peut couper un geste en cours.

`SteamiGesture` met le capteur en détection de gestes : pendant qu'une main passe au-dessus, la lumière et la couleur ne sont plus mesurées, puis reprennent.

Sur une V1c, les trois classes affichent le message `E20` (voir [Les messages](./avance/carte.md#les-messages)) et leur `begin()` renvoie `false`, sans échange sur le bus I²C. `SteamiLight` renvoie alors `0`, `SteamiColor` `false` (et trois `0`) et `SteamiGesture` `NONE`. `Steami.has(SteamiFunction::LIGHT)` indique à l'avance si la carte possède la fonction (voir [les drivers partagés](./avance/carte.md#aller-plus-loin--les-drivers-partagés)).

## Avec le driver APDS-9960

<ReleaseTabs>
<Release releases="v1a v1b">

Composant APDS-9960. Driver : bibliothèque STeaMi.

```cpp file=.external/arduino-steami-sample/examples/lumiere/driver-apds9960/driver-apds9960.ino

```

<EssayerExemple id="lumiere/driver-apds9960" source="sample" />

La valeur est un nombre brut du capteur, sans unité, qui augmente avec la lumière (pas des lux).

Les exemples **STeaMi → APDS9960** montrent aussi la proximité infrarouge (**proximity**), un nombre brut de ce capteur, et la reconnaissance de gestes (**gesture**). La classe `SteamiProximity`, elle, mesure la proximité avec le capteur de distance, sur les trois releases (voir [Mesurer la proximité](./distance.md#mesurer-la-proximité)).

Exemples à essayer sur la carte : [Exemples APDS9960](../reference/exemples/apds9960.md).

</Release>
<Release releases="v1c">

La V1c n'a pas de capteur de lumière, de couleur ni de gestes : l'APDS-9960 a été retiré. La proximité s'y mesure avec la classe `SteamiProximity` et le capteur de distance (voir [Mesurer la proximité](./distance.md#mesurer-la-proximité)).

</Release>
</ReleaseTabs>

## Voir aussi

- La même page [en MicroPython](../../micropython/explorer/lumiere.md) et [en blocs](../../blocs/explorer/lumiere.md).
