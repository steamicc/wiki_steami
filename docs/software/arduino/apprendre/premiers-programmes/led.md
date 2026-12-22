---
title: Faire clignoter la LED
sidebar_position: 1
description: 'Un premier programme : allumer, attendre, éteindre, recommencer.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Novmicro -->

# Faire clignoter la LED

Le voyant d'un chargeur, le point rouge d'un téléviseur en veille, le clignotant d'une trottinette : ces signaux sont le plus souvent des **LED**. La STeaMi en a une sur sa face avant. Elle est **RVB** : elle sait briller en rouge, en vert et en bleu, séparément ou ensemble.

Faire clignoter une LED est souvent le premier programme écrit sur une carte. Il contient déjà l'essentiel : commander un composant, attendre, recommencer.

**Matériel** : la carte seule, aucun montage. **Durée** : environ 15 minutes.

## Le programme

La LED bleue s'allume une demi-seconde, s'éteint une demi-seconde, et ainsi de suite.

```cpp file=.external/arduino-steami-sample/examples/inovmicro/i01-led/i01-led.ino

```

<EssayerExemple id="inovmicro/i01-led" source="sample" />

![La carte STeaMi V1c vue de face, sa LED allumée en bleu](/img/software/fiches/led-bleue.webp)

## Comment ça marche

- **La bibliothèque** : `#include <STeaMi.h>` donne accès aux composants de la carte, dont la LED avec `SteamiLed`.
- **Le réglage** : `DELAI` fixe la durée de chaque état, en millisecondes. `const` indique que sa valeur ne change pas pendant le programme.
- **L'objet** : `SteamiLed led;` crée l'objet qui représente la LED.
- **`setup()`** s'exécute une fois au démarrage. Ici, il n'y a rien à préparer.
- **`loop()`** se répète sans fin : `led.on(SteamiLed::BLUE)` allume, `delay(DELAI)` attend, `led.off(SteamiLed::BLUE)` éteint, puis nouvelle attente.

## À essayer

1. Changer `DELAI` pour 100, puis pour 2000, et téléverser de nouveau.
2. Remplacer `SteamiLed::BLUE` par `SteamiLed::RED` ou `SteamiLed::GREEN`, aux deux endroits.
3. Supprimer la seconde attente : la LED semble rester allumée, parce qu'elle s'éteint trop peu de temps pour l'œil.

**Défi** : programmer un feu de circulation, avec le vert et le rouge pendant quelques secondes et l'orange pour la transition. L'orange s'approche en allumant le rouge et le vert ensemble.

## Par les broches

Sans la bibliothèque, chaque couleur est une broche de sortie. Ce croquis fait passer la LED du rouge au vert puis au bleu, et écrit la couleur dans le moniteur série.

```cpp file=.external/arduino-steami-sample/examples/io/clignoter-led/clignoter-led.ino

```

<EssayerExemple id="io/clignoter-led" source="sample" />

La page [LEDs](/docs/software/arduino/explorer/led-boutons/leds) présente les deux façons de faire.

## Pour comprendre

- [Diode électroluminescente](https://fr.wikipedia.org/wiki/Diode_%C3%A9lectroluminescente) : comment une LED produit de la lumière.
- [Shuji Nakamura](https://fr.wikipedia.org/wiki/Shuji_Nakamura), prix Nobel de physique 2014 : sans sa LED bleue, pas d'ampoule à LED blanche.

_D'après la fiche [Faire clignoter une LED](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i01-led) du Wiki@LAB, qui propose aussi un déroulé pour la classe. Projet I-Novmicro #2, adapté de Let's STEAM, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
