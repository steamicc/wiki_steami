---
title: 'Scénario 2 : second relais'
sidebar_position: 3
sidebar_label: Second relais
description: 'Programmer la carte qui répète le code du premier relais.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets réannonce réannoncé -->

# Scénario 2 : second relais

Le second relais `STeaMi-R2` écoute 500 ms le code d'un octet d'un `STeaMi-R` (en pratique R1), allume la LED qui lui correspond et réannonce ce code 500 ms sous son nom. Tout code autre que 0 et 1 est réannoncé comme 2.

**Matériel** : une carte V1c, V1b ou V1a pour ce rôle, avec sa [pile radio](/docs/software/preparer/pile-radio). La chaîne complète demande quatre cartes : voir [Scénario 2 : deux relais](/docs/software/arduino/parcours/scenarios/scenario-2).

**Ce qu'on observe** : la LED rouge (0), verte (1) ou bleue (2) reprend celle du premier relais. L'écran montre le courant de la batterie et les 4 dernières cartes entendues, avec leur distance ou le code reçu d'un relais.

**En MicroPython** : [Scénario 2 : second relais](/docs/software/micropython/parcours/scenarios/scenario-2/relais-2).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-R2 en haut et E:0.00 mA](/img/software/arduino/activites/scenario-2-relay-2-v1c.webp)

</Release>
</ReleaseTabs>

**Version simplifiée**, avec `SteamiRadio` : mêmes trames. La radio alterne d'elle-même écoute et annonce, de 0,2 à 0,7 s par cycle, et le relais ne suit que `STeaMi-R1`, reconnu à son nom exact ; l'annonce s'arrête quand `STeaMi-R1` se tait depuis 3 s. L'écran est celui de la photo ; le courant s'écrit en mA entiers, par exemple `E:0 mA` au lieu de `E:0.00 mA`.

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-2-relay-2-radio/scenario-2-relay-2-radio.ino

```

<EssayerExemple id="activites/scenario-2-relay-2-radio" source="sample" />

<details>
<summary>Version complète, avec STM32duinoBLE</summary>

Ce croquis fait la même chose sans la classe `SteamiRadio` : il écrit lui-même les trames et montre comment la radio marche.

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-2-relay-2/scenario-2-relay-2.ino

```

<EssayerExemple id="activites/scenario-2-relay-2" source="sample" />

</details>

**Carte suivante** : [actionneur](/docs/software/arduino/parcours/scenarios/scenario-2/actionneur).
