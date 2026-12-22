---
title: 'Scénario 2 : actionneur'
sidebar_position: 4
sidebar_label: Actionneur
description: 'Programmer la carte qui allume sa LED selon le code du second relais.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets réannonce réannoncé -->

# Scénario 2 : actionneur

L'actionneur `STeaMi-A` écoute 500 ms le code d'un octet de `STeaMi-R2` et fait clignoter 200 ms la LED rouge (0 : sous 300 mm), verte (1 : de 300 à 600 mm) ou bleue (2 : au-delà de 600 mm). Comme le programme MicroPython, il n'écoute que R2, ce qui oblige le message à passer par les deux relais.

**Matériel** : une carte V1c, V1b ou V1a pour ce rôle, avec sa [pile radio](/docs/software/preparer/pile-radio). La chaîne complète demande quatre cartes : voir [Scénario 2 : deux relais](/docs/software/arduino/parcours/scenarios/scenario-2).

**Ce qu'on observe** : la couleur de la LED suit la distance mesurée par le capteur, avec le retard des deux relais. L'écran montre les 4 dernières cartes entendues et le courant de la batterie.

**En MicroPython** : [Scénario 2 : actionneur](/docs/software/micropython/parcours/scenarios/scenario-2/actionneur).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-A en haut et I: 0.0 mA](/img/software/arduino/activites/scenario-2-peripheral-2-v1c.webp)

</Release>
</ReleaseTabs>

**Version simplifiée**, avec `SteamiRadio` : mêmes trames. L'actionneur écoute sans arrêt et regarde toutes les 300 ms si un code nouveau est arrivé ; il reconnaît le second relais à son nom exact, `STeaMi-R2`. L'écran est celui de la photo ; le courant s'écrit en mA entiers, par exemple `I: 0 mA` au lieu de `I: 0.0 mA` sur la photo.

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-2-peripheral-2-radio/scenario-2-peripheral-2-radio.ino

```

<EssayerExemple id="activites/scenario-2-peripheral-2-radio" source="sample" />

<details>
<summary>Version complète, avec STM32duinoBLE</summary>

Ce croquis fait la même chose sans la classe `SteamiRadio` : il écrit lui-même les trames et montre comment la radio marche.

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-2-peripheral-2/scenario-2-peripheral-2.ino

```

<EssayerExemple id="activites/scenario-2-peripheral-2" source="sample" />

</details>

**Dernière carte** : lancer toute la chaîne, dans l'[ordre de mise en route](/docs/software/arduino/parcours/scenarios/scenario-2#mise-en-route).
