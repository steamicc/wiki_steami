---
title: 'Scénario 2 : second relais'
sidebar_position: 3
sidebar_label: Second relais
description: 'Programmer la carte qui répète le code du premier relais.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets réannonce réannoncé -->

# Scénario 2 : second relais

Le second relais `STeaMi-R2` écoute 500 ms le code d'un octet d'un `STeaMi-R` (en pratique R1), allume la LED qui lui correspond (0 rouge, 1 verte, sinon bleue) et réannonce ce code 500 ms sous son nom ; tout code autre que 0 et 1 est réannoncé comme 2.

**Matériel** : une carte V1c, V1b ou V1a pour ce rôle, avec sa [pile radio](/docs/software/preparer/pile-radio). La chaîne complète demande quatre cartes : voir [Scénario 2 : deux relais](/docs/software/micropython/parcours/scenarios/scenario-2).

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

**En Arduino** : [Scénario 2 : second relais](/docs/software/arduino/parcours/scenarios/scenario-2/relais-2).

**Carte suivante** : [actionneur](/docs/software/micropython/parcours/scenarios/scenario-2/actionneur).
