---
title: 'Scénario 2 : capteur'
sidebar_position: 1
sidebar_label: Capteur
description: "Programmer la carte qui mesure une distance et l'annonce par Bluetooth."
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets réannonce réannoncé -->

# Scénario 2 : capteur

Le capteur `STeaMi-S` mesure la distance toutes les secondes et l'annonce : son nom, puis la distance en mm. C'est le capteur du [scénario 1](/docs/software/micropython/parcours/scenarios/scenario-1/capteur), avec un écran redessiné plus souvent.

**Matériel** : une carte V1c, V1b ou V1a pour ce rôle, avec sa [pile radio](/docs/software/preparer/pile-radio). La chaîne complète demande quatre cartes : voir [Scénario 2 : deux relais](/docs/software/micropython/parcours/scenarios/scenario-2).

**Ce qu'on observe** : l'écran montre le nom, la distance et le courant de la batterie ; la console suit les annonces.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : STeaMi-S, puis Moi : 123 et I: 0.0 mA](/img/software/micropython/activites/scenario-2-peripheral-1-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-S, puis Moi : 113 et I: 0.0 mA](/img/software/micropython/activites/scenario-2-peripheral-1-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/scenario-2-peripheral-1/main.py

```

**Dossier** : <LienSample id="activites/scenario-2-peripheral-1" />.

**En Arduino** : [Scénario 2 : capteur](/docs/software/arduino/parcours/scenarios/scenario-2/capteur).

**Carte suivante** : [premier relais](/docs/software/micropython/parcours/scenarios/scenario-2/relais-1).
