---
title: À plusieurs cartes
sidebar_position: 6
description: 'Des projets en Arduino où plusieurs cartes STeaMi se parlent par Bluetooth.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import TOCInline from '@theme/TOCInline';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activite activites projets rssi aioble thermo -->

# À plusieurs cartes

Des programmes où plusieurs cartes se parlent par Bluetooth : une chasse au trésor, un réseau de cartes, le relevé d'une salle et une position calculée. Les mêmes programmes existent en MicroPython, avec les mêmes trames : une classe peut mêler les deux langages. Chaque carte a besoin de sa pile radio (voir [La pile radio](../explorer/radio/index.md#la-pile-radio)). Le bouton **Essayer sur la carte** envoie le croquis déjà compilé depuis le navigateur ; il reste sur la carte et repart à chaque démarrage, sur batterie aussi.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Chasse au trésor chaud-froid {#ble-hot-cold}

Deux cartes avec le même croquis. UP et DOWN choisissent TRÉSOR ou CHERCHEUR, RIGHT valide ; sans appui sur RIGHT, le choix affiché est validé au bout de 10 s (CHERCHEUR par défaut). LEFT revient au choix à tout moment. Le trésor s'annonce comme la balise `Beacon_M1`. Le chercheur traduit son RSSI en zone de proximité, l'affiche et bipe de plus en plus vite :

- FROID (0 à 25) : visage triste, un bip lent toutes les 3 s (440 Hz) ;
- TIÈDE (25 à 50) : visage endormi, un bip toutes les 1,2 s (660 Hz) ;
- CHAUD (50 à 75) : visage content, deux bips toutes les 500 ms (880 Hz) ;
- BRÛLANT (75 à 100) : visage amoureux, trois bips rapides toutes les 150 ms (1200 Hz).

Le RSSI est lissé par une moyenne exponentielle, et une hystérésis de 8 % évite de changer de zone sans cesse près d'un seuil.

**Matériel** : deux cartes, V1a, V1b ou V1c, ou une carte et la balise `Beacon_M1` d'une autre activité.

**Ce qu'on observe** : le trésor affiche « TRÉSOR » et « À trouver ! ». Le chercheur affiche « CHERCHEUR », une jauge et un visage, et bipe ; il affiche « RECHERCHE... » tant qu'il n'entend pas le trésor, et le moniteur série écrit `Signal perdu` après 3 s sans annonce.

**En MicroPython** : <LienSample id="activites/ble-hot-cold" />.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : CHOIX MODE en haut, TRÉSOR et CHERCHEUR, sélectionné avec une flèche sur une barre claire, puis H/B:choix, D:OK et le compte à rebours 6s](/img/software/arduino/activites/ble-hot-cold-v1c.webp)

</Release>
</ReleaseTabs>

```cpp file=.external/arduino-steami-sample/examples/activites/ble-hot-cold/ble-hot-cold.ino

```

<EssayerExemple id="activites/ble-hot-cold" source="sample" />

## Réseau de cartes qui partagent leur distance {#ble-steami-adv}

Ce projet existe en deux versions, à lire dans cet ordre. La **version simplifiée** utilise la classe `SteamiRadio`, qui écrit les trames elle-même (voir [Annonces et proximité](../explorer/radio/annonces-radio.md#bluetooth-entre-cartes)). La **version complète** écrit tout avec STM32duinoBLE.

Chaque carte mesure une distance avec son capteur VL53L1X, l'annonce sous le nom `STeaMi-` suivi des deux derniers octets de son adresse, écoute les autres cartes STeaMi et affiche sa distance et celles des 4 cartes entendues le plus récemment. Elle alterne une écoute de 200 à 711 ms, 250 ms de pause, 200 ms d'annonce non connectable et 200 ms de pause. La durée de chaque écoute est tirée au hasard : sans cela, deux cartes démarrées ensemble annonceraient en même temps et pourraient ne jamais s'entendre. La distance part en mm, dans des données fabricant de 2 octets (entier signé de 16 bits, petit-boutiste), et vaut −1 quand le capteur ne voit rien.

**Matériel** : deux cartes ou plus, V1a, V1b ou V1c. Le mode ÉMETTRE de la [Démo à menus](../apprendre/premiers-programmes.md#demo) parle le même format.

**Ce qu'on observe** : chaque carte affiche sa distance et celles des autres. Le moniteur série suit les phases (`Tâche BLE : scan en cours...`, `Tâche BLE : annonce en cours...`) et les distances reçues (`Reçu de STeaMi-… : … mm`).

**En MicroPython** : <LienSample id="activites/ble-steami-adv" />.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-D767 en haut et, en dessous, Moi : 106](/img/software/arduino/activites/ble-steami-adv-v1c.webp)

</Release>
</ReleaseTabs>

**Version simplifiée**, avec `SteamiRadio` : même trame, donc les cartes des deux versions se voient. La radio alterne d'elle-même annonce et écoute, environ 0,6 s par cycle, et le moniteur série n'écrit plus les phases. L'écran a la même forme que sur la photo ; il montre les 4 cartes au signal le plus fort, et le nom `STeaMi-XXXX` vient de l'identifiant de la puce, qui ne change pas d'un démarrage à l'autre.

```cpp file=.external/arduino-steami-sample/examples/activites/ble-steami-adv-radio/ble-steami-adv-radio.ino

```

<EssayerExemple id="activites/ble-steami-adv-radio" source="sample" />

**Version complète**, avec STM32duinoBLE :

```cpp file=.external/arduino-steami-sample/examples/activites/ble-steami-adv/ble-steami-adv.ino

```

<EssayerExemple id="activites/ble-steami-adv" source="sample" />

## Relevé du RSSI dans une salle {#ble-room-mapper}

Une carte scanner et deux ou trois cartes balises, toutes avec le même croquis. UP et DOWN parcourent le menu, RIGHT valide :

- BALISE : choisir `Beacon_M1`, `Beacon_M2` ou `Beacon_M3`, puis la carte s'annonce sous ce nom ; LEFT revient au menu ;
- SCANNER : la carte affiche le RSSI de chaque balise (`---` si elle n'est plus entendue depuis 3 s). En se déplaçant dans la salle, RIGHT enregistre un point, LEFT arrête.

Les mesures vont dans le fichier `RSSI_MAP.CSV` du disque USB **STeaMi** de la carte, au format `point_id,beacon_name,rssi`, une ligne par balise entendue (voir [Fichier sur le disque USB](../explorer/fichiers/disque-usb.md)). Chaque entrée dans le mode SCANNER efface le relevé précédent. Quand la flash contient déjà un fichier, le croquis demande d'abord de le garder (CONSERVER, retour au menu) ou de l'effacer (EFFACER) : copier `RSSI_MAP.CSV` sur l'ordinateur avant de commencer un nouveau relevé.

**Matériel** : trois ou quatre cartes, V1a, V1b ou V1c. Les balises peuvent aussi venir d'autres activités ou de cartes en MicroPython.

**Ce qu'on observe** : le scanner affiche « RELEVÉ RSSI », une ligne par balise (`M1: -67 dBm`) et le numéro du point ; chaque point enregistré affiche « Point 3 OK » et le nombre de balises. Après LEFT, l'écran affiche « ENREGISTRÉ ! », le nombre de points et `RSSI_MAP.CSV`. Pour voir le fichier à jour sur l'ordinateur, débrancher puis rebrancher la carte (voir [Fichier sur le disque USB](../explorer/fichiers/disque-usb.md)).

**En MicroPython** : <LienSample id="activites/ble-room-mapper" />.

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

## Positionnement par trilatération {#ble-trilateration}

Trois cartes balises fixes et une carte mobile, toutes avec le même croquis. UP et DOWN parcourent le menu, RIGHT valide :

- BALISE : choisir `Beacon_M1`, `Beacon_M2` ou `Beacon_M3`, puis la carte s'annonce sous ce nom ; LEFT revient au menu ;
- MOBILE : la carte écoute les trois balises, moyenne leur RSSI (8 mesures), le convertit en distance, calcule sa position et la dessine sur un plan ; LEFT revient au menu.

La distance vient d'un modèle de propagation, d = 10 ^ ((RSSI_ref − RSSI) / (10 × n)), où RSSI_ref est le RSSI mesuré à 1 m et n un exposant tiré des RSSI à 1 m et à 2 m. Les valeurs de l'en-tête du croquis, et les positions des balises (M1 en (0, 0), M2 en (420, 0) et M3 en (330, 278), en cm), viennent de la salle où l'exemple a été écrit : les mesurer de nouveau avec la carte mobile elle-même, qui écrit chaque seconde le RSSI moyen de chaque balise sur le moniteur série. Un autre récepteur, comme un téléphone, ne donne pas le même RSSI.

**Matériel** : quatre cartes, V1a, V1b ou V1c, et un mètre pour placer les balises. Les balises peuvent aussi venir d'autres activités ou de cartes en MicroPython.

**Ce qu'on observe** : la carte mobile affiche les balises en carrés, sa position en point et les distances en bas de l'écran.

**Fiche d'activité** : la fiche pour la classe (objectifs, mise en place de la salle, étalonnage, déroulé de 2 h, notions mathématiques) est le fichier `fiche-activite.md` du [dossier du croquis](https://github.com/steamicc/arduino-steami-sample/tree/main/examples/activites/ble-trilateration).

**En MicroPython** : <LienSample id="activites/ble-trilateration" />.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : CHOIX MODE en haut, MOBILE sélectionné avec une flèche sur une barre claire et BALISE, puis HAUT/BAS : choix et DROITE : OK](/img/software/arduino/activites/ble-trilateration-v1c.webp)

</Release>
</ReleaseTabs>

```cpp file=.external/arduino-steami-sample/examples/activites/ble-trilateration/ble-trilateration.ino

```

<EssayerExemple id="activites/ble-trilateration" source="sample" />

## Voir aussi

- La même page [en MicroPython](../../micropython/projets/plusieurs.md) et [en blocs](../../blocs/projets/plusieurs.md).
