---
title: 'Scénario 1 : relais'
sidebar_position: 2
sidebar_label: Relais
description: 'Programmer la carte qui reçoit la distance et annonce une commande.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets réannonce réannoncé -->

# Scénario 1 : relais

Le relais `STeaMi-R` écoute 500 ms les annonces des cartes `STeaMi` qui portent une distance et retient la dernière reçue d'un `STeaMi-S`. Il en tire une commande d'un octet, 0 au-delà de 300 mm ou quand le capteur ne voit rien (distance de −1), 1 sinon, qu'il annonce 500 ms sous son nom. Comme le programme MicroPython, il attend encore 550 ms après la fin de l'écoute avant d'annoncer.

**Matériel** : une carte V1c, V1b ou V1a pour ce rôle, avec sa [pile radio](/docs/software/preparer/pile-radio). La chaîne complète demande trois cartes : voir [Scénario 1 : trois cartes](/docs/software/arduino/parcours/scenarios/scenario-1).

**Ce qu'on observe** : la LED verte s'allume pour la commande 1 (présence proche), la rouge pour la commande 0. L'écran montre les 3 dernières cartes entendues et le courant de la batterie ; le moniteur série suit l'écoute et les annonces.

**En MicroPython** : [Scénario 1 : relais](/docs/software/micropython/parcours/scenarios/scenario-1/relais).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-R en haut et I: 0.0 mA](/img/software/arduino/activites/scenario-1-relay-v1c.webp)

</Release>
</ReleaseTabs>

**Version simplifiée**, avec `SteamiRadio` : mêmes trames. La radio alterne d'elle-même écoute et annonce, de 0,2 à 0,7 s par cycle. La commande annoncée suit la dernière distance de `STeaMi-S` ; l'annonce s'arrête quand `STeaMi-S` se tait depuis 3 s. L'écran est celui de la photo ; le courant s'écrit en mA entiers, par exemple `I: 0 mA` au lieu de `I: 0.0 mA` sur la photo.

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-1-relay-radio/scenario-1-relay-radio.ino

```

<EssayerExemple id="activites/scenario-1-relay-radio" source="sample" />

<details>
<summary>Version complète, avec STM32duinoBLE</summary>

Ce croquis fait la même chose sans la classe `SteamiRadio` : il écrit lui-même les trames et montre comment la radio marche.

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-1-relay/scenario-1-relay.ino

```

<EssayerExemple id="activites/scenario-1-relay" source="sample" />

</details>

**Carte suivante** : [actionneur](/docs/software/arduino/parcours/scenarios/scenario-1/actionneur).
