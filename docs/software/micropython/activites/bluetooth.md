---
title: Bluetooth
sidebar_position: 5
---

import TOCInline from '@theme/TOCInline';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore aioble pvvx rssi thermo xiaomi activites activite -->

# Bluetooth

Ces activités utilisent le Bluetooth Low Energy avec le module `aioble`, inclus dans le firmware (voir [Radio et Bluetooth](../communication/radio-bluetooth/index.md)). Le Bluetooth demande une pile radio, installée à part sur le second cœur du STM32WB55 : sans elle, l'activation du Bluetooth échoue (voir [La pile radio](../communication/radio-bluetooth/index.md#la-pile-radio) et [Pile radio Bluetooth](../../preparer/pile-radio.md)). Les exemples Bluetooth de la bibliothèque sont présentés sur la page [Exemples BLE](../exemples/ble.md), avec la façon de vérifier la pile radio.

Les croquis Arduino construisent leurs annonces octet par octet, comme `aioble` : une carte MicroPython et une carte Arduino se comprennent dans une même activité. Plusieurs activités se jouent avec la balise `Beacon_M1` : une seule carte balise, lancée par n'importe laquelle de ces activités, sert à toutes. Les activités qui choisissent un mode au D-PAD lisent ses boutons avec le pilote `mcp23009e`. Les textes à l'écran et les messages de la console sont en français.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Balise BLE {#ble-beacon}

La carte annonce son nom, `STeaMi-` suivi des deux derniers octets de son adresse, et sa température dans les données fabricant : l'identifiant 0xFFFF, réservé aux essais, puis la température en centièmes de degré (entier signé de 16 bits, petit-boutiste). L'annonce, non connectable, est mise à jour chaque seconde.

**Matériel** : une carte, V1a, V1b ou V1c, et un téléphone avec une application comme nRF Connect pour lire la trame.

**Ce qu'on observe** : l'écran montre « BALISE BLE », la température et le nom annoncé. Dans l'application, la carte apparaît sous ce nom, avec ses données fabricant.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : BALISE BLE en haut, la température 25.1 en grands chiffres avec C en dessous, puis le nom STeaMi-2C72 de la carte et En annonce en gris](/img/software/micropython/activites/ble-beacon-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : BALISE BLE en haut, la température 21.2 en grands chiffres avec C en dessous, puis le nom STeaMi-37DE de la carte et Annonce en cours en gris](/img/software/micropython/activites/ble-beacon-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/ble-beacon/main.py

```

**Dossier** : <LienSample id="activites/ble-beacon" />.

**En Arduino** : [Balise BLE](../../arduino/activites/bluetooth.md#ble-beacon).

## Détecteur de proximité {#ble-rssi-proximity}

Deux cartes avec le même programme. Au démarrage, un compte à rebours de 10 s laisse choisir le rôle : bouton UP tenu, la carte devient la balise `Beacon_M1` ; sinon, elle devient le scanner, qui moyenne la puissance reçue de la balise (RSSI, 2 mesures) et l'affiche en jauge de proximité de 0 à 100 %.

**Matériel** : deux cartes, V1a, V1b ou V1c. La balise peut aussi venir d'une autre activité de cette section, ou d'une carte en Arduino.

**Ce qu'on observe** : l'écran affiche « CHOIX MODE » pendant le compte à rebours. Le programme ne lit le bouton qu'une fois par seconde, à la fin de chaque pas du compte : le tenir au moins une seconde. La balise affiche « BALISE » ; le scanner affiche « PROXIMITÉ » et une jauge qui monte quand les deux cartes se rapprochent.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : CHOIX MODE en haut, puis HAUT : BALISE, sinon : SCANNER et le compte à rebours 1s... en gris](/img/software/micropython/activites/ble-rssi-proximity-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : CHOIX MODE en haut, puis HAUT : BALISE, sinon : SCANNER et le compte à rebours 4s... en gris](/img/software/micropython/activites/ble-rssi-proximity-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/ble-rssi-proximity/main.py

```

**Dossier** : <LienSample id="activites/ble-rssi-proximity" />.

**En Arduino** : [Détecteur de proximité](../../arduino/activites/bluetooth.md#ble-rssi-proximity).

## Chasse au trésor chaud-froid {#ble-hot-cold}

Deux cartes avec le même programme. UP et DOWN choisissent TRÉSOR ou CHERCHEUR, RIGHT valide ; sans appui sur RIGHT, le choix affiché est validé au bout de 10 s (CHERCHEUR par défaut). LEFT revient au choix. Le trésor s'annonce comme la balise `Beacon_M1`. Le chercheur traduit son RSSI en zone de proximité, l'affiche et bipe de plus en plus vite :

- FROID (0 à 25) : visage triste, un bip lent toutes les 3 s (440 Hz) ;
- TIÈDE (25 à 50) : visage endormi, un bip toutes les 1,2 s (660 Hz) ;
- CHAUD (50 à 75) : visage content, deux bips toutes les 500 ms (880 Hz) ;
- BRÛLANT (75 à 100) : visage amoureux, trois bips rapides toutes les 150 ms (1200 Hz).

Le RSSI est lissé par une moyenne exponentielle, et une hystérésis évite de changer de zone sans cesse près d'un seuil. Le buzzer est piloté par `steami.tone()`, qui utilise un timer matériel : les bips ne bloquent ni le scan ni l'écran.

**Matériel** : deux cartes, V1a, V1b ou V1c, ou une carte et la balise `Beacon_M1` d'une autre activité.

**Ce qu'on observe** : le trésor affiche « TRÉSOR » et « À trouver ! ». Le chercheur affiche « CHERCHEUR », une jauge et un visage, et bipe ; tant qu'il n'entend pas le trésor, il affiche « RECHERCHE... » avec un visage surpris et bipe brièvement chaque seconde.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : CHOIX MODE en haut, TRÉSOR et CHERCHEUR, sélectionné avec une flèche sur une barre grise, puis H/B:choix, D:OK et le compte à rebours 4s en gris](/img/software/micropython/activites/ble-hot-cold-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : CHOIX MODE en haut, TRÉSOR et CHERCHEUR, sélectionné avec une flèche sur une barre grise, puis H/B:choix, D:OK et le compte à rebours 5s en gris](/img/software/micropython/activites/ble-hot-cold-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/ble-hot-cold/main.py

```

**Dossier** : <LienSample id="activites/ble-hot-cold" />.

**En Arduino** : [Chasse au trésor chaud-froid](../../arduino/activites/bluetooth.md#ble-hot-cold).

## Relevé du RSSI dans une salle {#ble-room-mapper}

Une carte scanner et deux ou trois cartes balises, toutes avec le même programme. UP et DOWN parcourent le menu, RIGHT valide :

- BALISE : choisir `Beacon_M1`, `Beacon_M2` ou `Beacon_M3`, puis la carte s'annonce sous ce nom ;
- SCANNER : la carte affiche le RSSI de chaque balise. En se déplaçant dans la salle, RIGHT enregistre un point, LEFT arrête.

Les mesures vont dans le fichier `RSSI_MAP.CSV` du disque USB **STeaMi** de la carte, au format `point_id,beacon_name,rssi`, une ligne par balise entendue (voir [Le fichier du disque USB](../stockage/disque-usb.md)). Une balise muette depuis 3 s s'affiche « --- » et n'est pas enregistrée. Chaque entrée dans le mode SCANNER renomme le fichier, efface son contenu et écrit la ligne d'en-tête : le relevé précédent est perdu. Quand la flash contient déjà un fichier, le programme demande d'abord de le garder (CONSERVER, retour au menu) ou de l'effacer (EFFACER) : copier `RSSI_MAP.CSV` sur l'ordinateur avant de commencer un nouveau relevé.

**Matériel** : trois ou quatre cartes, V1a, V1b ou V1c. Les balises peuvent aussi venir d'autres activités ou de cartes en Arduino.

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

**En Arduino** : [Relevé du RSSI dans une salle](../../arduino/activites/bluetooth.md#ble-room-mapper).

## Positionnement par trilatération {#ble-trilateration}

Trois cartes balises fixes et une carte mobile, toutes avec le même programme. UP et DOWN parcourent le menu, RIGHT valide :

- BALISE : choisir `Beacon_M1`, `Beacon_M2` ou `Beacon_M3`, puis la carte s'annonce sous ce nom ;
- MOBILE : la carte écoute les trois balises, moyenne leur RSSI, le convertit en distance, calcule sa position et la dessine sur un plan.

La distance vient d'un modèle de propagation, d = 10 ^ ((RSSI_ref − RSSI) / (10 × n)), où RSSI_ref est le RSSI mesuré à 1 m et n un exposant de propagation. Les valeurs du programme et les positions des balises viennent de la salle où l'exemple a été écrit : les mesurer de nouveau avec la carte mobile elle-même. Un autre récepteur, comme un téléphone, ne donne pas le même RSSI.

**Matériel** : quatre cartes, V1a, V1b ou V1c, et un mètre pour placer les balises. Les balises peuvent aussi venir d'autres activités ou de cartes en Arduino.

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

**En Arduino** : [Positionnement par trilatération](../../arduino/activites/bluetooth.md#ble-trilateration).

## Réseau de cartes qui partagent leur distance {#ble-steami-adv}

Chaque carte mesure une distance avec son capteur VL53L1X, l'annonce sous le nom `STeaMi-` suivi des deux derniers octets de son adresse, écoute les autres cartes STeaMi et affiche sa distance et celles des cartes entendues. Elle alterne écoute et annonce non connectable. La distance part en mm, dans des données fabricant de 2 octets (entier signé de 16 bits, petit-boutiste).

**Matériel** : deux cartes ou plus, V1a, V1b ou V1c. Le mode ÉMETTRE de la [Démo à menus](./jeux-et-demo.md#demo) parle le même format.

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

**En Arduino** : [Réseau de cartes qui partagent leur distance](../../arduino/activites/bluetooth.md#ble-steami-adv).

## Dialogue BLE, côté périphérique {#ble-steami-talk-peripheral}

La carte, serveur GATT, s'annonce sous le nom `STeaMi-` suivi des deux derniers octets de son adresse et met à disposition la distance mesurée par son capteur, en mm : lecture et notification chaque seconde. Le central qui se connecte écrit son nom (`Client-XXXX`) dans une seconde caractéristique. Identifiants : service 0x181A (Environmental Sensing), caractéristique 0x2A6E pour la distance (l'identifiant de la température) et `12345678-1234-5678-1234-56789abcdef0` pour le nom du client.

**Matériel** : deux cartes, V1a, V1b ou V1c. L'autre carte fait tourner [Dialogue BLE, côté central](#ble-steami-talk-central), ou le croquis Arduino central.

**Ce qu'on observe** : l'écran montre le nom de la carte, la distance et la liste des clients connectés (« Aucun appareil » sans client) ; A et B parcourent cette liste.

Un seul central se connecte à la fois : la liste des clients compte au plus un nom, et A et B ne font que changer de ligne dans cette liste ; MENU ne fait rien.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : STeaMi-2C72 en haut, Aucun appareil au centre et 123mm en bas](/img/software/micropython/activites/ble-steami-talk-peripheral-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-37DE en haut, Aucun appareil au centre et 113mm en bas](/img/software/micropython/activites/ble-steami-talk-peripheral-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/ble-steami-talk-peripheral/main.py

```

**Dossier** : <LienSample id="activites/ble-steami-talk-peripheral" />.

**En Arduino** : [Dialogue BLE, côté périphérique](../../arduino/activites/bluetooth.md#ble-steami-talk-peripheral).

## Dialogue BLE, côté central {#ble-steami-talk-central}

La carte, client GATT, cherche les cartes dont le nom commence par `STeaMi` et les liste à l'écran. Connectée, elle écrit son nom `Client-XXXX` chez le périphérique, puis lit chaque seconde la distance qu'il mesure.

**Matériel** : deux cartes, V1a, V1b ou V1c. L'autre carte fait tourner [Dialogue BLE, côté périphérique](#ble-steami-talk-peripheral), ou le croquis Arduino périphérique.

**Ce qu'on observe** : A (vers le bas) et B (vers le haut) choisissent une carte de la liste, MENU s'y connecte ; l'écran affiche alors la distance lue, et MENU se déconnecte et relance la recherche.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : Client-2C72 en haut et Aucun appareil au centre](/img/software/micropython/activites/ble-steami-talk-central-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Client-37DE en haut et Aucun appareil au centre](/img/software/micropython/activites/ble-steami-talk-central-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/ble-steami-talk-central/main.py

```

**Dossier** : <LienSample id="activites/ble-steami-talk-central" />.

**En Arduino** : [Dialogue BLE, côté central](../../arduino/activites/bluetooth.md#ble-steami-talk-central).

## Relevé de thermomètres Xiaomi {#ble-thermometer-scanner}

La carte écoute les thermo-hygromètres Xiaomi LYWSD03MMC à portée. Pour le capteur choisi, l'écran montre la courbe d'une grandeur, son minimum et son maximum et la dernière valeur. Le décodage des trames est dans le module `xiaomi_ble.py` du dossier du programme.

**Matériel** : une carte, V1a, V1b ou V1c, et un ou plusieurs thermomètres Xiaomi LYWSD03MMC avec le micrologiciel [pvvx](https://github.com/pvvx/ATC_MiThermometer), dans l'un de ses formats : « custom » (pvvx), « atc1441 » ou BTHome v2 non chiffré. Le micrologiciel Xiaomi d'origine chiffre ses données : il est ignoré.

**Ce qu'on observe** : « Recherche... » tant qu'aucun thermomètre n'est entendu, puis la courbe. A change de capteur, B change de grandeur : température, humidité, tension de la pile, pile en %. Un appui fait un seul pas, même tenu.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : 1/1 et le nom ATC_19B774 en haut, une courbe plate entre deux lignes, puis 19.50 < et > 19.50 pour les températures minimale et maximale, T: 19.50C et 11s en bas](/img/software/micropython/activites/ble-thermometer-scanner-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : 1/1 et le nom ATC_19B774 en haut, une courbe plate entre deux lignes, puis 15.22 < et > 15.22 pour les températures minimale et maximale, T: 15.22C et 6s en bas](/img/software/micropython/activites/ble-thermometer-scanner-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/ble-thermometer-scanner/main.py

```

**Dossier** : <LienSample id="activites/ble-thermometer-scanner" />.

**En Arduino** : [Relevé de thermomètres Xiaomi](../../arduino/activites/bluetooth.md#ble-thermometer-scanner).
