---
title: 'Scénario 1 : capteur'
sidebar_position: 1
sidebar_label: Capteur
description: "Programmer la carte qui mesure une distance et l'annonce par Bluetooth."
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets réannonce réannoncé -->

# Scénario 1 : capteur

Le capteur `STeaMi-S` mesure la distance toutes les secondes et l'annonce : son nom, puis la distance en mm dans les données fabricant (entier signé de 2 octets, petit-boutiste, sans identifiant de fabricant).

**Matériel** : une carte V1c, V1b ou V1a pour ce rôle, avec sa [pile radio](/docs/software/preparer/pile-radio). La chaîne complète demande trois cartes : voir [Scénario 1 : trois cartes](/docs/software/micropython/parcours/scenarios/scenario-1).

**Ce qu'on observe** : l'écran montre le nom, la distance et le courant de la batterie ; la console suit les annonces.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : STeaMi-S, puis Moi : 122 et I: 0.0 mA](/img/software/micropython/activites/scenario-1-peripheral-1-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-S, puis Moi : 114 et I: 0.0 mA](/img/software/micropython/activites/scenario-1-peripheral-1-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/scenario-1-peripheral-1/main.py

```

**Dossier** : <LienSample id="activites/scenario-1-peripheral-1" />.

**En Arduino** : [Scénario 1 : capteur](/docs/software/arduino/parcours/scenarios/scenario-1/capteur).

**Carte suivante** : [relais](/docs/software/micropython/parcours/scenarios/scenario-1/relais).
