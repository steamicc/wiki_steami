---
title: 'Scénario 1 : actionneur'
sidebar_position: 3
sidebar_label: Actionneur
description: 'Programmer la carte qui allume sa LED selon la commande du relais.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets réannonce réannoncé -->

# Scénario 1 : actionneur

L'actionneur `STeaMi-A` écoute 500 ms. Quand un `STeaMi-R` annonce une commande d'un octet, il fait clignoter 200 ms la LED verte (commande 1 : présence proche, au plus 300 mm) ou la LED rouge (commande 0 : loin, ou rien à portée).

**Matériel** : une carte V1c, V1b ou V1a pour ce rôle, avec sa [pile radio](/docs/software/preparer/pile-radio). La chaîne complète demande trois cartes : voir [Scénario 1 : trois cartes](/docs/software/micropython/parcours/scenarios/scenario-1).

**Ce qu'on observe** : la LED clignote en vert quand un objet est à moins de 300 mm du capteur, en rouge sinon. L'écran montre le courant de la batterie et les trois dernières cartes entendues qui annoncent une distance, comme le capteur s'il est à portée. Le relais, qui annonce une commande, n'y apparaît pas.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : STeaMi-A en haut et I: 0.0 mA](/img/software/micropython/activites/scenario-1-peripheral-2-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-A en haut et I: 0.0 mA](/img/software/micropython/activites/scenario-1-peripheral-2-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/scenario-1-peripheral-2/main.py

```

**Dossier** : <LienSample id="activites/scenario-1-peripheral-2" />.

**En Arduino** : [Scénario 1 : actionneur](/docs/software/arduino/parcours/scenarios/scenario-1/actionneur).

**Dernière carte** : lancer toute la chaîne, dans l'[ordre de mise en route](/docs/software/micropython/parcours/scenarios/scenario-1#mise-en-route).
