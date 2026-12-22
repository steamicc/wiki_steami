---
title: Réseau de cartes qui partagent leur distance
sidebar_position: 6
description: 'Chaque carte annonce sa mesure et affiche celles des autres.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Réseau de cartes qui partagent leur distance

Chaque carte mesure une distance avec son capteur VL53L1X, l'annonce sous le nom `STeaMi-` suivi des deux derniers octets de son adresse, écoute les autres cartes STeaMi et affiche sa distance et celles des cartes entendues. Elle alterne écoute et annonce non connectable. La distance part en mm, dans des données fabricant de 2 octets (entier signé de 16 bits, petit-boutiste).

**Matériel** : deux cartes ou plus, V1a, V1b ou V1c, chacune avec la [pile radio](/docs/software/preparer/pile-radio). Le mode ÉMETTRE de la démo à menus, [Le tour de la carte en un programme](/docs/software/micropython/projets/objets/demo), parle le même format.

**Ce qu'on observe** : chaque carte affiche sa distance et celles des autres. La console suit les distances reçues, en mm. L'écran montre les quatre cartes entendues le plus récemment.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : STeaMi-2C72 en haut et, en dessous, Moi : 122](/img/software/micropython/activites/ble-steami-adv-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-37DE en haut et, en dessous, Moi : 114](/img/software/micropython/activites/ble-steami-adv-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/ble-steami-adv/main.py

```

**Dossier** : <LienSample id="activites/ble-steami-adv" />.

**En Arduino** : [Réseau de cartes qui partagent leur distance](/docs/software/arduino/projets/plusieurs/ble-steami-adv).

**Pour comprendre** : [Mesurer la distance](/docs/software/micropython/explorer/distance/mesurer) et [Annonces et proximité](/docs/software/micropython/explorer/radio/annonces-radio).
