---
title: 'Scénario 3 : un réseau maillé'
sidebar_position: 3
description: 'Six cartes : trois périphériques et trois relais.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Scénario 3 : un réseau maillé

Le scénario 3 est un petit maillage de six cartes : trois périphériques, `STeaMi-P1` à `STeaMi-P3`, et trois relais, `STeaMi-R1` à `STeaMi-R3`. P1 envoie sa distance à P2, P2 à P3 et P3 à P1, à travers les relais : un message arrive même quand le destinataire est hors de portée de l'émetteur. Les messages font 6 octets (émetteur, destinataire, numéro de séquence, nombre de relais traversés, distance en mm), masqués par un XOR avec 0x5A, après l'identifiant de fabricant 0xFFFF. Le format est dans `mesh.py`, le code commun des périphériques dans `peripheral_base.py`, copiés dans le dossier de chacune des six cartes (voir par exemple <LienSample id="activites/scenario-3-peripheral-1" />). Une annonce BLE tient en 31 octets au plus : le message est codé en binaire plutôt qu'en JSON, et le XOR n'est pas un vrai chiffrement.

Chaque rôle a son programme, à installer sur sa carte. Chaque carte a besoin de la [pile radio](/docs/software/preparer/pile-radio). Une carte programmée en Arduino peut tenir un des rôles (voir [Scénarios à plusieurs cartes](/docs/software/micropython/parcours/scenarios)).

## Scénario 3 : périphérique P1 {#scenario-3-peripheral-1}

Chaque périphérique mesure la distance et l'annonce 500 ms pour le suivant de la chaîne, puis écoute les relais environ 1 s. Il allume sa LED quand la distance reçue du précédent est sous 300 mm, et l'éteint sinon, y compris pour −1 (rien à portée, donc loin). La LED de P1 est la verte.

**Matériel** : six cartes, V1a, V1b ou V1c : les trois périphériques ([P2](#scenario-3-peripheral-2), [P3](#scenario-3-peripheral-3)) et les trois relais ([R1](#scenario-3-relay-1), [R2](#scenario-3-relay-2), [R3](#scenario-3-relay-3)).

**Ce qu'on observe** : la LED verte de P1 s'allume quand un objet est à moins de 300 mm du capteur de P3. La console suit les envois et les réceptions.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : Périphérique et STeaMi-P1 au centre](/img/software/micropython/activites/scenario-3-peripheral-1-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Périphérique et STeaMi-P1 au centre](/img/software/micropython/activites/scenario-3-peripheral-1-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/scenario-3-peripheral-1/main.py

```

**Dossier** : <LienSample id="activites/scenario-3-peripheral-1" />.

**En Arduino** : [Scénario 3 : périphérique P1](/docs/software/arduino/parcours/scenarios/scenario-3#scenario-3-peripheral-1).

## Scénario 3 : périphérique P2 {#scenario-3-peripheral-2}

Le périphérique P2 reçoit la distance de P1 et envoie la sienne à P3. Sa LED est la rouge.

**Matériel** : six cartes, V1a, V1b ou V1c (voir [Scénario 3 : périphérique P1](#scenario-3-peripheral-1)).

**Ce qu'on observe** : la LED rouge de P2 s'allume quand un objet est à moins de 300 mm du capteur de P1.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : Périphérique et STeaMi-P2 au centre](/img/software/micropython/activites/scenario-3-peripheral-2-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Périphérique et STeaMi-P2 au centre](/img/software/micropython/activites/scenario-3-peripheral-2-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/scenario-3-peripheral-2/main.py

```

**Dossier** : <LienSample id="activites/scenario-3-peripheral-2" />.

**En Arduino** : [Scénario 3 : périphérique P2](/docs/software/arduino/parcours/scenarios/scenario-3#scenario-3-peripheral-2).

## Scénario 3 : périphérique P3 {#scenario-3-peripheral-3}

Le périphérique P3 reçoit la distance de P2 et envoie la sienne à P1. Sa LED est la bleue.

**Matériel** : six cartes, V1a, V1b ou V1c (voir [Scénario 3 : périphérique P1](#scenario-3-peripheral-1)).

**Ce qu'on observe** : la LED bleue de P3 s'allume quand un objet est à moins de 300 mm du capteur de P2.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : Périphérique et STeaMi-P3 au centre](/img/software/micropython/activites/scenario-3-peripheral-3-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Périphérique et STeaMi-P3 au centre](/img/software/micropython/activites/scenario-3-peripheral-3-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/scenario-3-peripheral-3/main.py

```

**Dossier** : <LienSample id="activites/scenario-3-peripheral-3" />.

**En Arduino** : [Scénario 3 : périphérique P3](/docs/software/arduino/parcours/scenarios/scenario-3#scenario-3-peripheral-3).

## Scénario 3 : relais R1 {#scenario-3-relay-1}

Chaque relais écoute environ 800 ms toutes les cartes du maillage (un court temps au hasard évite que les cartes restent calées ensemble), puis réannonce 300 ms sous son nom chaque nouveau message, avec un relais de plus dans son compte. Il jette un message déjà passé par 3 relais (`MAX_HOPS`) ou déjà vu : il retient le dernier numéro de séquence de chaque émetteur. Le code commun des relais est dans `relay_base.py`, copié dans chaque dossier ; les trois relais ne diffèrent que par leur nom. L'écran montre le nom du relais et « Relais maillé ».

**Matériel** : six cartes, V1a, V1b ou V1c (voir [Scénario 3 : périphérique P1](#scenario-3-peripheral-1)).

**Ce qu'on observe** : la console suit les messages relayés (`STeaMi-R1 relaie 250 mm de STeaMi-P1 à STeaMi-P2 (saut 1)`).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : STeaMi-R1 en haut et Relais maillé au centre](/img/software/micropython/activites/scenario-3-relay-1-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-R1 en haut et Relais maillé au centre](/img/software/micropython/activites/scenario-3-relay-1-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/scenario-3-relay-1/main.py

```

**Dossier** : <LienSample id="activites/scenario-3-relay-1" />.

**En Arduino** : [Scénario 3 : relais R1](/docs/software/arduino/parcours/scenarios/scenario-3#scenario-3-relay-1).

## Scénario 3 : relais R2 {#scenario-3-relay-2}

Le relais `STeaMi-R2` fonctionne comme [R1](#scenario-3-relay-1), sous son propre nom.

**Matériel** : six cartes, V1a, V1b ou V1c (voir [Scénario 3 : périphérique P1](#scenario-3-peripheral-1)).

**Ce qu'on observe** : la console suit les messages relayés.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : STeaMi-R2 en haut et Relais maillé au centre](/img/software/micropython/activites/scenario-3-relay-2-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-R2 en haut et Relais maillé au centre](/img/software/micropython/activites/scenario-3-relay-2-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/scenario-3-relay-2/main.py

```

**Dossier** : <LienSample id="activites/scenario-3-relay-2" />.

**En Arduino** : [Scénario 3 : relais R2](/docs/software/arduino/parcours/scenarios/scenario-3#scenario-3-relay-2).

## Scénario 3 : relais R3 {#scenario-3-relay-3}

Le relais `STeaMi-R3` fonctionne comme [R1](#scenario-3-relay-1), sous son propre nom.

**Matériel** : six cartes, V1a, V1b ou V1c (voir [Scénario 3 : périphérique P1](#scenario-3-peripheral-1)).

**Ce qu'on observe** : la console suit les messages relayés.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : STeaMi-R3 en haut et Relais maillé au centre](/img/software/micropython/activites/scenario-3-relay-3-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-R3 en haut et Relais maillé au centre](/img/software/micropython/activites/scenario-3-relay-3-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/scenario-3-relay-3/main.py

```

**Dossier** : <LienSample id="activites/scenario-3-relay-3" />.

**En Arduino** : [Scénario 3 : relais R3](/docs/software/arduino/parcours/scenarios/scenario-3#scenario-3-relay-3).
