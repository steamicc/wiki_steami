---
title: 'Scénario 3 : relais R2'
sidebar_position: 5
sidebar_label: Relais R2
description: 'Programmer la carte STeaMi-R2, qui répète les messages du réseau.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets réannonce réannoncé -->

# Scénario 3 : relais R2

Le relais `STeaMi-R2` fonctionne comme [R1](/docs/software/micropython/parcours/scenarios/scenario-3/relais-1), sous son propre nom.

**Matériel** : une carte V1c, V1b ou V1a pour ce rôle, avec sa [pile radio](/docs/software/preparer/pile-radio). Le réseau complet demande six cartes : voir [Scénario 3 : un réseau maillé](/docs/software/micropython/parcours/scenarios/scenario-3).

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

**En Arduino** : [Scénario 3 : relais R2](/docs/software/arduino/parcours/scenarios/scenario-3/relais-2).

**Carte suivante** : [relais R3](/docs/software/micropython/parcours/scenarios/scenario-3/relais-3).
