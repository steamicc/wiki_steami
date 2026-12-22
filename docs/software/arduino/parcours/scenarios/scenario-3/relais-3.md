---
title: 'Scénario 3 : relais R3'
sidebar_position: 6
sidebar_label: Relais R3
description: 'Programmer la carte STeaMi-R3, qui répète les messages du réseau.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets réannonce réannoncé -->

# Scénario 3 : relais R3

Le relais `STeaMi-R3` fonctionne comme [R1](/docs/software/arduino/parcours/scenarios/scenario-3/relais-1), sous son propre nom.

**Matériel** : une carte V1c, V1b ou V1a pour ce rôle, avec sa [pile radio](/docs/software/preparer/pile-radio). Le réseau complet demande six cartes : voir [Scénario 3 : un réseau maillé](/docs/software/arduino/parcours/scenarios/scenario-3).

**Ce qu'on observe** : l'écran montre le nom de la carte et « Relais maillé » ; le moniteur série suit les messages relayés.

**En MicroPython** : [Scénario 3 : relais R3](/docs/software/micropython/parcours/scenarios/scenario-3/relais-3).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-R3 en haut et Relais maillé au centre](/img/software/arduino/activites/scenario-3-relay-3-v1c.webp)

</Release>
</ReleaseTabs>

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-3-relay-3/scenario-3-relay-3.ino

```

<EssayerExemple id="activites/scenario-3-relay-3" source="sample" />

**Dernière carte** : lancer tout le réseau, dans l'[ordre de mise en route](/docs/software/arduino/parcours/scenarios/scenario-3#mise-en-route).
