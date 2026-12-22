---
title: Avec le pilote APDS-9960
sidebar_position: 5
description: 'Tout ce que le composant sait faire, sans passer par la classe.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Avec le pilote APDS-9960

Le programme de cette page vient des exemples de la bibliothèque (voir [Aller plus loin : les pilotes](/docs/software/micropython/reference/capteurs#aller-plus-loin--les-pilotes)).

<ReleaseTabs>
<Release releases="v1a v1b">

Ce pilote donne la proximité infrarouge de l'APDS-9960, un nombre brut du capteur. La classe `Proximity`, elle, mesure la proximité avec le capteur de distance, sur les trois releases (voir [Détecter un objet proche](/docs/software/micropython/explorer/distance/proximite)). Ce programme ne s'adresse qu'à une V1a ou une V1b : une V1c n'a pas d'APDS-9960, et le programme s'y arrête sur une erreur.

```python file=.external/micropython-steami-lib/lib/apds9960/examples/proximity.py

```

`proximity()` donne un nombre brut, de 0 à 255, qui augmente quand un objet s'approche du capteur. Les autres exemples lisent la lumière ([`ambient_light.py`](/docs/software/micropython/reference/exemples/apds9960#ambient_light)) et les gestes ([`gesture.py`](/docs/software/micropython/reference/exemples/apds9960#gesture)).

Exemples à essayer sur la carte : [Exemples APDS9960](/docs/software/micropython/reference/exemples/apds9960).

</Release>
<Release releases="v1c">

La V1c n'a pas de capteur de lumière, de couleur ni de gestes : l'APDS-9960 a été retiré. La proximité s'y mesure avec la classe `Proximity` et le capteur de distance (voir [Détecter un objet proche](/docs/software/micropython/explorer/distance/proximite)).

</Release>
</ReleaseTabs>
