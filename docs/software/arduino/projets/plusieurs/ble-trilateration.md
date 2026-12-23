---
title: Positionnement par trilatération
sidebar_position: 8
description: 'Trouver sa position à partir de trois balises.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Positionnement par trilatération

Une carte trouve sa position dans la salle, d'après la force du signal de trois balises. Il faut trois cartes balises fixes et une carte mobile, toutes avec le même croquis. UP et DOWN parcourent le menu, RIGHT valide :

- BALISE : choisir `Beacon_M1`, `Beacon_M2` ou `Beacon_M3`, puis la carte s'annonce sous ce nom ; LEFT revient au menu ;
- MOBILE : la carte écoute les trois balises, moyenne leur RSSI (8 mesures), le convertit en distance, calcule sa position et la dessine sur un plan ; LEFT revient au menu.

La distance vient d'un modèle de propagation, d = 10 ^ ((RSSI_ref − RSSI) / (10 × n)), où RSSI_ref est le RSSI mesuré à 1 m et n un exposant tiré des RSSI à 1 m et à 2 m. Les valeurs de l'en-tête du croquis, et les positions des balises (M1 en (0, 0), M2 en (420, 0) et M3 en (330, 278), en cm), viennent de la salle où l'exemple a été écrit : les mesurer de nouveau avec la carte mobile elle-même, qui écrit chaque seconde le RSSI moyen de chaque balise sur le moniteur série. Un autre récepteur, comme un téléphone, ne donne pas le même RSSI.

**Matériel** : quatre cartes, V1a, V1b ou V1c, chacune avec la [pile radio](/docs/software/preparer/pile-radio), et un mètre pour placer les balises. Les balises peuvent aussi venir d'autres activités ou de cartes en MicroPython.

**Ce qu'on observe** : la carte mobile affiche les balises en carrés, sa position en point et les distances en bas de l'écran.

**Fiche d'activité** : la fiche pour la classe (objectifs, mise en place de la salle, étalonnage, déroulé de 2 h, notions mathématiques) est le fichier `fiche-activite.md` du [dossier du croquis](https://github.com/steamicc/arduino-steami-sample/tree/main/examples/activites/ble-trilateration).

**En MicroPython** : [Positionnement par trilatération](/docs/software/micropython/projets/plusieurs/ble-trilateration).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : CHOIX MODE en haut, MOBILE sélectionné avec une flèche sur une barre claire et BALISE, puis HAUT/BAS : choix et DROITE : OK](/img/software/arduino/activites/ble-trilateration-v1c.webp)

</Release>
</ReleaseTabs>

```cpp file=.external/arduino-steami-sample/examples/activites/ble-trilateration/ble-trilateration.ino

```

<EssayerExemple id="activites/ble-trilateration" source="sample" />

**Pour comprendre** : [Détecteur de proximité](/docs/software/arduino/explorer/radio/programmes/proximite).
