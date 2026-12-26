---
title: Avec le pilote APDS-9960
sidebar_position: 5
description: 'Tout ce que le composant sait faire, sans passer par la classe.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Avec le pilote APDS-9960

<ReleaseTabs>
<Release releases="v1a v1b">

Composant APDS-9960. Pilote : bibliothèque STeaMi.

```cpp file=.external/arduino-steami-sample/examples/lumiere/driver-apds9960/driver-apds9960.ino

```

<EssayerExemple id="lumiere/driver-apds9960" source="sample" />

## Essayer

[![Les quatre mesures de l'APDS-9960 : la lumière, lue par ce croquis, la couleur, la proximité d'un objet et les gestes](/img/diagrams/lumiere-pilote-arduino.svg)](pathname:///img/diagrams/lumiere-pilote-arduino.svg)

1. Laisser le capteur découvert (au-dessus de l'écran, à droite) : le moniteur série écrit `Lumière ambiante (nombre brut) :` suivi d'un nombre, environ deux fois par seconde.
2. Approcher la main du capteur : le nombre baisse.
3. Diriger une lampe vers le capteur : le nombre monte.

## Comment ça marche

La valeur est un nombre brut du capteur, sans unité, qui augmente avec la lumière (pas des lux).

Les exemples **STeaMi → APDS9960** montrent aussi la proximité infrarouge (**proximity**), un nombre brut de ce capteur, et la reconnaissance de gestes (**gesture**). La classe `SteamiProximity`, elle, mesure la proximité avec le capteur de distance, sur les trois releases (voir [Détecter un objet proche](/docs/software/arduino/explorer/distance/proximite)).

Exemples à essayer sur la carte : [Exemples APDS9960](/docs/software/arduino/reference/exemples/apds9960).

</Release>
<Release releases="v1c">

La V1c n'a pas de capteur de lumière, de couleur ni de gestes : l'APDS-9960 a été retiré. La proximité s'y mesure avec la classe `SteamiProximity` et le capteur de distance (voir [Détecter un objet proche](/docs/software/arduino/explorer/distance/proximite)).

</Release>
</ReleaseTabs>
