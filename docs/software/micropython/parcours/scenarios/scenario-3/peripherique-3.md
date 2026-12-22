---
title: 'Scénario 3 : périphérique P3'
sidebar_position: 3
sidebar_label: Périphérique P3
description: 'Programmer la carte STeaMi-P3, qui mesure une distance et réagit à celle de P2.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets réannonce réannoncé -->

# Scénario 3 : périphérique P3

Le périphérique P3 reçoit la distance de P2 et envoie la sienne à P1. Sa LED est la bleue.

**Matériel** : une carte V1c, V1b ou V1a pour ce rôle, avec sa [pile radio](/docs/software/preparer/pile-radio). Le réseau complet demande six cartes : voir [Scénario 3 : un réseau maillé](/docs/software/micropython/parcours/scenarios/scenario-3).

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

**En Arduino** : [Scénario 3 : périphérique P3](/docs/software/arduino/parcours/scenarios/scenario-3/peripherique-3).

**Carte suivante** : [relais R1](/docs/software/micropython/parcours/scenarios/scenario-3/relais-1).
