---
title: 'Scénario 2 : premier relais'
sidebar_position: 2
sidebar_label: Premier relais
description: 'Programmer la carte qui reçoit la distance et la classe en trois niveaux.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets réannonce réannoncé -->

# Scénario 2 : premier relais

Le premier relais `STeaMi-R1` écoute 500 ms les cartes `STeaMi` qui portent une distance et retient la dernière reçue d'un `STeaMi-S`. Il la classe sur trois niveaux, 0 sous 300 mm, 1 sous 600 mm, 2 au-delà ou quand le capteur ne voit rien, et annonce ce code d'un octet 500 ms sous son nom.

**Matériel** : une carte V1c, V1b ou V1a pour ce rôle, avec sa [pile radio](/docs/software/preparer/pile-radio). La chaîne complète demande quatre cartes : voir [Scénario 2 : deux relais](/docs/software/micropython/parcours/scenarios/scenario-2).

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

**En Arduino** : [Scénario 2 : premier relais](/docs/software/arduino/parcours/scenarios/scenario-2/relais-1).

**Carte suivante** : [second relais](/docs/software/micropython/parcours/scenarios/scenario-2/relais-2).
