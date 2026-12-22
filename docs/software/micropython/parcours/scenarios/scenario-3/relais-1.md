---
title: 'Scénario 3 : relais R1'
sidebar_position: 4
sidebar_label: Relais R1
description: 'Programmer la carte STeaMi-R1, qui répète les messages du réseau.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets réannonce réannoncé -->

# Scénario 3 : relais R1

Chaque relais écoute environ 800 ms toutes les cartes du maillage (un court temps au hasard évite que les cartes restent calées ensemble), puis réannonce 300 ms sous son nom chaque nouveau message, avec un relais de plus dans son compte. Il jette un message déjà passé par 3 relais (`MAX_HOPS`) ou déjà vu : il retient le dernier numéro de séquence de chaque émetteur. Le code commun des relais est dans `relay_base.py`, copié dans chaque dossier ; les trois relais ne diffèrent que par leur nom. L'écran montre le nom du relais et « Relais maillé ».

**Matériel** : une carte V1c, V1b ou V1a pour ce rôle, avec sa [pile radio](/docs/software/preparer/pile-radio). Le réseau complet demande six cartes : voir [Scénario 3 : un réseau maillé](/docs/software/micropython/parcours/scenarios/scenario-3).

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

**En Arduino** : [Scénario 3 : relais R1](/docs/software/arduino/parcours/scenarios/scenario-3/relais-1).

**Carte suivante** : [relais R2](/docs/software/micropython/parcours/scenarios/scenario-3/relais-2).
