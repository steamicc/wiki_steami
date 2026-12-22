---
title: 'Scénario 3 : relais R1'
sidebar_position: 4
sidebar_label: Relais R1
description: 'Programmer la carte STeaMi-R1, qui répète les messages du réseau.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets réannonce réannoncé -->

# Scénario 3 : relais R1

Chaque relais écoute environ 800 ms toutes les cartes du maillage (un court temps au hasard évite que les cartes restent calées ensemble), puis réannonce 300 ms sous son nom chaque nouveau message, avec un relais de plus dans son compte. Il jette un message déjà passé par 3 relais ou déjà vu. Les trois relais ne diffèrent que par leur nom.

**Matériel** : une carte V1c, V1b ou V1a pour ce rôle, avec sa [pile radio](/docs/software/preparer/pile-radio). Le réseau complet demande six cartes : voir [Scénario 3 : un réseau maillé](/docs/software/arduino/parcours/scenarios/scenario-3).

**Ce qu'on observe** : l'écran montre le nom de la carte et « Relais maillé » ; le moniteur série suit les messages relayés.

Écart avec le programme MicroPython : celui-ci n'a pas de limite au nombre de messages relayés en un tour ; ici, au-delà de `MAX_FORWARD`, les suivants attendent le tour d'après, et un périphérique les réannonce de toute façon.

**En MicroPython** : [Scénario 3 : relais R1](/docs/software/micropython/parcours/scenarios/scenario-3/relais-1).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-R1 en haut et Relais maillé au centre](/img/software/arduino/activites/scenario-3-relay-1-v1c.webp)

</Release>
</ReleaseTabs>

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-3-relay-1/scenario-3-relay-1.ino

```

<EssayerExemple id="activites/scenario-3-relay-1" source="sample" />

**Carte suivante** : [relais R2](/docs/software/arduino/parcours/scenarios/scenario-3/relais-2).
