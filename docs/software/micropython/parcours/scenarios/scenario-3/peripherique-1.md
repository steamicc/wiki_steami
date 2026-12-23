---
title: 'Scénario 3 : périphérique P1'
sidebar_position: 1
sidebar_label: Périphérique P1
description: 'Programmer la carte STeaMi-P1, qui mesure une distance et réagit à celle de P3.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets réannonce réannoncé -->

# Scénario 3 : périphérique P1

Chaque périphérique mesure la distance et l'annonce 500 ms pour le suivant de la chaîne, puis écoute les relais environ 1 s. Il allume sa LED quand la distance reçue du précédent est sous 300 mm, et l'éteint sinon, y compris pour −1 (rien à portée, donc loin). La LED de P1 est la verte.

**Matériel** : une carte V1c, V1b ou V1a pour ce rôle, avec sa [pile radio](/docs/software/preparer/pile-radio). Le réseau complet demande six cartes : voir [Scénario 3 : un réseau maillé](/docs/software/micropython/parcours/scenarios/scenario-3).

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

**En Arduino** : [Scénario 3 : périphérique P1](/docs/software/arduino/parcours/scenarios/scenario-3/peripherique-1).

**Carte suivante** : [périphérique P2](/docs/software/micropython/parcours/scenarios/scenario-3/peripherique-2).
