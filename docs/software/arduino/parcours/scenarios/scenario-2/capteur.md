---
title: 'Scénario 2 : capteur'
sidebar_position: 1
sidebar_label: Capteur
description: "Programmer la carte qui mesure une distance et l'annonce par Bluetooth."
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets réannonce réannoncé -->

# Scénario 2 : capteur

Le capteur `STeaMi-S` mesure la distance toutes les secondes et l'annonce : son nom, puis la distance en mm. C'est le capteur du [scénario 1](/docs/software/arduino/parcours/scenarios/scenario-1/capteur), avec un écran redessiné toutes les 0,3 s au lieu de 0,5 s.

**Matériel** : une carte V1c, V1b ou V1a pour ce rôle, avec sa [pile radio](/docs/software/preparer/pile-radio). La chaîne complète demande quatre cartes : voir [Scénario 2 : deux relais](/docs/software/arduino/parcours/scenarios/scenario-2).

**Ce qu'on observe** : l'écran montre le nom, la distance et le courant de la batterie ; le moniteur série suit les annonces.

**En MicroPython** : [Scénario 2 : capteur](/docs/software/micropython/parcours/scenarios/scenario-2/capteur).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-S, puis Moi : 105 et I: 0.0 mA](/img/software/arduino/activites/scenario-2-peripheral-1-v1c.webp)

</Release>
</ReleaseTabs>

**Version simplifiée**, avec `SteamiRadio` : même trame. L'annonce est continue, sans la pause de 200 ms, et l'écran est redessiné chaque seconde. L'écran est celui de la photo ; le courant s'écrit en mA entiers, par exemple `I: 0 mA` au lieu de `I: 0.0 mA` sur la photo.

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-2-peripheral-1-radio/scenario-2-peripheral-1-radio.ino

```

<EssayerExemple id="activites/scenario-2-peripheral-1-radio" source="sample" />

<details>
<summary>Version complète, avec STM32duinoBLE</summary>

Ce croquis fait la même chose sans la classe `SteamiRadio` : il écrit lui-même les trames et montre comment la radio marche.

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-2-peripheral-1/scenario-2-peripheral-1.ino

```

<EssayerExemple id="activites/scenario-2-peripheral-1" source="sample" />

</details>

**Carte suivante** : [premier relais](/docs/software/arduino/parcours/scenarios/scenario-2/relais-1).
