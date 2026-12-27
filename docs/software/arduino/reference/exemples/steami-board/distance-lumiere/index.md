---
title: 'Exemples STEAMI_BOARD : distance et lumière'
sidebar_position: 3
sidebar_label: 'Distance et lumière'
---

import DocCardList from '@theme/DocCardList';

# Exemples STEAMI_BOARD : distance et lumière

Les exemples de ce groupe montrent la distance, la proximité, la lumière, la couleur et les gestes, avec les classes `SteamiDistance`, `SteamiProximity`, `SteamiLight`, `SteamiColor`, `SteamiGesture`. Chaque exemple tourne sur toutes les cartes : la classe choisit le composant de la carte, et sur une V1c, qui n'a pas de capteur de lumière, de couleur ni de gestes, elle le signale par le message `E20` (voir [Un programme, toutes les cartes, tous les langages](../../../../../un-programme/index.md)). Les mêmes exemples [en MicroPython](../../../../../micropython/reference/exemples/steami-board/distance-lumiere/index.md).

![Face avant de la V1c. Le capteur VL53L1X, à droite en haut de l'écran, mesure la distance et la proximité. La lumière, la couleur et les gestes viennent du capteur APDS-9960, présent sur les V1a et V1b et absent de la V1c.](/img/diagrams/accueil-distance-lumiere.svg)

<DocCardList />
