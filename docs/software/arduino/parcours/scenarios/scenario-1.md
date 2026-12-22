---
title: 'Scénario 1 : trois cartes'
sidebar_position: 1
description: 'Un capteur, un relais, un actionneur.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Scénario 1 : trois cartes

Trois cartes forment une chaîne : le capteur `STeaMi-S` annonce une distance, le relais `STeaMi-R` en tire une commande, et l'actionneur `STeaMi-A` fait clignoter sa LED selon cette commande. La commande vaut 1 (LED verte) quand un objet est à 300 mm au plus du capteur, et 0 (LED rouge) au-delà ou quand le capteur ne voit rien.

Chaque rôle a son croquis, à envoyer sur sa carte. Il existe en deux versions, à lire dans cet ordre : la **version simplifiée** utilise la classe `SteamiRadio` de la bibliothèque STeaMi, la **version complète** écrit tout avec STM32duinoBLE. Chaque carte a besoin de la [pile radio](/docs/software/preparer/pile-radio). Les trois langages se comprennent : une carte programmée en MicroPython ou en blocs peut tenir un des rôles (voir [Scénarios à plusieurs cartes](/docs/software/arduino/parcours/scenarios)).

:::warning Ne pas mêler les scénarios

Le code 0 veut dire « loin » dans le scénario 1 et « proche » dans le scénario 2. Ne pas faire tourner les deux scénarios à portée l'un de l'autre.

:::

## Scénario 1 : capteur {#scenario-1-peripheral-1}

Le capteur `STeaMi-S` mesure la distance toutes les secondes et l'annonce : son nom, puis la distance en mm dans les données fabricant (entier signé de 2 octets, petit-boutiste, sans identifiant de fabricant). Chaque annonce dure 1 s, puis la carte se tait 200 ms.

**Matériel** : trois cartes, V1a, V1b ou V1c, une par rôle : celle-ci, [Scénario 1 : relais](#scenario-1-relay) et [Scénario 1 : actionneur](#scenario-1-peripheral-2).

**Ce qu'on observe** : l'écran montre le nom, la distance et le courant de la batterie ; le moniteur série suit les annonces.

**En MicroPython** : [Scénario 1 : capteur](/docs/software/micropython/parcours/scenarios/scenario-1#scenario-1-peripheral-1).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-S, puis Moi : 105 et I: 0.0 mA](/img/software/arduino/activites/scenario-1-peripheral-1-v1c.webp)

</Release>
</ReleaseTabs>

**Version simplifiée**, avec `SteamiRadio` : même trame. L'annonce est continue, sans la pause de 200 ms, et le moniteur série n'écrit plus ses étapes. L'écran est celui de la photo ; le courant s'écrit en mA entiers, par exemple `I: 0 mA` au lieu de `I: 0.0 mA` sur la photo.

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-1-peripheral-1-radio/scenario-1-peripheral-1-radio.ino

```

<EssayerExemple id="activites/scenario-1-peripheral-1-radio" source="sample" />

**Version complète**, avec STM32duinoBLE :

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-1-peripheral-1/scenario-1-peripheral-1.ino

```

<EssayerExemple id="activites/scenario-1-peripheral-1" source="sample" />

## Scénario 1 : relais {#scenario-1-relay}

Le relais `STeaMi-R` écoute 500 ms les annonces des cartes `STeaMi` qui portent une distance et retient la dernière reçue d'un `STeaMi-S`. Il en tire une commande d'un octet, 0 au-delà de 300 mm, 1 sinon, qu'il annonce 500 ms sous son nom. Comme le programme MicroPython, il attend encore 550 ms après la fin de l'écoute avant d'annoncer.

**Matériel** : trois cartes, V1a, V1b ou V1c (voir [Scénario 1 : capteur](#scenario-1-peripheral-1)).

**Ce qu'on observe** : la LED verte s'allume pour la commande 1 (présence proche), la rouge pour la commande 0. L'écran montre les 3 dernières cartes entendues et le courant de la batterie ; le moniteur série suit l'écoute et les annonces.

**En MicroPython** : [Scénario 1 : relais](/docs/software/micropython/parcours/scenarios/scenario-1#scenario-1-relay).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-R en haut et I: 0.0 mA](/img/software/arduino/activites/scenario-1-relay-v1c.webp)

</Release>
</ReleaseTabs>

**Version simplifiée**, avec `SteamiRadio` : mêmes trames. La radio alterne d'elle-même écoute et annonce, environ 0,6 s par cycle. La commande annoncée suit la dernière distance de `STeaMi-S` ; l'annonce s'arrête quand `STeaMi-S` se tait depuis 3 s. L'écran est celui de la photo ; le courant s'écrit en mA entiers, par exemple `I: 0 mA` au lieu de `I: 0.0 mA` sur la photo.

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-1-relay-radio/scenario-1-relay-radio.ino

```

<EssayerExemple id="activites/scenario-1-relay-radio" source="sample" />

**Version complète**, avec STM32duinoBLE :

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-1-relay/scenario-1-relay.ino

```

<EssayerExemple id="activites/scenario-1-relay" source="sample" />

## Scénario 1 : actionneur {#scenario-1-peripheral-2}

L'actionneur `STeaMi-A` écoute 500 ms. Quand un `STeaMi-R` annonce une commande d'un octet, il fait clignoter 200 ms la LED verte (commande 1 : présence proche) ou la LED rouge (sinon). Il garde aussi les distances des cartes `STeaMi` qu'il entend directement.

**Matériel** : trois cartes, V1a, V1b ou V1c (voir [Scénario 1 : capteur](#scenario-1-peripheral-1)).

**Ce qu'on observe** : la LED clignote en vert quand un objet est à moins de 300 mm du capteur, en rouge sinon. L'écran montre les 3 dernières cartes entendues et le courant de la batterie ; le moniteur série suit l'écoute et les commandes.

**En MicroPython** : [Scénario 1 : actionneur](/docs/software/micropython/parcours/scenarios/scenario-1#scenario-1-peripheral-2).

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

**Version complète**, avec STM32duinoBLE :

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-1-peripheral-2/scenario-1-peripheral-2.ino

```

<EssayerExemple id="activites/scenario-1-peripheral-2" source="sample" />
