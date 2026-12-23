---
title: 'Scénario 1 : actionneur'
sidebar_position: 3
sidebar_label: Actionneur
description: 'Programmer la carte qui allume sa LED selon la commande du relais.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets réannonce réannoncé -->

# Scénario 1 : actionneur

L'actionneur `STeaMi-A` écoute 500 ms. Quand un `STeaMi-R` annonce une commande d'un octet, il fait clignoter 200 ms la LED verte (commande 1 : présence proche) ou la LED rouge (sinon). Il garde aussi les distances des cartes `STeaMi` qu'il entend directement.

**Matériel** : une carte V1c, V1b ou V1a pour ce rôle, avec sa [pile radio](/docs/software/preparer/pile-radio). La chaîne complète demande trois cartes : voir [Scénario 1 : trois cartes](/docs/software/arduino/parcours/scenarios/scenario-1).

**Ce qu'on observe** : la LED clignote en vert quand un objet est à moins de 300 mm du capteur, en rouge sinon. L'écran montre les 3 dernières cartes entendues et le courant de la batterie ; le moniteur série suit l'écoute et les commandes.

**En MicroPython** : [Scénario 1 : actionneur](/docs/software/micropython/parcours/scenarios/scenario-1/actionneur).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-A en haut et I: 0.0 mA](/img/software/arduino/activites/scenario-1-peripheral-2-v1c.webp)

</Release>
</ReleaseTabs>

**Version simplifiée**, avec `SteamiRadio` : mêmes trames. L'actionneur écoute sans arrêt et regarde toutes les 300 ms si une commande nouvelle est arrivée ; il reconnaît le relais à son nom exact, `STeaMi-R`. L'écran est celui de la photo ; le courant s'écrit en mA entiers, par exemple `I: 0 mA` au lieu de `I: 0.0 mA` sur la photo.

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-1-peripheral-2-radio/scenario-1-peripheral-2-radio.ino

```

<EssayerExemple id="activites/scenario-1-peripheral-2-radio" source="sample" />

<details>
<summary>Version complète, avec STM32duinoBLE</summary>

Ce croquis fait la même chose sans la classe `SteamiRadio` : il écrit lui-même les trames et montre comment la radio marche.

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-1-peripheral-2/scenario-1-peripheral-2.ino

```

<EssayerExemple id="activites/scenario-1-peripheral-2" source="sample" />

</details>

**Dernière carte** : lancer toute la chaîne, dans l'[ordre de mise en route](/docs/software/arduino/parcours/scenarios/scenario-1#mise-en-route).
