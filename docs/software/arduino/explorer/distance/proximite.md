---
title: Détecter un objet proche
sidebar_position: 2
description: "Savoir si un objet est là, sans s'occuper de la distance."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets proximite -->

# Détecter un objet proche

Savoir si un objet est proche demande moins de code que mesurer sa distance : `SteamiProximity` donne un nombre qui augmente quand l'objet s'approche. Cet exemple de la bibliothèque, **Fichier → Exemples → STeaMi → STEAMI_BOARD → Proximity** dans l'Arduino IDE, écrit ses messages en anglais :

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Proximity/Proximity.ino

```

Cet exemple se téléverse depuis la page [Exemples STEAMI_BOARD](/docs/software/arduino/reference/exemples/steami-board/distance-lumiere/proximite), qui le présente en détail.

`SteamiProximity` lit le capteur VL53L1X, comme `SteamiDistance` (voir [Mesurer la distance](/docs/software/arduino/explorer/distance/mesurer)), avec le même driver partagé, sur les trois releases. `read()` donne un nombre de 0 à 255 qui augmente quand un objet s'approche : 255 moins la distance en millimètres, et 0 à 255 mm et au-delà. Une distance de 0 mm comptant comme une absence de mesure, la plus grande valeur lue est 254, à 1 mm. `read()` renvoie aussi 0 quand le capteur ne voit pas de cible ou ne répond pas.

`isNear()` vaut `true` quand une cible est à moins de 100 mm ; `isNear(50)` change ce seuil, en millimètres. Il vaut `false` quand le capteur ne voit pas de cible ou ne répond pas. Comme pour `SteamiDistance`, chaque appel fait sa propre mesure : la valeur affichée et le mot `near` viennent de deux mesures.

Un second croquis allume la LED rouge quand un objet passe à moins de 10 cm (100 mm) du capteur, et l'éteint sinon. Pour l'essayer, approcher une main de l'avant de la carte :

```cpp file=.external/arduino-steami-sample/examples/distance/proximite/proximite.ino

```

<EssayerExemple id="distance/proximite" source="sample" />

Sur la V1a et la V1b, l'APDS-9960 mesure lui aussi une proximité, par la lumière infrarouge renvoyée : elle se lit avec son driver (voir [Lumière, couleur et gestes : avec le pilote du composant](/docs/software/arduino/explorer/lumiere/pilote)).
