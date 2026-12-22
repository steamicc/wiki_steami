---
title: 'Scénario 2 : deux relais'
sidebar_position: 2
description: "L'information passe par deux relais."
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Scénario 2 : deux relais

Quatre cartes forment une chaîne plus longue : le capteur `STeaMi-S` annonce une distance, le premier relais `STeaMi-R1` la classe en trois niveaux, le second relais `STeaMi-R2` répète ce code, et l'actionneur `STeaMi-A`, qui n'écoute que `STeaMi-R2`, fait clignoter sa LED. Le code vaut 0 sous 300 mm (LED rouge), 1 de 300 à 600 mm (LED verte) et 2 au-delà ou quand le capteur ne voit rien (LED bleue).

Chaque rôle a son programme, à installer sur sa carte. Chaque carte a besoin de la [pile radio](/docs/software/preparer/pile-radio). Les trois langages se comprennent : une carte programmée en Arduino ou en blocs peut tenir un des rôles (voir [Scénarios à plusieurs cartes](/docs/software/micropython/parcours/scenarios)).

:::warning Ne pas mêler les scénarios

Le code 0 veut dire « loin » dans le scénario 1 et « proche » dans le scénario 2. Ne pas faire tourner les deux scénarios à portée l'un de l'autre.

:::

## Scénario 2 : capteur {#scenario-2-peripheral-1}

Le capteur `STeaMi-S` mesure la distance toutes les secondes et l'annonce : son nom, puis la distance en mm. C'est le capteur du [scénario 1](/docs/software/micropython/parcours/scenarios/scenario-1#scenario-1-peripheral-1), avec un écran redessiné plus souvent.

**Matériel** : quatre cartes, V1a, V1b ou V1c, une par rôle : celle-ci, [Scénario 2 : premier relais](#scenario-2-relay-1), [Scénario 2 : second relais](#scenario-2-relay-2) et [Scénario 2 : actionneur](#scenario-2-peripheral-2).

**Ce qu'on observe** : l'écran montre le nom, la distance et le courant de la batterie ; la console suit les annonces.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : STeaMi-S, puis Moi : 123 et I: 0.0 mA](/img/software/micropython/activites/scenario-2-peripheral-1-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-S, puis Moi : 113 et I: 0.0 mA](/img/software/micropython/activites/scenario-2-peripheral-1-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/scenario-2-peripheral-1/main.py

```

**Dossier** : <LienSample id="activites/scenario-2-peripheral-1" />.

**En Arduino** : [Scénario 2 : capteur](/docs/software/arduino/parcours/scenarios/scenario-2#scenario-2-peripheral-1).

## Scénario 2 : premier relais {#scenario-2-relay-1}

Le premier relais `STeaMi-R1` écoute 500 ms les cartes `STeaMi` qui portent une distance et retient la dernière reçue d'un `STeaMi-S`. Il la classe sur trois niveaux, 0 sous 300 mm, 1 sous 600 mm, 2 au-delà ou quand le capteur ne voit rien, et annonce ce code d'un octet 500 ms sous son nom.

**Matériel** : quatre cartes, V1a, V1b ou V1c (voir [Scénario 2 : capteur](#scenario-2-peripheral-1)).

**Ce qu'on observe** : la LED rouge s'allume pour le code 0, la verte pour le code 1, la bleue pour le code 2. L'écran montre les quatre dernières cartes entendues et le courant de la batterie.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : STeaMi-R1 en haut et I: 0.0 mA](/img/software/micropython/activites/scenario-2-relay-1-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-R1 en haut et I: 0.0 mA](/img/software/micropython/activites/scenario-2-relay-1-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/scenario-2-relay-1/main.py

```

**Dossier** : <LienSample id="activites/scenario-2-relay-1" />.

**En Arduino** : [Scénario 2 : premier relais](/docs/software/arduino/parcours/scenarios/scenario-2#scenario-2-relay-1).

## Scénario 2 : second relais {#scenario-2-relay-2}

Le second relais `STeaMi-R2` écoute 500 ms le code d'un octet d'un `STeaMi-R` (en pratique R1), allume la LED qui lui correspond (0 rouge, 1 verte, sinon bleue) et réannonce ce code 500 ms sous son nom ; tout code autre que 0 et 1 est réannoncé comme 2.

**Matériel** : quatre cartes, V1a, V1b ou V1c (voir [Scénario 2 : capteur](#scenario-2-peripheral-1)).

**Ce qu'on observe** : la LED rouge (0), verte (1) ou bleue (2) reprend celle du premier relais. L'écran montre le courant de la batterie et les quatre dernières cartes entendues (distance, ou code reçu d'un relais).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : STeaMi-R2 en haut et E:0.00 mA](/img/software/micropython/activites/scenario-2-relay-2-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-R2 en haut et E:0.00 mA](/img/software/micropython/activites/scenario-2-relay-2-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/scenario-2-relay-2/main.py

```

**Dossier** : <LienSample id="activites/scenario-2-relay-2" />.

**En Arduino** : [Scénario 2 : second relais](/docs/software/arduino/parcours/scenarios/scenario-2#scenario-2-relay-2).

## Scénario 2 : actionneur {#scenario-2-peripheral-2}

L'actionneur `STeaMi-A` écoute 500 ms le code d'un octet de `STeaMi-R2` et fait clignoter 200 ms la LED rouge (0 : sous 300 mm), verte (1 : de 300 à 600 mm) ou bleue (2 : au-delà de 600 mm, ou rien à portée). Il n'écoute que R2, ce qui oblige le message à passer par les deux relais.

**Matériel** : quatre cartes, V1a, V1b ou V1c (voir [Scénario 2 : capteur](#scenario-2-peripheral-1)).

**Ce qu'on observe** : la couleur de la LED suit la distance mesurée par le capteur, avec le retard des deux relais. L'écran montre les quatre dernières cartes entendues et le courant de la batterie.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : STeaMi-A en haut et I: 0.0 mA](/img/software/micropython/activites/scenario-2-peripheral-2-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-A en haut et I: 0.0 mA](/img/software/micropython/activites/scenario-2-peripheral-2-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/scenario-2-peripheral-2/main.py

```

**Dossier** : <LienSample id="activites/scenario-2-peripheral-2" />.

**En Arduino** : [Scénario 2 : actionneur](/docs/software/arduino/parcours/scenarios/scenario-2#scenario-2-peripheral-2).
