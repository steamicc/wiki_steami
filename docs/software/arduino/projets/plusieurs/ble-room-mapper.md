---
title: Relevé du RSSI dans une salle
sidebar_position: 7
description: 'Dresser la carte du signal radio, point par point.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Relevé du RSSI dans une salle

Mesurer la force du signal radio (RSSI) en plusieurs points d'une salle, pour en dresser la carte. Il faut une carte scanner et deux ou trois cartes balises, toutes avec le même croquis. UP et DOWN parcourent le menu, RIGHT valide :

- BALISE : choisir `Beacon_M1`, `Beacon_M2` ou `Beacon_M3`, puis la carte s'annonce sous ce nom ; LEFT revient au menu ;
- SCANNER : la carte affiche le RSSI de chaque balise (`---` si elle n'est plus entendue depuis 3 s). En se déplaçant dans la salle, RIGHT enregistre un point, LEFT arrête.

Les mesures vont dans le fichier `RSSI_MAP.CSV` du disque USB **STeaMi** de la carte, au format `point_id,beacon_name,rssi`, une ligne par balise entendue (voir [Fichier du disque USB](/docs/software/arduino/explorer/fichiers/disque-usb)). Chaque entrée dans le mode SCANNER efface le relevé précédent. Quand la flash contient déjà un fichier, le croquis demande d'abord de le garder (CONSERVER, retour au menu) ou de l'effacer (EFFACER) : copier `RSSI_MAP.CSV` sur l'ordinateur avant de commencer un nouveau relevé.

**Matériel** : trois ou quatre cartes, V1a, V1b ou V1c, chacune avec la [pile radio](/docs/software/preparer/pile-radio). Les balises peuvent aussi venir d'autres activités ou de cartes en MicroPython.

**Ce qu'on observe** : le scanner affiche « RELEVÉ RSSI », une ligne par balise (`M1: -67 dBm`) et le numéro du point ; chaque point enregistré affiche « Point 3 OK » et le nombre de balises. Après LEFT, l'écran affiche « ENREGISTRÉ ! », le nombre de points et `RSSI_MAP.CSV`. Pour voir le fichier à jour sur l'ordinateur, débrancher puis rebrancher la carte (voir [Fichier du disque USB](/docs/software/arduino/explorer/fichiers/disque-usb)).

**En MicroPython** : [Relevé du RSSI dans une salle](/docs/software/micropython/projets/plusieurs/ble-room-mapper).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : CHOIX MODE en haut, SCANNER sélectionné avec une flèche sur une barre claire et BALISE, puis HAUT/BAS : choix et DROITE : OK](/img/software/arduino/activites/ble-room-mapper-v1c.webp)

</Release>
</ReleaseTabs>

```cpp file=.external/arduino-steami-sample/examples/activites/ble-room-mapper/ble-room-mapper.ino

```

<EssayerExemple
  id="activites/ble-room-mapper"
  source="sample"
  confirmation="En mode SCANNER, renomme le fichier du disque USB de la carte en RSSI_MAP.CSV, efface son contenu dans la mémoire flash externe (après confirmation quand elle contient déjà un fichier) et y écrit une ligne d'en-tête, puis y ajoute une ligne par balise à chaque point enregistré. Le mode BALISE n'écrit rien."
/>

**Pour comprendre** : [Détecteur de proximité](/docs/software/arduino/explorer/radio/programmes/proximite).
