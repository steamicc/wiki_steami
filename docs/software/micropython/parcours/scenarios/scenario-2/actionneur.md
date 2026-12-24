---
title: 'Scénario 2 : actionneur'
sidebar_position: 4
sidebar_label: Actionneur
description: 'Programmer la carte qui allume sa LED selon le code du second relais.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets réannonce réannoncé -->

# Scénario 2 : actionneur

L'actionneur `STeaMi-A` écoute 500 ms le code d'un octet de `STeaMi-R2` et fait clignoter 200 ms la LED rouge (0 : sous 300 mm), verte (1 : de 300 à 600 mm) ou bleue (2 : au-delà de 600 mm, ou rien à portée). Il n'écoute que R2, ce qui oblige le message à passer par les deux relais.

**Matériel** : une carte V1c, V1b ou V1a pour ce rôle, avec sa [pile radio](/docs/software/preparer/pile-radio). La chaîne complète demande quatre cartes : voir [Scénario 2 : deux relais](/docs/software/micropython/parcours/scenarios/scenario-2).

**Ce qu'on observe** : la couleur de la LED suit la distance mesurée par le capteur, avec le retard des deux relais. L'écran montre le courant de la batterie et jusqu'à quatre cartes, les dernières entendues : `STeaMi-R2` avec son code, et celles qui annoncent une distance, comme le capteur s'il est à portée. `STeaMi-R1` n'y apparaît pas.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : STeaMi-A en haut et I: 0.0 mA](/img/software/micropython/activites/scenario-2-peripheral-2-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-A en haut et I: 0.0 mA](/img/software/micropython/activites/scenario-2-peripheral-2-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/scenario-2-peripheral-2/main.py

```

**Dossier** : <LienSample id="activites/scenario-2-peripheral-2" />.

**En Arduino** : [Scénario 2 : actionneur](/docs/software/arduino/parcours/scenarios/scenario-2/actionneur).

**Dernière carte** : lancer toute la chaîne, dans l'[ordre de mise en route](/docs/software/micropython/parcours/scenarios/scenario-2#mise-en-route).
