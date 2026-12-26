---
title: Une alarme d'humidité
sidebar_position: 6
description: "Le buzzer bipe quand l'humidité dépasse 70 % (V1a, V1b)."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Une alarme d'humidité

![Un personnage prend un bain dans la vapeur ; un autre agite une cloche et ouvre la fenêtre](/img/software/explorer/environnement-alarme-banniere.webp)

Ce croquis surveille l'humidité de l'air : au-delà de 70 %, le buzzer sonne et un message s'écrit dans le moniteur série.

**Matériel** : une V1a ou une V1b seule. Leur capteur WSEN-HIDS n'est pas sur la V1c.

```cpp file=.external/arduino-steami-sample/examples/wsen-hids/humidity-alert/humidity-alert.ino

```

<EssayerExemple id="wsen-hids/humidity-alert" source="sample" />

## Essayer

[![Courbe de l'humidité au fil du temps : après un souffle, elle dépasse 70 % et chaque mesure donne deux bips ; quand elle repasse sous 70 %, le buzzer se tait](/img/diagrams/environnement-alarme.svg)](pathname:///img/diagrams/environnement-alarme.svg)

1. Ouvrir le moniteur série : il écrit `Alerte d'humidité lancée.`, puis, environ une fois par seconde, la température et l'humidité, par exemple `T = 22.41 C  |  H = 46.3 %`.
2. Souffler de près sur la carte : l'humidité monte. Au-dessus de 70 %, le message `Attention : humidité trop haute (risque de moisissure).` s'ajoute et le buzzer fait deux bips à chaque mesure.
3. Arrêter de souffler : quand l'humidité repasse sous 70 %, le buzzer se tait.
4. Donner à `HUMIDITY_THRESHOLD` une valeur juste au-dessus de l'humidité affichée, puis compiler et téléverser de nouveau : un souffle léger suffit.

## Comment ça marche

À chaque lecture, le croquis compare l'humidité à `HUMIDITY_THRESHOLD`, réglé à 70 %, et bipe au-dessus. Le code y voit un risque de moisissures : dans une pièce où l'air reste longtemps aussi humide, l'eau peut se déposer sur les murs froids.

`buzzAlert()` joue deux bips de 200 ms à 1500 Hz. `tone(SPEAKER, 1500, 200)` lance un bip qui s'arrête tout seul, sans bloquer le programme (voir [Jouer un son](/docs/software/arduino/apprendre/premiers-programmes/son)) : c'est le `delay(300)` qui sépare les deux bips, avec 100 ms de silence entre eux. Ce délai s'ajoute au `delay(1000)` de la boucle : pendant l'alerte, une ligne s'affiche toutes les 1,3 s environ.

**Voir aussi** : [Mesurer la température, l'humidité et la pression](/docs/software/arduino/explorer/environnement/mesurer).
