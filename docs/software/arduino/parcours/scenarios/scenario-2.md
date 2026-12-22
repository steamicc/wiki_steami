---
title: 'Scénario 2 : deux relais'
sidebar_position: 2
description: "L'information passe par deux relais."
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Scénario 2 : deux relais

Quatre cartes forment une chaîne plus longue : le capteur `STeaMi-S` annonce une distance, le premier relais `STeaMi-R1` la classe en trois niveaux, le second relais `STeaMi-R2` répète ce code, et l'actionneur `STeaMi-A`, qui n'écoute que `STeaMi-R2`, fait clignoter sa LED. Le code vaut 0 sous 300 mm (LED rouge), 1 de 300 à 600 mm (LED verte) et 2 au-delà ou quand le capteur ne voit rien (LED bleue).

Chaque rôle a son croquis, à envoyer sur sa carte. Il existe en deux versions, à lire dans cet ordre : la **version simplifiée** utilise la classe `SteamiRadio` de la bibliothèque STeaMi, la **version complète** écrit tout avec STM32duinoBLE. Chaque carte a besoin de la [pile radio](/docs/software/preparer/pile-radio). Les trois langages se comprennent : une carte programmée en MicroPython ou en blocs peut tenir un des rôles (voir [Scénarios à plusieurs cartes](/docs/software/arduino/parcours/scenarios)).

:::warning Ne pas mêler les scénarios

Le code 0 veut dire « loin » dans le scénario 1 et « proche » dans le scénario 2. Ne pas faire tourner les deux scénarios à portée l'un de l'autre.

:::

## Scénario 2 : capteur {#scenario-2-peripheral-1}

Le capteur `STeaMi-S` mesure la distance toutes les secondes et l'annonce : son nom, puis la distance en mm. C'est le capteur du [scénario 1](/docs/software/arduino/parcours/scenarios/scenario-1#scenario-1-peripheral-1), avec un écran redessiné toutes les 0,3 s au lieu de 0,5 s.

**Matériel** : quatre cartes, V1a, V1b ou V1c, une par rôle : celle-ci, [Scénario 2 : premier relais](#scenario-2-relay-1), [Scénario 2 : second relais](#scenario-2-relay-2) et [Scénario 2 : actionneur](#scenario-2-peripheral-2).

**Ce qu'on observe** : l'écran montre le nom, la distance et le courant de la batterie ; le moniteur série suit les annonces.

**En MicroPython** : [Scénario 2 : capteur](/docs/software/micropython/parcours/scenarios/scenario-2#scenario-2-peripheral-1).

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

**Version complète**, avec STM32duinoBLE :

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-2-peripheral-1/scenario-2-peripheral-1.ino

```

<EssayerExemple id="activites/scenario-2-peripheral-1" source="sample" />

## Scénario 2 : premier relais {#scenario-2-relay-1}

Le premier relais `STeaMi-R1` écoute 500 ms les cartes `STeaMi` qui portent une distance et retient la dernière reçue d'un `STeaMi-S`. Il la classe sur trois niveaux, 0 sous 300 mm, 1 sous 600 mm, 2 au-delà, et annonce ce code d'un octet 500 ms sous son nom.

**Matériel** : quatre cartes, V1a, V1b ou V1c (voir [Scénario 2 : capteur](#scenario-2-peripheral-1)).

**Ce qu'on observe** : la LED rouge s'allume pour le code 0, la verte pour le code 1, la bleue pour le code 2. L'écran montre les 4 dernières cartes entendues et le courant de la batterie ; le moniteur série suit l'écoute et les annonces.

**En MicroPython** : [Scénario 2 : premier relais](/docs/software/micropython/parcours/scenarios/scenario-2#scenario-2-relay-1).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-R1 en haut et I: 0.0 mA](/img/software/arduino/activites/scenario-2-relay-1-v1c.webp)

</Release>
</ReleaseTabs>

**Version simplifiée**, avec `SteamiRadio` : mêmes trames. La radio alterne d'elle-même écoute et annonce, environ 0,6 s par cycle. Le code annoncé suit la dernière distance de `STeaMi-S` ; l'annonce s'arrête quand `STeaMi-S` se tait depuis 3 s. L'écran est celui de la photo ; le courant s'écrit en mA entiers, par exemple `I: 0 mA` au lieu de `I: 0.0 mA` sur la photo.

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-2-relay-1-radio/scenario-2-relay-1-radio.ino

```

<EssayerExemple id="activites/scenario-2-relay-1-radio" source="sample" />

**Version complète**, avec STM32duinoBLE :

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-2-relay-1/scenario-2-relay-1.ino

```

<EssayerExemple id="activites/scenario-2-relay-1" source="sample" />

## Scénario 2 : second relais {#scenario-2-relay-2}

Le second relais `STeaMi-R2` écoute 500 ms le code d'un octet d'un `STeaMi-R` (en pratique R1), allume la LED qui lui correspond et réannonce ce code 500 ms sous son nom. Tout code autre que 0 et 1 est réannoncé comme 2.

**Matériel** : quatre cartes, V1a, V1b ou V1c (voir [Scénario 2 : capteur](#scenario-2-peripheral-1)).

**Ce qu'on observe** : la LED rouge (0), verte (1) ou bleue (2) reprend celle du premier relais. L'écran montre le courant de la batterie et les 4 dernières cartes entendues, avec leur distance ou le code reçu d'un relais.

**En MicroPython** : [Scénario 2 : second relais](/docs/software/micropython/parcours/scenarios/scenario-2#scenario-2-relay-2).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-R2 en haut et E:0.00 mA](/img/software/arduino/activites/scenario-2-relay-2-v1c.webp)

</Release>
</ReleaseTabs>

**Version simplifiée**, avec `SteamiRadio` : mêmes trames. La radio alterne d'elle-même écoute et annonce, environ 0,6 s par cycle, et le relais ne suit que `STeaMi-R1`, reconnu à son nom exact ; l'annonce s'arrête quand `STeaMi-R1` se tait depuis 3 s. L'écran est celui de la photo ; le courant s'écrit en mA entiers, par exemple `E:0 mA` au lieu de `E:0.00 mA`.

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-2-relay-2-radio/scenario-2-relay-2-radio.ino

```

<EssayerExemple id="activites/scenario-2-relay-2-radio" source="sample" />

**Version complète**, avec STM32duinoBLE :

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-2-relay-2/scenario-2-relay-2.ino

```

<EssayerExemple id="activites/scenario-2-relay-2" source="sample" />

## Scénario 2 : actionneur {#scenario-2-peripheral-2}

L'actionneur `STeaMi-A` écoute 500 ms le code d'un octet de `STeaMi-R2` et fait clignoter 200 ms la LED rouge (0 : sous 300 mm), verte (1 : de 300 à 600 mm) ou bleue (2 : au-delà de 600 mm). Comme le programme MicroPython, il n'écoute que R2, ce qui oblige le message à passer par les deux relais.

**Matériel** : quatre cartes, V1a, V1b ou V1c (voir [Scénario 2 : capteur](#scenario-2-peripheral-1)).

**Ce qu'on observe** : la couleur de la LED suit la distance mesurée par le capteur, avec le retard des deux relais. L'écran montre les 4 dernières cartes entendues et le courant de la batterie.

**En MicroPython** : [Scénario 2 : actionneur](/docs/software/micropython/parcours/scenarios/scenario-2#scenario-2-peripheral-2).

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

**Version complète**, avec STM32duinoBLE :

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-2-peripheral-2/scenario-2-peripheral-2.ino

```

<EssayerExemple id="activites/scenario-2-peripheral-2" source="sample" />
