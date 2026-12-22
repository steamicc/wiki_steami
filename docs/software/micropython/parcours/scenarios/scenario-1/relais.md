---
title: 'Scénario 1 : relais'
sidebar_position: 2
sidebar_label: Relais
description: 'Programmer la carte qui reçoit la distance et annonce une commande.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets réannonce réannoncé -->

# Scénario 1 : relais

Le relais `STeaMi-R` écoute 500 ms les annonces des cartes `STeaMi` qui portent une distance et retient la dernière reçue d'un `STeaMi-S`. Il en tire une commande d'un octet, 1 jusqu'à 300 mm, 0 au-delà ou quand le capteur ne voit rien, qu'il annonce 500 ms sous son nom.

**Matériel** : une carte V1c, V1b ou V1a pour ce rôle, avec sa [pile radio](/docs/software/preparer/pile-radio). La chaîne complète demande trois cartes : voir [Scénario 1 : trois cartes](/docs/software/micropython/parcours/scenarios/scenario-1).

**Ce qu'on observe** : la LED verte s'allume pour la commande 1 (présence proche), la rouge pour la commande 0. L'écran montre les trois dernières cartes entendues et le courant de la batterie.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : STeaMi-R en haut et I: 0.0 mA](/img/software/micropython/activites/scenario-1-relay-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-R en haut et I: 0.0 mA](/img/software/micropython/activites/scenario-1-relay-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/scenario-1-relay/main.py

```

**Dossier** : <LienSample id="activites/scenario-1-relay" />.

**En Arduino** : [Scénario 1 : relais](/docs/software/arduino/parcours/scenarios/scenario-1/relais).

**Carte suivante** : [actionneur](/docs/software/micropython/parcours/scenarios/scenario-1/actionneur).
