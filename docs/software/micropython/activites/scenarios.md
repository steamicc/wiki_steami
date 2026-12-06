---
title: Scénarios à plusieurs cartes
sidebar_position: 6
---

import TOCInline from '@theme/TOCInline';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore réannonce activites -->

Scénarios à plusieurs cartes

Trois scénarios Bluetooth où chaque carte tient un rôle : un capteur mesure une distance, des relais la transmettent, un actionneur allume une LED. Chaque rôle a son programme. Les annonces sont non connectables et identiques octet pour octet à celles des croquis Arduino : une classe peut mêler des cartes des deux langages dans un même scénario. Chaque carte demande la pile radio (voir [Bluetooth](./bluetooth)) ; les textes à l'écran et de la console sont en anglais. Pour faire tourner les cartes loin de l'ordinateur, installer chaque programme sur sa carte (voir [Lancer un programme](./#lancer-un-programme)).

La distance vaut −1 quand le capteur ne voit rien, et les relais la prennent alors pour « loin ». Le code d'un octet n'a pas le même sens dans les deux premiers scénarios : 0 veut dire « loin » dans le scénario 1 et « proche » dans le scénario 2. Ne pas faire tourner ces deux scénarios à portée l'un de l'autre.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Scénario 1 : capteur {#scenario-1-peripheral-1}

Le scénario 1 compte trois cartes : le capteur `STeaMi-S`, le relais `STeaMi-R` et l'actionneur `STeaMi-A`. Le capteur mesure la distance toutes les secondes et l'annonce : son nom, puis la distance en mm dans les données fabricant (entier signé de 2 octets, petit-boutiste, sans identifiant de fabricant).

**Matériel** : trois cartes, V1a, V1b ou V1c, une par rôle : celle-ci, [Scénario 1 : relais](#scenario-1-relay) et [Scénario 1 : actionneur](#scenario-1-peripheral-2).

**Ce qu'on observe** : l'écran montre le nom, la distance et le courant de la batterie ; la console suit les annonces.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran de 128 pixels d'une V1b : STeaMi-S, puis Me: suivi de la distance mesurée et I: suivi du courant de la batterie](/img/software/micropython/activites/scenario-1-peripheral-1-v1b.png)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-S, puis Me: suivi de la distance mesurée et I: suivi du courant de la batterie](/img/software/micropython/activites/scenario-1-peripheral-1-v1c.png)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/scenario-1-peripheral-1/main.py

```

**Dossier** : <LienSample id="activites/scenario-1-peripheral-1" />.

**En Arduino** : [Scénario 1 : capteur](../../arduino/activites/scenarios#scenario-1-peripheral-1).

## Scénario 1 : relais {#scenario-1-relay}

Le relais `STeaMi-R` écoute 500 ms les annonces des cartes `STeaMi` qui portent une distance et retient la dernière reçue d'un `STeaMi-S`. Il en tire une commande d'un octet, 1 jusqu'à 300 mm, 0 au-delà ou quand le capteur ne voit rien, qu'il annonce 500 ms sous son nom.

**Matériel** : trois cartes, V1a, V1b ou V1c (voir [Scénario 1 : capteur](#scenario-1-peripheral-1)).

**Ce qu'on observe** : la LED verte s'allume pour la commande 1 (présence proche), la rouge pour la commande 0. L'écran montre les trois dernières cartes entendues et le courant de la batterie.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran de 128 pixels d'une V1b : STeaMi-R en haut et I: suivi du courant de la batterie](/img/software/micropython/activites/scenario-1-relay-v1b.png)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-R en haut et I: suivi du courant de la batterie](/img/software/micropython/activites/scenario-1-relay-v1c.png)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/scenario-1-relay/main.py

```

**Dossier** : <LienSample id="activites/scenario-1-relay" />.

**En Arduino** : [Scénario 1 : relais](../../arduino/activites/scenarios#scenario-1-relay).

## Scénario 1 : actionneur {#scenario-1-peripheral-2}

L'actionneur `STeaMi-A` écoute 500 ms. Quand un `STeaMi-R` annonce une commande d'un octet, il fait clignoter 200 ms la LED verte (commande 1 : présence proche, au plus 300 mm) ou la LED rouge (commande 0 : loin, ou rien à portée).

**Matériel** : trois cartes, V1a, V1b ou V1c (voir [Scénario 1 : capteur](#scenario-1-peripheral-1)).

**Ce qu'on observe** : la LED clignote en vert quand un objet est à moins de 300 mm du capteur, en rouge sinon. L'écran montre les trois dernières cartes entendues et le courant de la batterie.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran de 128 pixels d'une V1b : STeaMi-A en haut et I: suivi du courant de la batterie](/img/software/micropython/activites/scenario-1-peripheral-2-v1b.png)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-A en haut et I: suivi du courant de la batterie](/img/software/micropython/activites/scenario-1-peripheral-2-v1c.png)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/scenario-1-peripheral-2/main.py

```

**Dossier** : <LienSample id="activites/scenario-1-peripheral-2" />.

**En Arduino** : [Scénario 1 : actionneur](../../arduino/activites/scenarios#scenario-1-peripheral-2).

## Scénario 2 : capteur {#scenario-2-peripheral-1}

Le scénario 2 compte quatre cartes : le capteur `STeaMi-S`, le premier relais `STeaMi-R1`, le second relais `STeaMi-R2` et l'actionneur `STeaMi-A`. Le capteur est celui du scénario 1, avec un écran redessiné plus souvent.

**Matériel** : quatre cartes, V1a, V1b ou V1c, une par rôle : celle-ci, [Scénario 2 : premier relais](#scenario-2-relay-1), [Scénario 2 : second relais](#scenario-2-relay-2) et [Scénario 2 : actionneur](#scenario-2-peripheral-2).

**Ce qu'on observe** : l'écran montre le nom, la distance et le courant de la batterie ; la console suit les annonces.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran de 128 pixels d'une V1b : STeaMi-S, puis Me: suivi de la distance mesurée et I: suivi du courant de la batterie](/img/software/micropython/activites/scenario-2-peripheral-1-v1b.png)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-S, puis Me: suivi de la distance mesurée et I: suivi du courant de la batterie](/img/software/micropython/activites/scenario-2-peripheral-1-v1c.png)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/scenario-2-peripheral-1/main.py

```

**Dossier** : <LienSample id="activites/scenario-2-peripheral-1" />.

**En Arduino** : [Scénario 2 : capteur](../../arduino/activites/scenarios#scenario-2-peripheral-1).

## Scénario 2 : premier relais {#scenario-2-relay-1}

Le premier relais `STeaMi-R1` écoute 500 ms les cartes `STeaMi` qui portent une distance et retient la dernière reçue d'un `STeaMi-S`. Il la classe sur trois niveaux, 0 sous 300 mm, 1 sous 600 mm, 2 au-delà ou quand le capteur ne voit rien, et annonce ce code d'un octet 500 ms sous son nom.

**Matériel** : quatre cartes, V1a, V1b ou V1c (voir [Scénario 2 : capteur](#scenario-2-peripheral-1)).

**Ce qu'on observe** : la LED rouge s'allume pour le code 0, la verte pour le code 1, la bleue pour le code 2. L'écran montre les quatre dernières cartes entendues et le courant de la batterie.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran de 128 pixels d'une V1b : STeaMi-R1 en haut et I: suivi du courant de la batterie](/img/software/micropython/activites/scenario-2-relay-1-v1b.png)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-R1 en haut et I: suivi du courant de la batterie](/img/software/micropython/activites/scenario-2-relay-1-v1c.png)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/scenario-2-relay-1/main.py

```

**Dossier** : <LienSample id="activites/scenario-2-relay-1" />.

**En Arduino** : [Scénario 2 : premier relais](../../arduino/activites/scenarios#scenario-2-relay-1).

## Scénario 2 : second relais {#scenario-2-relay-2}

Le second relais `STeaMi-R2` écoute 500 ms le code d'un octet d'un `STeaMi-R` (en pratique R1), allume la LED qui lui correspond (0 rouge, 1 verte, sinon bleue) et réannonce ce code 500 ms sous son nom ; tout code autre que 0 et 1 est réannoncé comme 2.

**Matériel** : quatre cartes, V1a, V1b ou V1c (voir [Scénario 2 : capteur](#scenario-2-peripheral-1)).

**Ce qu'on observe** : la LED rouge (0), verte (1) ou bleue (2) reprend celle du premier relais. L'écran montre le courant de la batterie et les quatre dernières cartes entendues (distance, ou code reçu d'un relais).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran de 128 pixels d'une V1b : STeaMi-R2 en haut et E: suivi de l'écart de courant](/img/software/micropython/activites/scenario-2-relay-2-v1b.png)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-R2 en haut et E: suivi de l'écart de courant](/img/software/micropython/activites/scenario-2-relay-2-v1c.png)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/scenario-2-relay-2/main.py

```

**Dossier** : <LienSample id="activites/scenario-2-relay-2" />.

**En Arduino** : [Scénario 2 : second relais](../../arduino/activites/scenarios#scenario-2-relay-2).

## Scénario 2 : actionneur {#scenario-2-peripheral-2}

L'actionneur `STeaMi-A` écoute 500 ms le code d'un octet de `STeaMi-R2` et fait clignoter 200 ms la LED rouge (0 : sous 300 mm), verte (1 : de 300 à 600 mm) ou bleue (2 : au-delà de 600 mm, ou rien à portée). Il n'écoute que R2, ce qui oblige le message à passer par les deux relais.

**Matériel** : quatre cartes, V1a, V1b ou V1c (voir [Scénario 2 : capteur](#scenario-2-peripheral-1)).

**Ce qu'on observe** : la couleur de la LED suit la distance mesurée par le capteur, avec le retard des deux relais. L'écran montre les quatre dernières cartes entendues et le courant de la batterie.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran de 128 pixels d'une V1b : STeaMi-A en haut et I: suivi du courant de la batterie](/img/software/micropython/activites/scenario-2-peripheral-2-v1b.png)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-A en haut et I: suivi du courant de la batterie](/img/software/micropython/activites/scenario-2-peripheral-2-v1c.png)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/scenario-2-peripheral-2/main.py

```

**Dossier** : <LienSample id="activites/scenario-2-peripheral-2" />.

**En Arduino** : [Scénario 2 : actionneur](../../arduino/activites/scenarios#scenario-2-peripheral-2).

## Scénario 3 : périphérique P1 {#scenario-3-peripheral-1}

Le scénario 3 est un petit maillage de six cartes : trois périphériques, `STeaMi-P1` à `STeaMi-P3`, et trois relais, `STeaMi-R1` à `STeaMi-R3`. P1 envoie sa distance à P2, P2 à P3 et P3 à P1, à travers les relais : un message arrive même quand le destinataire est hors de portée de l'émetteur. Les messages font 6 octets (émetteur, destinataire, numéro de séquence, nombre de relais traversés, distance en mm), masqués par un XOR avec 0x5A, après l'identifiant de fabricant 0xFFFF. Le format est dans `mesh.py`, le code commun des périphériques dans `peripheral_base.py`, copiés dans le dossier de chacune des six cartes (voir par exemple <LienSample id="activites/scenario-3-peripheral-1" />). Une annonce BLE tient en 31 octets au plus : le message est codé en binaire plutôt qu'en JSON, et le XOR n'est pas un vrai chiffrement.

Chaque périphérique mesure la distance et l'annonce 500 ms pour le suivant de la chaîne, puis écoute les relais 1 s. Il allume sa LED quand la distance reçue du précédent est sous 300 mm, et l'éteint sinon, y compris pour −1 (rien à portée, donc loin). La LED de P1 est la verte.

**Matériel** : six cartes, V1a, V1b ou V1c : les trois périphériques ([P2](#scenario-3-peripheral-2), [P3](#scenario-3-peripheral-3)) et les trois relais ([R1](#scenario-3-relay-1), [R2](#scenario-3-relay-2), [R3](#scenario-3-relay-3)).

**Ce qu'on observe** : la LED verte de P1 s'allume quand un objet est à moins de 300 mm du capteur de P3. La console suit les envois et les réceptions.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran de 128 pixels d'une V1b : Peripheral node et STeaMi-P1 au centre](/img/software/micropython/activites/scenario-3-peripheral-1-v1b.png)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Peripheral node et STeaMi-P1 au centre](/img/software/micropython/activites/scenario-3-peripheral-1-v1c.png)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/scenario-3-peripheral-1/main.py

```

**Dossier** : <LienSample id="activites/scenario-3-peripheral-1" />.

**En Arduino** : [Scénario 3 : périphérique P1](../../arduino/activites/scenarios#scenario-3-peripheral-1).

## Scénario 3 : périphérique P2 {#scenario-3-peripheral-2}

Le périphérique P2 reçoit la distance de P1 et envoie la sienne à P3. Sa LED est la rouge.

**Matériel** : six cartes, V1a, V1b ou V1c (voir [Scénario 3 : périphérique P1](#scenario-3-peripheral-1)).

**Ce qu'on observe** : la LED rouge de P2 s'allume quand un objet est à moins de 300 mm du capteur de P1.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran de 128 pixels d'une V1b : Peripheral node et STeaMi-P2 au centre](/img/software/micropython/activites/scenario-3-peripheral-2-v1b.png)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Peripheral node et STeaMi-P2 au centre](/img/software/micropython/activites/scenario-3-peripheral-2-v1c.png)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/scenario-3-peripheral-2/main.py

```

**Dossier** : <LienSample id="activites/scenario-3-peripheral-2" />.

**En Arduino** : [Scénario 3 : périphérique P2](../../arduino/activites/scenarios#scenario-3-peripheral-2).

## Scénario 3 : périphérique P3 {#scenario-3-peripheral-3}

Le périphérique P3 reçoit la distance de P2 et envoie la sienne à P1. Sa LED est la bleue.

**Matériel** : six cartes, V1a, V1b ou V1c (voir [Scénario 3 : périphérique P1](#scenario-3-peripheral-1)).

**Ce qu'on observe** : la LED bleue de P3 s'allume quand un objet est à moins de 300 mm du capteur de P2.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran de 128 pixels d'une V1b : Peripheral node et STeaMi-P3 au centre](/img/software/micropython/activites/scenario-3-peripheral-3-v1b.png)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Peripheral node et STeaMi-P3 au centre](/img/software/micropython/activites/scenario-3-peripheral-3-v1c.png)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/scenario-3-peripheral-3/main.py

```

**Dossier** : <LienSample id="activites/scenario-3-peripheral-3" />.

**En Arduino** : [Scénario 3 : périphérique P3](../../arduino/activites/scenarios#scenario-3-peripheral-3).

## Scénario 3 : relais R1 {#scenario-3-relay-1}

Chaque relais écoute 800 ms toutes les cartes du maillage, puis réannonce 300 ms sous son nom chaque nouveau message, avec un relais de plus dans son compte. Il jette un message déjà passé par 3 relais (`MAX_HOPS`) ou déjà vu : il retient le dernier numéro de séquence de chaque émetteur. Le code commun des relais est dans `relay_base.py`, copié dans chaque dossier ; les trois relais ne diffèrent que par leur nom. L'écran montre le nom du relais et « Relay mesh node ».

**Matériel** : six cartes, V1a, V1b ou V1c (voir [Scénario 3 : périphérique P1](#scenario-3-peripheral-1)).

**Ce qu'on observe** : la console suit les messages relayés (`STeaMi-R1 relays 250 mm from STeaMi-P1 to STeaMi-P2 (hop 1)`).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran de 128 pixels d'une V1b : STeaMi-R1 en haut et Relay mesh node au centre](/img/software/micropython/activites/scenario-3-relay-1-v1b.png)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-R1 en haut et Relay mesh node au centre](/img/software/micropython/activites/scenario-3-relay-1-v1c.png)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/scenario-3-relay-1/main.py

```

**Dossier** : <LienSample id="activites/scenario-3-relay-1" />.

**En Arduino** : [Scénario 3 : relais R1](../../arduino/activites/scenarios#scenario-3-relay-1).

## Scénario 3 : relais R2 {#scenario-3-relay-2}

Le relais `STeaMi-R2` fonctionne comme [R1](#scenario-3-relay-1), sous son propre nom.

**Matériel** : six cartes, V1a, V1b ou V1c (voir [Scénario 3 : périphérique P1](#scenario-3-peripheral-1)).

**Ce qu'on observe** : la console suit les messages relayés.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran de 128 pixels d'une V1b : STeaMi-R2 en haut et Relay mesh node au centre](/img/software/micropython/activites/scenario-3-relay-2-v1b.png)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-R2 en haut et Relay mesh node au centre](/img/software/micropython/activites/scenario-3-relay-2-v1c.png)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/scenario-3-relay-2/main.py

```

**Dossier** : <LienSample id="activites/scenario-3-relay-2" />.

**En Arduino** : [Scénario 3 : relais R2](../../arduino/activites/scenarios#scenario-3-relay-2).

## Scénario 3 : relais R3 {#scenario-3-relay-3}

Le relais `STeaMi-R3` fonctionne comme [R1](#scenario-3-relay-1), sous son propre nom.

**Matériel** : six cartes, V1a, V1b ou V1c (voir [Scénario 3 : périphérique P1](#scenario-3-peripheral-1)).

**Ce qu'on observe** : la console suit les messages relayés.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran de 128 pixels d'une V1b : STeaMi-R3 en haut et Relay mesh node au centre](/img/software/micropython/activites/scenario-3-relay-3-v1b.png)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-R3 en haut et Relay mesh node au centre](/img/software/micropython/activites/scenario-3-relay-3-v1c.png)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/scenario-3-relay-3/main.py

```

**Dossier** : <LienSample id="activites/scenario-3-relay-3" />.

**En Arduino** : [Scénario 3 : relais R3](../../arduino/activites/scenarios#scenario-3-relay-3).
