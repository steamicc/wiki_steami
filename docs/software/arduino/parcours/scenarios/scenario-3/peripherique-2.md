---
title: 'Scénario 3 : périphérique P2'
sidebar_position: 2
sidebar_label: Périphérique P2
description: 'Programmer la carte STeaMi-P2, qui mesure une distance et réagit à celle de P1.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets réannonce réannoncé -->

# Scénario 3 : périphérique P2

Le périphérique P2 reçoit la distance de P1 et envoie la sienne à P3. Sa LED est la rouge.

**Matériel** : une carte V1c, V1b ou V1a pour ce rôle, avec sa [pile radio](/docs/software/preparer/pile-radio). Le réseau complet demande six cartes : voir [Scénario 3 : un réseau maillé](/docs/software/arduino/parcours/scenarios/scenario-3).

**Ce qu'on observe** : la LED rouge de P2 s'allume quand un objet est à moins de 300 mm du capteur de P1. L'écran montre « Périphérique » et le nom de la carte.

**En MicroPython** : [Scénario 3 : périphérique P2](/docs/software/micropython/parcours/scenarios/scenario-3/peripherique-2).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Périphérique et STeaMi-P2 au centre](/img/software/arduino/activites/scenario-3-peripheral-2-v1c.webp)

</Release>
</ReleaseTabs>

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-3-peripheral-2/scenario-3-peripheral-2.ino

```

<EssayerExemple id="activites/scenario-3-peripheral-2" source="sample" />

**Carte suivante** : [périphérique P3](/docs/software/arduino/parcours/scenarios/scenario-3/peripherique-3).
