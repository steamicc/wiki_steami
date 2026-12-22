---
title: Scénarios à plusieurs cartes
sidebar_position: 3
sidebar_label: Réseaux de cartes
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import TOCInline from '@theme/TOCInline';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites réannonce -->

Trois scénarios Bluetooth où chaque carte tient un rôle : un capteur mesure une distance, des relais la transmettent, un actionneur allume une LED. Chaque rôle a son croquis. Les annonces sont non connectables, sans réponse de scan, et identiques octet pour octet à celles des programmes MicroPython : une classe peut mêler des cartes des deux langages dans un même scénario. Chaque carte demande la pile radio (voir [Programmes Bluetooth](../explorer/radio/programmes.md)) ; les textes à l'écran et du moniteur série sont en français.

Les six croquis des scénarios 1 et 2 existent en deux versions, à lire dans cet ordre. La **version simplifiée** utilise la classe `SteamiRadio` de la bibliothèque STeaMi (voir [Annonces et proximité](../explorer/radio/annonces-radio.md#bluetooth-entre-cartes)) : `SteamiRadio` fait le cycle radio et écrit les trames, et le croquis est plus court. La **version complète** écrit tout avec STM32duinoBLE et montre comment ça marche vraiment. La carte fait la même chose, aux petits écarts près indiqués sous chaque version, et les trames sont identiques : un scénario peut mêler les deux versions, et des cartes en MicroPython ou en blocs. Le scénario 3 n'a que la version complète.

La distance vaut −1 quand le capteur ne voit rien. Les relais des scénarios 1 et 2 et les périphériques du scénario 3 la prennent pour « loin », comme les programmes MicroPython : commande 0 dans le scénario 1, code 2 dans le scénario 2, LED éteinte dans le scénario 3. Les cartes des deux langages se comprennent et réagissent pareil quand le capteur ne voit rien. Le code d'un octet n'a pas le même sens dans les deux premiers scénarios : 0 veut dire « loin » dans le scénario 1 et « proche » dans le scénario 2. Ne pas faire tourner ces deux scénarios à portée l'un de l'autre.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Scénario 1 : capteur {#scenario-1-peripheral-1}

Le scénario 1 compte trois cartes : le capteur `STeaMi-S`, le relais `STeaMi-R` et l'actionneur `STeaMi-A`. Le capteur mesure la distance toutes les secondes et l'annonce : son nom, puis la distance en mm dans les données fabricant (entier signé de 2 octets, petit-boutiste, sans identifiant de fabricant). Chaque annonce dure 1 s, puis la carte se tait 200 ms.

**Matériel** : trois cartes, V1a, V1b ou V1c, une par rôle : celle-ci, [Scénario 1 : relais](#scenario-1-relay) et [Scénario 1 : actionneur](#scenario-1-peripheral-2).

**Ce qu'on observe** : l'écran montre le nom, la distance et le courant de la batterie ; le moniteur série suit les annonces.

**En MicroPython** : <LienSample id="activites/scenario-1-peripheral-1" />.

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

**En MicroPython** : <LienSample id="activites/scenario-1-relay" />.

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

**En MicroPython** : <LienSample id="activites/scenario-1-peripheral-2" />.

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

## Scénario 2 : capteur {#scenario-2-peripheral-1}

Le scénario 2 compte quatre cartes : le capteur `STeaMi-S`, le premier relais `STeaMi-R1`, le second relais `STeaMi-R2` et l'actionneur `STeaMi-A`. Le capteur est celui du scénario 1, avec un écran redessiné toutes les 0,3 s au lieu de 0,5 s.

**Matériel** : quatre cartes, V1a, V1b ou V1c, une par rôle : celle-ci, [Scénario 2 : premier relais](#scenario-2-relay-1), [Scénario 2 : second relais](#scenario-2-relay-2) et [Scénario 2 : actionneur](#scenario-2-peripheral-2).

**Ce qu'on observe** : l'écran montre le nom, la distance et le courant de la batterie ; le moniteur série suit les annonces.

**En MicroPython** : <LienSample id="activites/scenario-2-peripheral-1" />.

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

**En MicroPython** : <LienSample id="activites/scenario-2-relay-1" />.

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

**En MicroPython** : <LienSample id="activites/scenario-2-relay-2" />.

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

**En MicroPython** : <LienSample id="activites/scenario-2-peripheral-2" />.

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

## Scénario 3 : périphérique P1 {#scenario-3-peripheral-1}

Le scénario 3 est un petit maillage de six cartes : trois périphériques, `STeaMi-P1` à `STeaMi-P3`, et trois relais, `STeaMi-R1` à `STeaMi-R3`. P1 envoie sa distance à P2, P2 à P3 et P3 à P1, à travers les relais : un message arrive même quand le destinataire est hors de portée de l'émetteur. Les messages font 6 octets, masqués par un XOR avec 0x5A, après l'identifiant de fabricant 0xFFFF ; ils portent un numéro de séquence et le nombre de relais traversés. Leur format est dans le fichier `mesh.h`, recopié dans le dossier de chacun des six croquis ([dossier de ce croquis](https://github.com/steamicc/arduino-steami-sample/tree/v1.11.0/examples/activites/scenario-3-peripheral-1)).

Chaque périphérique mesure la distance et l'annonce 500 ms pour le suivant de la chaîne, puis écoute les relais environ 1 s. Il allume sa LED quand la distance reçue du précédent est sous 300 mm, et l'éteint sinon. La LED de P1 est la verte.

**Matériel** : six cartes, V1a, V1b ou V1c : les trois périphériques ([P2](#scenario-3-peripheral-2), [P3](#scenario-3-peripheral-3)) et les trois relais ([R1](#scenario-3-relay-1), [R2](#scenario-3-relay-2), [R3](#scenario-3-relay-3)).

**Ce qu'on observe** : la LED verte de P1 s'allume quand un objet est à moins de 300 mm du capteur de P3. L'écran montre « Périphérique » et le nom de la carte ; le moniteur série suit les envois et les réceptions.

**En MicroPython** : <LienSample id="activites/scenario-3-peripheral-1" />.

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

**En MicroPython** : <LienSample id="activites/scenario-3-peripheral-2" />.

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

**En MicroPython** : <LienSample id="activites/scenario-3-peripheral-3" />.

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

**En MicroPython** : <LienSample id="activites/scenario-3-relay-1" />.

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

**En MicroPython** : <LienSample id="activites/scenario-3-relay-2" />.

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

**En MicroPython** : <LienSample id="activites/scenario-3-relay-3" />.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-R3 en haut et Relais maillé au centre](/img/software/arduino/activites/scenario-3-relay-3-v1c.webp)

</Release>
</ReleaseTabs>

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-3-relay-3/scenario-3-relay-3.ino

```

<EssayerExemple id="activites/scenario-3-relay-3" source="sample" />
