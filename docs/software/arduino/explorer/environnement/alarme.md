---
title: Une alarme d'humidité
sidebar_position: 6
description: "Le buzzer bipe quand l'humidité dépasse 70 % (V1a, V1b)."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Une alarme d'humidité

Ce croquis surveille l'humidité de l'air : au-delà de 70 %, le buzzer sonne et un message s'écrit dans le moniteur série.

**Matériel** : une V1a ou une V1b seule. Leur capteur WSEN-HIDS n'est pas sur la V1c.

**Ce qu'on observe** : la console écrit `Alerte d'humidité lancée.`, puis, environ une fois par seconde, la température et l'humidité. Quand l'humidité dépasse 70 %, par exemple en soufflant de près sur la carte, la console écrit en plus `Attention : humidité trop haute (risque de moisissure).` et le buzzer fait deux bips ; il recommence à chaque ligne affichée, tant que l'humidité reste au-dessus de 70 %.

```cpp file=.external/arduino-steami-sample/examples/wsen-hids/humidity-alert/humidity-alert.ino

```

**Comment ça marche** : à chaque lecture, le programme compare l'humidité à `HUMIDITY_THRESHOLD` (bipe si `humidity > 70`). Le code y voit un risque de moisissures : dans une pièce où l'air reste longtemps aussi humide, l'eau peut se déposer sur les murs froids.

`buzzAlert()` joue deux bips de 200 ms à 1500 Hz. `tone(SPEAKER, 1500, 200)` lance un bip qui s'arrête tout seul, sans bloquer le programme (voir [Jouer un son](/docs/software/arduino/apprendre/premiers-programmes/son)) : c'est le `delay(300)` qui sépare les deux bips, avec 100 ms de silence entre eux. Ce délai s'ajoute au `delay(1000)` de la boucle : pendant l'alerte, une ligne s'affiche toutes les 1,3 s environ.

<EssayerExemple id="wsen-hids/humidity-alert" source="sample" />

**Voir aussi** : [Mesurer la température, l'humidité et la pression](/docs/software/arduino/explorer/environnement/mesurer).
