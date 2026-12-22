---
title: Relevé du RSSI dans une salle
sidebar_position: 7
description: 'Dresser la carte du signal radio, point par point.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Relevé du RSSI dans une salle

Mesurer la force du signal radio (RSSI) en plusieurs points d'une salle, pour en dresser la carte. Il faut une carte scanner et deux ou trois cartes balises, toutes avec le même programme. UP et DOWN parcourent le menu, RIGHT valide :

- BALISE : choisir `Beacon_M1`, `Beacon_M2` ou `Beacon_M3`, puis la carte s'annonce sous ce nom ;
- SCANNER : la carte affiche le RSSI de chaque balise. En se déplaçant dans la salle, RIGHT enregistre un point, LEFT arrête.

Les mesures vont dans le fichier `RSSI_MAP.CSV` du disque USB **STeaMi** de la carte, au format `point_id,beacon_name,rssi`, une ligne par balise entendue (voir [Fichier du disque USB](/docs/software/micropython/explorer/fichiers/disque-usb)). Une balise muette depuis 3 s s'affiche « --- » et n'est pas enregistrée. Chaque entrée dans le mode SCANNER renomme le fichier, efface son contenu et écrit la ligne d'en-tête : le relevé précédent est perdu. Quand la flash contient déjà un fichier, le programme demande d'abord de le garder (CONSERVER, retour au menu) ou de l'effacer (EFFACER) : copier `RSSI_MAP.CSV` sur l'ordinateur avant de commencer un nouveau relevé.

**Matériel** : trois ou quatre cartes, V1a, V1b ou V1c, chacune avec la [pile radio](/docs/software/preparer/pile-radio). Les balises peuvent aussi venir d'autres activités ou de cartes en Arduino.

**Ce qu'on observe** : le scanner affiche une ligne par balise et le numéro du point ; chaque appui sur RIGHT confirme le point (« Point N OK »). Après LEFT, l'écran affiche « ENREGISTRÉ ! » et le nombre de points. Pour voir le fichier à jour sur l'ordinateur, débrancher puis rebrancher la carte.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : CHOIX MODE en haut, SCANNER sélectionné avec une flèche sur une barre grise et BALISE, puis H/B : choix et D : OK en gris](/img/software/micropython/activites/ble-room-mapper-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : CHOIX MODE en haut, SCANNER sélectionné avec une flèche sur une barre grise et BALISE, puis HAUT/BAS : choix et DROITE : OK en gris](/img/software/micropython/activites/ble-room-mapper-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/ble-room-mapper/main.py confirm="Efface le fichier du disque USB STeaMi (flash externe du DAPLink) et y écrit le relevé RSSI_MAP.CSV."

```

**Dossier** : <LienSample id="activites/ble-room-mapper" />.

**En Arduino** : [Relevé du RSSI dans une salle](/docs/software/arduino/projets/plusieurs/ble-room-mapper).

**Pour comprendre** : [Détecteur de proximité](/docs/software/micropython/explorer/radio/programmes/proximite).
