---
title: 'Scénario 3 : un réseau maillé'
sidebar_position: 3
description: 'Six cartes : trois périphériques et trois relais.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Scénario 3 : un réseau maillé

Le scénario 3 est un petit maillage de six cartes : trois périphériques, `STeaMi-P1` à `STeaMi-P3`, et trois relais, `STeaMi-R1` à `STeaMi-R3`. P1 envoie sa distance à P2, P2 à P3 et P3 à P1, à travers les relais : un message arrive même quand le destinataire est hors de portée de l'émetteur. Les messages font 6 octets, masqués par un XOR avec 0x5A, après l'identifiant de fabricant 0xFFFF ; ils portent un numéro de séquence et le nombre de relais traversés. Leur format est dans le fichier `mesh.h`, recopié dans le dossier de chacun des six croquis ([dossier du croquis de P1](https://github.com/steamicc/arduino-steami-sample/tree/main/examples/activites/scenario-3-peripheral-1)).

Chaque rôle a son croquis, à envoyer sur sa carte, écrit avec STM32duinoBLE : ce scénario n'a pas de version simplifiée. Chaque carte a besoin de la [pile radio](/docs/software/preparer/pile-radio). Une carte programmée en MicroPython peut tenir un des rôles (voir [Scénarios à plusieurs cartes](/docs/software/arduino/parcours/scenarios)).

## Scénario 3 : périphérique P1 {#scenario-3-peripheral-1}

Chaque périphérique mesure la distance et l'annonce 500 ms pour le suivant de la chaîne, puis écoute les relais environ 1 s. Il allume sa LED quand la distance reçue du précédent est sous 300 mm, et l'éteint sinon. La LED de P1 est la verte.

**Matériel** : six cartes, V1a, V1b ou V1c : les trois périphériques ([P2](#scenario-3-peripheral-2), [P3](#scenario-3-peripheral-3)) et les trois relais ([R1](#scenario-3-relay-1), [R2](#scenario-3-relay-2), [R3](#scenario-3-relay-3)).

**Ce qu'on observe** : la LED verte de P1 s'allume quand un objet est à moins de 300 mm du capteur de P3. L'écran montre « Périphérique » et le nom de la carte ; le moniteur série suit les envois et les réceptions.

**En MicroPython** : [Scénario 3 : périphérique P1](/docs/software/micropython/parcours/scenarios/scenario-3#scenario-3-peripheral-1).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Périphérique et STeaMi-P1 au centre](/img/software/arduino/activites/scenario-3-peripheral-1-v1c.webp)

</Release>
</ReleaseTabs>

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-3-peripheral-1/scenario-3-peripheral-1.ino

```

<EssayerExemple id="activites/scenario-3-peripheral-1" source="sample" />

## Scénario 3 : périphérique P2 {#scenario-3-peripheral-2}

Le périphérique P2 reçoit la distance de P1 et envoie la sienne à P3. Sa LED est la rouge.

**Matériel** : six cartes, V1a, V1b ou V1c (voir [Scénario 3 : périphérique P1](#scenario-3-peripheral-1)).

**Ce qu'on observe** : la LED rouge de P2 s'allume quand un objet est à moins de 300 mm du capteur de P1. L'écran montre « Périphérique » et le nom de la carte.

**En MicroPython** : [Scénario 3 : périphérique P2](/docs/software/micropython/parcours/scenarios/scenario-3#scenario-3-peripheral-2).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Périphérique et STeaMi-P2 au centre](/img/software/arduino/activites/scenario-3-peripheral-2-v1c.webp)

</Release>
</ReleaseTabs>

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-3-peripheral-2/scenario-3-peripheral-2.ino

```

<EssayerExemple id="activites/scenario-3-peripheral-2" source="sample" />

## Scénario 3 : périphérique P3 {#scenario-3-peripheral-3}

Le périphérique P3 reçoit la distance de P2 et envoie la sienne à P1. Sa LED est la bleue.

**Matériel** : six cartes, V1a, V1b ou V1c (voir [Scénario 3 : périphérique P1](#scenario-3-peripheral-1)).

**Ce qu'on observe** : la LED bleue de P3 s'allume quand un objet est à moins de 300 mm du capteur de P2. L'écran montre « Périphérique » et le nom de la carte.

**En MicroPython** : [Scénario 3 : périphérique P3](/docs/software/micropython/parcours/scenarios/scenario-3#scenario-3-peripheral-3).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Périphérique et STeaMi-P3 au centre](/img/software/arduino/activites/scenario-3-peripheral-3-v1c.webp)

</Release>
</ReleaseTabs>

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-3-peripheral-3/scenario-3-peripheral-3.ino

```

<EssayerExemple id="activites/scenario-3-peripheral-3" source="sample" />

## Scénario 3 : relais R1 {#scenario-3-relay-1}

Chaque relais écoute environ 800 ms toutes les cartes du maillage (un court temps au hasard évite que les cartes restent calées ensemble), puis réannonce 300 ms sous son nom chaque nouveau message, avec un relais de plus dans son compte. Il jette un message déjà passé par 3 relais ou déjà vu. Les trois relais ne diffèrent que par leur nom.

**Matériel** : six cartes, V1a, V1b ou V1c (voir [Scénario 3 : périphérique P1](#scenario-3-peripheral-1)).

**Ce qu'on observe** : l'écran montre le nom de la carte et « Relais maillé » ; le moniteur série suit les messages relayés.

Écart avec le programme MicroPython : celui-ci n'a pas de limite au nombre de messages relayés en un tour ; ici, au-delà de `MAX_FORWARD`, les suivants attendent le tour d'après, et un périphérique les réannonce de toute façon.

**En MicroPython** : [Scénario 3 : relais R1](/docs/software/micropython/parcours/scenarios/scenario-3#scenario-3-relay-1).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-R1 en haut et Relais maillé au centre](/img/software/arduino/activites/scenario-3-relay-1-v1c.webp)

</Release>
</ReleaseTabs>

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-3-relay-1/scenario-3-relay-1.ino

```

<EssayerExemple id="activites/scenario-3-relay-1" source="sample" />

## Scénario 3 : relais R2 {#scenario-3-relay-2}

Le relais `STeaMi-R2` fonctionne comme [R1](#scenario-3-relay-1), sous son propre nom.

**Matériel** : six cartes, V1a, V1b ou V1c (voir [Scénario 3 : périphérique P1](#scenario-3-peripheral-1)).

**Ce qu'on observe** : l'écran montre le nom de la carte et « Relais maillé » ; le moniteur série suit les messages relayés.

**En MicroPython** : [Scénario 3 : relais R2](/docs/software/micropython/parcours/scenarios/scenario-3#scenario-3-relay-2).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-R2 en haut et Relais maillé au centre](/img/software/arduino/activites/scenario-3-relay-2-v1c.webp)

</Release>
</ReleaseTabs>

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-3-relay-2/scenario-3-relay-2.ino

```

<EssayerExemple id="activites/scenario-3-relay-2" source="sample" />

## Scénario 3 : relais R3 {#scenario-3-relay-3}

Le relais `STeaMi-R3` fonctionne comme [R1](#scenario-3-relay-1), sous son propre nom.

**Matériel** : six cartes, V1a, V1b ou V1c (voir [Scénario 3 : périphérique P1](#scenario-3-peripheral-1)).

**Ce qu'on observe** : l'écran montre le nom de la carte et « Relais maillé » ; le moniteur série suit les messages relayés.

**En MicroPython** : [Scénario 3 : relais R3](/docs/software/micropython/parcours/scenarios/scenario-3#scenario-3-relay-3).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-R3 en haut et Relais maillé au centre](/img/software/arduino/activites/scenario-3-relay-3-v1c.webp)

</Release>
</ReleaseTabs>

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-3-relay-3/scenario-3-relay-3.ino

```

<EssayerExemple id="activites/scenario-3-relay-3" source="sample" />
