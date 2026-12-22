---
title: Positionnement par trilatération
sidebar_position: 8
description: 'Trouver sa position à partir de trois balises.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets activite -->

# Positionnement par trilatération

Une carte trouve sa position dans la salle, d'après la force du signal de trois balises. Il faut trois cartes balises fixes et une carte mobile, toutes avec le même programme. UP et DOWN parcourent le menu, RIGHT valide :

- BALISE : choisir `Beacon_M1`, `Beacon_M2` ou `Beacon_M3`, puis la carte s'annonce sous ce nom ;
- MOBILE : la carte écoute les trois balises, moyenne leur RSSI, le convertit en distance, calcule sa position et la dessine sur un plan.

La distance vient d'un modèle de propagation, d = 10 ^ ((RSSI_ref − RSSI) / (10 × n)), où RSSI_ref est le RSSI mesuré à 1 m et n un exposant de propagation. Les valeurs du programme et les positions des balises viennent de la salle où l'exemple a été écrit : les mesurer de nouveau avec la carte mobile elle-même. Un autre récepteur, comme un téléphone, ne donne pas le même RSSI.

**Matériel** : quatre cartes, V1a, V1b ou V1c, chacune avec la [pile radio](/docs/software/preparer/pile-radio), et un mètre pour placer les balises. Les balises peuvent aussi venir d'autres activités ou de cartes en Arduino.

**Ce qu'on observe** : la carte mobile affiche les balises, sa position et les distances.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : CHOIX MODE en haut, MOBILE sélectionné avec une flèche sur une barre grise et BALISE, puis H/B : choix et D : OK en gris](/img/software/micropython/activites/ble-trilateration-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : CHOIX MODE en haut, MOBILE sélectionné avec une flèche sur une barre grise et BALISE, puis HAUT/BAS : choix et DROITE : OK en gris](/img/software/micropython/activites/ble-trilateration-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/ble-trilateration/main.py

```

**Dossier** : <LienSample id="activites/ble-trilateration" />.

**Fiche d'activité** : la fiche pour la classe (objectifs, mise en place de la salle, étalonnage, déroulé de 2 h, notions mathématiques) est le fichier `fiche-activite.md` du <LienSample id="activites/ble-trilateration">dossier du programme</LienSample>.

**En Arduino** : [Positionnement par trilatération](/docs/software/arduino/projets/plusieurs/ble-trilateration).

**Pour comprendre** : [Détecteur de proximité](/docs/software/micropython/explorer/radio/programmes/proximite).
