---
title: 'Scénario 1 : trois cartes'
sidebar_position: 1
description: 'Un capteur, un relais, un actionneur.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Scénario 1 : trois cartes

Trois cartes forment une chaîne : le capteur `STeaMi-S` annonce une distance, le relais `STeaMi-R` en tire une commande, et l'actionneur `STeaMi-A` fait clignoter sa LED selon cette commande. La commande vaut 1 (LED verte) quand un objet est à 300 mm au plus du capteur, et 0 (LED rouge) au-delà ou quand le capteur ne voit rien.

Chaque rôle a son programme, à installer sur sa carte. Chaque carte a besoin de la [pile radio](/docs/software/preparer/pile-radio). Les trois langages se comprennent : une carte programmée en Arduino ou en blocs peut tenir un des rôles (voir [Scénarios à plusieurs cartes](/docs/software/micropython/parcours/scenarios)).

:::warning Ne pas mêler les scénarios

Le code 0 veut dire « loin » dans le scénario 1 et « proche » dans le scénario 2. Ne pas faire tourner les deux scénarios à portée l'un de l'autre.

:::

## Scénario 1 : capteur {#scenario-1-peripheral-1}

Le capteur `STeaMi-S` mesure la distance toutes les secondes et l'annonce : son nom, puis la distance en mm dans les données fabricant (entier signé de 2 octets, petit-boutiste, sans identifiant de fabricant).

**Matériel** : trois cartes, V1a, V1b ou V1c, une par rôle : celle-ci, [Scénario 1 : relais](#scenario-1-relay) et [Scénario 1 : actionneur](#scenario-1-peripheral-2).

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

**En Arduino** : [Scénario 1 : capteur](/docs/software/arduino/parcours/scenarios/scenario-1#scenario-1-peripheral-1).

## Scénario 1 : relais {#scenario-1-relay}

Le relais `STeaMi-R` écoute 500 ms les annonces des cartes `STeaMi` qui portent une distance et retient la dernière reçue d'un `STeaMi-S`. Il en tire une commande d'un octet, 1 jusqu'à 300 mm, 0 au-delà ou quand le capteur ne voit rien, qu'il annonce 500 ms sous son nom.

**Matériel** : trois cartes, V1a, V1b ou V1c (voir [Scénario 1 : capteur](#scenario-1-peripheral-1)).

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

**En Arduino** : [Scénario 1 : relais](/docs/software/arduino/parcours/scenarios/scenario-1#scenario-1-relay).

## Scénario 1 : actionneur {#scenario-1-peripheral-2}

L'actionneur `STeaMi-A` écoute 500 ms. Quand un `STeaMi-R` annonce une commande d'un octet, il fait clignoter 200 ms la LED verte (commande 1 : présence proche, au plus 300 mm) ou la LED rouge (commande 0 : loin, ou rien à portée).

**Matériel** : trois cartes, V1a, V1b ou V1c (voir [Scénario 1 : capteur](#scenario-1-peripheral-1)).

**Ce qu'on observe** : la LED clignote en vert quand un objet est à moins de 300 mm du capteur, en rouge sinon. L'écran montre les trois dernières cartes entendues et le courant de la batterie.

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

**En Arduino** : [Scénario 1 : actionneur](/docs/software/arduino/parcours/scenarios/scenario-1#scenario-1-peripheral-2).
