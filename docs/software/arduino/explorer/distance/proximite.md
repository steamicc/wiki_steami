---
title: Détecter un objet proche
sidebar_position: 2
description: "Savoir si un objet est là, sans s'occuper de la distance."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets proximite -->

# Détecter un objet proche

![Une porte coulissante s'ouvre devant un personnage qui arrive ; un autre lit sur un banc, plus loin](/img/software/explorer/distance-proximite-banniere.webp)

Savoir si un objet est proche demande moins de code que mesurer sa distance : `SteamiProximity` donne un nombre qui augmente quand l'objet s'approche. Cet exemple de la bibliothèque, **Fichier → Exemples → STeaMi → STEAMI_BOARD → Proximity** dans l'Arduino IDE, écrit ses messages en anglais :

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Proximity/Proximity.ino

```

Cet exemple se téléverse depuis la page [Exemples STEAMI_BOARD](/docs/software/arduino/reference/exemples/steami-board/distance-lumiere/proximite), qui le présente en détail.

## Essayer

[![Main au-dessus du capteur : à plus de 25,5 cm, valeur 0 ; à 15 cm, valeur 105 ; à 5 cm, sous le seuil de 10 cm, valeur 205 et le mot near](/img/diagrams/distance-proximite.svg)](pathname:///img/diagrams/distance-proximite.svg)

1. Téléverser l'exemple et ouvrir le moniteur série : il écrit `Proximity sensor:` suivi du nom de la puce, ou `No proximity sensor:` suivi de la cause si le capteur ne répond pas.
2. Poser la carte à plat, écran vers le haut. Le capteur est juste à droite de l'écran. Sans rien au-dessus, le moniteur série écrit `proximity 0`.
3. Placer une main à environ 15 cm : la valeur augmente, par exemple `proximity 105`.
4. Descendre la main sous 10 cm : le mot `near` apparaît, par exemple `proximity 205 near` à 5 cm.

## Comment ça marche

`SteamiProximity` lit le capteur VL53L1X, comme `SteamiDistance` (voir [Mesurer la distance](/docs/software/arduino/explorer/distance/mesurer)), avec le même pilote partagé, sur les trois releases. `read()` donne un nombre de 0 à 255 qui augmente quand un objet s'approche : 255 moins la distance en millimètres, et 0 à 255 mm et au-delà. Une distance de 0 mm comptant comme une absence de mesure, la plus grande valeur lue est 254, à 1 mm. `read()` renvoie aussi 0 quand le capteur ne voit pas de cible ou ne répond pas.

`isNear()` vaut `true` quand une cible est à moins de 100 mm ; `isNear(50)` change ce seuil, en millimètres. Il vaut `false` quand le capteur ne voit pas de cible ou ne répond pas. Comme pour `SteamiDistance`, chaque appel fait sa propre mesure : la valeur affichée et le mot `near` viennent de deux mesures.

## Allumer une LED

Un second croquis allume la LED rouge quand un objet passe à moins de 10 cm (100 mm) du capteur, et l'éteint sinon :

```cpp file=.external/arduino-steami-sample/examples/distance/proximite/proximite.ino

```

<EssayerExemple id="distance/proximite" source="sample" />

[![Main au-dessus du capteur : à 15 cm, la LED est éteinte ; à 5 cm, sous le seuil de 10 cm, la LED rouge est allumée](/img/diagrams/distance-proximite-led.svg)](pathname:///img/diagrams/distance-proximite-led.svg)

1. Placer une main à environ 15 cm au-dessus du capteur : la LED reste éteinte.
2. Descendre la main à environ 5 cm : la LED rouge s'allume.
3. Remonter la main au-dessus de 10 cm : la LED s'éteint.

Sur la V1a et la V1b, l'APDS-9960 mesure lui aussi une proximité, par la lumière infrarouge renvoyée : elle se lit avec son pilote (voir [Lumière, couleur et gestes : avec le pilote du composant](/docs/software/arduino/explorer/lumiere/pilote)).
