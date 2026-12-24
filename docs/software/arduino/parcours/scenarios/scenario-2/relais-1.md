---
title: 'Scénario 2 : premier relais'
sidebar_position: 2
sidebar_label: Premier relais
description: 'Programmer la carte qui reçoit la distance et la classe en trois niveaux.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets réannonce réannoncé -->

# Scénario 2 : premier relais

Le premier relais `STeaMi-R1` écoute 500 ms les cartes `STeaMi` qui portent une distance et retient la dernière reçue d'un `STeaMi-S`. Il la classe sur trois niveaux, 0 sous 300 mm, 1 sous 600 mm, 2 au-delà, et annonce ce code d'un octet 500 ms sous son nom.

**Matériel** : une carte V1c, V1b ou V1a pour ce rôle, avec sa [pile radio](/docs/software/preparer/pile-radio). La chaîne complète demande quatre cartes : voir [Scénario 2 : deux relais](/docs/software/arduino/parcours/scenarios/scenario-2).

**Ce qu'on observe** : la LED rouge s'allume pour le code 0, la verte pour le code 1, la bleue pour le code 2. L'écran montre les 4 dernières cartes entendues et le courant de la batterie ; le moniteur série suit l'écoute et les annonces.

**En MicroPython** : [Scénario 2 : premier relais](/docs/software/micropython/parcours/scenarios/scenario-2/relais-1).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-R1 en haut et I: 0.0 mA](/img/software/arduino/activites/scenario-2-relay-1-v1c.webp)

</Release>
</ReleaseTabs>

**Version simplifiée**, avec `SteamiRadio` : mêmes trames. La radio alterne d'elle-même écoute et annonce, de 0,2 à 0,7 s par cycle. Le code annoncé suit la dernière distance de `STeaMi-S` ; l'annonce s'arrête quand `STeaMi-S` se tait depuis 3 s. L'écran est celui de la photo ; le courant s'écrit en mA entiers, par exemple `I: 0 mA` au lieu de `I: 0.0 mA` sur la photo.

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-2-relay-1-radio/scenario-2-relay-1-radio.ino

```

<EssayerExemple id="activites/scenario-2-relay-1-radio" source="sample" />

<details>
<summary>Version complète, avec STM32duinoBLE</summary>

Ce croquis fait la même chose sans la classe `SteamiRadio` : il écrit lui-même les trames et montre comment la radio marche.

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-2-relay-1/scenario-2-relay-1.ino

```

<EssayerExemple id="activites/scenario-2-relay-1" source="sample" />

</details>

**Carte suivante** : [second relais](/docs/software/arduino/parcours/scenarios/scenario-2/relais-2).
