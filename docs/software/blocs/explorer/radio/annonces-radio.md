---
title: Annonces et proximité
sidebar_position: 3
description: 'Diffuser un état en continu, écouter plusieurs cartes STeaMi, mesurer la force du signal (RSSI), chercher les voisins et essayer sans deuxième carte, en blocs.'
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore multicarte rssi -->

# Annonces et proximité

![Un crieur sur une caisse parle dans un porte-voix ; trois personnages l'écoutent, de près et de loin](/img/software/explorer/radio-annonces-banniere.webp)

Contrairement aux [messages radio](./messages-radio.md) qui envoient un message ponctuel dans une file, les **annonces radio** fonctionnent comme une balise :

- une carte **annonce** : elle diffuse en continu son nom et une petite valeur (un nombre entier ou un court texte), sans bloquer le programme ;
- les autres cartes **écoutent** : chacune retient la dernière annonce reçue de chaque appareil entendu, ainsi que la **force du signal (RSSI, en dBm)**, qui diminue avec la distance.

Il n'y a pas de connexion : une carte qui annonce est entendue par toutes celles qui écoutent autour d'elle.

[![Une carte balise annonce son nom et la valeur 42 : une carte tout près et une carte plus loin lisent la même valeur, avec un signal d'environ −40 dBm puis −90 dBm](/img/diagrams/radio-annonces.svg)](pathname:///img/diagrams/radio-annonces.svg)

<TOCInline toc={toc} />

## 1. Diffuser une mesure en continu (balise) {#bluetooth-entre-cartes}

Une balise mesure régulièrement sa température et la diffuse en continu dans son annonce, en centièmes de degré, tout en l'affichant à l'écran :

<Blocs sample="activites/ble-beacon" alt="Programme en blocs de balise BLE : au démarrage, récupérer le nom de la carte et diffuser toutes les 200 ms ; répéter indéfiniment lire la température, diffuser le nom de la carte et la température en centièmes de degré, afficher BALISE BLE et la température à l'écran, attendre 1000 ms" />

### Essayer la balise

Une seule carte suffit, avec un téléphone et une application de scan Bluetooth comme nRF Connect.

1. Lancer le programme : l'écran affiche « BALISE BLE », la température et le nom de la carte.
2. Chercher ce nom dans l'application. Il n'y a pas besoin de se connecter.
3. Lire les données fabricant : la température × 100, sur deux octets, l'octet de poids faible en premier. Une carte à 21,37 °C donne `0x5908`.
4. Poser un doigt sur le capteur de température : la valeur affichée et les données fabricant changent.

## 2. Écouter une balise et mesurer la proximité

Deux cartes exécutent ce même programme. L'une, choisie avec le bouton HAUT au démarrage, devient la balise `Beacon_M1`, qui annonce son nom seul. L'autre écoute cette balise (<Selon vittascience="[Bluetooth] démarrer l'écoute des appareils" makecode="écouter la radio" />) et lit <Selon vittascience="[Bluetooth] puissance du signal de … (dBm)" makecode="signal de … (dBm)" /> pour estimer la proximité : autour de −30 à −40 dBm, la balise est tout près ; vers −90 dBm, elle est loin ou derrière un obstacle. Ce programme ne reconnaît pas la balise de la section précédente, qui annonce un autre nom.

<Blocs sample="activites/ble-rssi-proximity" alt="Programme en blocs de détecteur de proximité : au démarrage, démarrer l'écoute des appareils ; dans la boucle, lire la puissance du signal de la balise et afficher la proximité à l'écran" />

### Essayer la proximité

[![Tout près de la balise, −30 dBm et une jauge rouge à 100 % ; entre les deux, −60 dBm et 50 % ; loin, −90 dBm et une jauge vide](/img/diagrams/radio-proximite.svg)](pathname:///img/diagrams/radio-proximite.svg)

Il faut deux cartes. Avec une seule, le scanner reste sur « MODE SCANNER ».

1. Lancer le programme sur la première carte et tenir le bouton HAUT pendant le compte à rebours, au moins une seconde : l'écran affiche « MODE BALISE », puis « BALISE » et `Beacon_M1`.
2. Lancer le programme sur la deuxième carte sans toucher aux boutons : après 10 s, elle affiche « MODE SCANNER », puis « PROXIMITÉ » dès qu'elle entend la balise.
3. Rapprocher les deux cartes : la jauge monte, et devient rouge au-dessus de 70 %. Les éloigner : elle descend.
4. Passer une main entre les deux cartes sans les bouger : le signal peut baisser, alors que la distance n'a pas changé.

## 3. Annoncer et écouter en même temps

Une carte peut à la fois diffuser sa propre valeur et lire celles des autres cartes STeaMi présentes dans la salle :

<Blocs sample="activites/ble-steami-adv" alt="Programme en blocs qui annonce et écoute en même temps : la carte diffuse son nom et une valeur tout en affichant les valeurs reçues des autres cartes STeaMi" />

### Essayer l'échange

1. Lancer le programme sur une première carte : l'écran affiche son nom et « Moi : » suivi de la distance mesurée, en mm. Approcher une main du capteur de distance : le nombre diminue.
2. Lancer le même programme sur une deuxième carte : chaque écran ajoute une ligne, avec les 4 derniers caractères du nom de l'autre carte et sa distance. La console écrit aussi `Reçu de STeaMi-… : … mm`.
3. Approcher une main de la première carte : le nombre change aussi sur la deuxième.
4. Ajouter d'autres cartes : l'écran en montre 4 au plus, celles au signal le plus fort. Une carte éteinte ou hors de portée disparaît au bout de 3 s.

## 4. Chercher les appareils voisins {#chercher-les-appareils-voisins}

<MakeCode>

Ce programme n'existe pas dans MakeCode, dont les blocs n'entendent que les cartes : **cartes proches** donne la liste des noms des cartes STeaMi entendues, du signal le plus fort au plus faible. Les téléphones et les montres n'y sont pas.

</MakeCode>

Ce programme écoute pendant 5 secondes, puis écrit dans la console chaque appareil entendu, du signal le plus fort au plus faible, avec la force de son signal, et enfin le nombre d'appareils trouvés. Il entend les autres cartes STeaMi, mais aussi les téléphones, les montres et les autres appareils Bluetooth de la salle.

<Blocs sample="communication/ble-voisins" alt="Programme en blocs : au démarrage, chercher les appareils pendant 5000 ms ; appareils reçoit la liste des appareils dont le nom commence par un texte vide ; pour chaque élément nom de la liste appareils, écrire dans la console la puissance du signal de nom, dBm et nom ; enfin écrire dans la console la longueur de appareils suivie de appareils trouvés" />

Un signal proche de −40 dBm signale un appareil tout près ; vers −90 dBm, l'appareil est loin ou derrière un obstacle.

### Essayer la recherche

[![La carte écoute pendant 5 secondes, puis la console liste un téléphone à −40 dBm, une montre à −65 dBm et un casque à −90 dBm, du signal le plus fort au plus faible](/img/diagrams/radio-voisins.svg)](pathname:///img/diagrams/radio-voisins.svg)

Une seule carte suffit.

1. Lancer le programme et attendre 5 secondes : la console écrit une ligne par appareil, avec la force du signal et le nom, puis le nombre d'appareils trouvés.
2. Rapprocher de la carte un des appareils de la liste, par exemple une autre carte en balise, puis relancer le programme : il remonte dans la liste.
3. L'emporter plus loin et relancer : il redescend, ou disparaît s'il est hors de portée.

## Essayer sans deuxième carte : le mode multicarte {#essayer-sans-deuxieme-carte}

<Vittascience>

Dans le [simulateur](/docs/software/blocs/outils/vittascience/simulateur), une carte simulée entend les cartes STeaMi simulées des autres éditeurs ouverts dans le même navigateur. Le **mode multicarte** s'appuie sur cette propriété pour essayer un échange entre deux cartes sans en avoir deux.

La [page à deux éditeurs](https://vittascience.steami.cc/multi/?iframe1=steami&iframe2=steami&simu=1) place deux éditeurs STeaMi côte à côte, chacun avec son programme et sa carte simulée. Le lien **Un seul éditeur**, en haut de la page, revient à un éditeur seul.

![Page à deux éditeurs : en haut, STeaMi : deux éditeurs et Deux cartes simulées côte à côte, qui se parlent par steami.Radio ; dessous, deux éditeurs STeaMi, chacun avec les boutons Ouvrir, Enregistrer et Téléverser et une carte STeaMi V1c simulée](/img/software/blocs/multicarte-deux-editeurs.webp)

Pour essayer un échange :

1. Ouvrir la page à deux éditeurs.
2. Dans l'éditeur de gauche, assembler le programme de la carte qui annonce (par exemple **[Bluetooth] diffuser le nom … et la valeur …** avec une mesure, dans une boucle).
3. Dans l'éditeur de droite, assembler le programme de la carte qui écoute (**[Bluetooth] démarrer l'écoute des appareils**, puis **[Bluetooth] valeur diffusée par …** affichée sur l'écran).
4. Lancer les deux simulateurs avec leur bouton vert.

La carte de droite affiche alors les valeurs annoncées par celle de gauche. Le même échange marche entre deux éditeurs STeaMi ouverts dans deux onglets du même navigateur. Chaque éditeur garde son bouton **Téléverser** : une fois les deux programmes au point, chacun s'envoie sur sa propre carte.

Les cartes simulées n'ont pas de distance entre elles : la force du signal y vaut toujours −60 dBm. Les activités qui mesurent une proximité s'essaient donc sur de vraies cartes.

</Vittascience>

<MakeCode>

Quand un programme annonce et écoute, le simulateur de MakeCode ouvre une seconde carte, avec le même programme. Deux programmes différents se parlent dans la [page à deux éditeurs](https://makecode.steami.cc/multi). Voir [Plusieurs cartes](/docs/software/blocs/outils/makecode/plusieurs-cartes).

Tant que la carte simulée est seule, la page joue une autre carte, nommée `STeaMi-51A0` :

- un champ **message d'une autre carte** : écrire `42` ou `Bonjour`, puis cliquer sur le bouton à droite du champ. L'autre carte annonce cette valeur. `Porte=1` l'annonce sous le nom `Porte` ;
- un curseur, **signal de l'autre carte**, l'approche ou l'éloigne, de −30 à −100 dBm ;
- une ligne montre ce que la carte simulée annonce ou envoie.

Pour essayer une écoute :

1. Dans **répéter indéfiniment**, afficher **nombre annoncé par STeaMi-51A0** sur l'écran, puis placer une pause de 200 ms.
2. Écrire `42` dans le champ et envoyer : la carte simulée affiche 42.
3. Remplacer le nombre annoncé par **signal de STeaMi-51A0 (dBm)**, puis déplacer le curseur du signal : la valeur suit.

</MakeCode>

## Récapitulatif des blocs

<Vittascience>

| Bloc                                                           | Ce qu'il fait                                                                                                                                                                                                                                                                                                                                                                                          |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **[Bluetooth] diffuser le nom … et la valeur … sur 2 octets**  | Diffuse le nom et la valeur jusqu'à l'arrêt de la diffusion, sans bloquer le programme. Le même bloc, plus loin, change la valeur annoncée. Sans nom, la carte annonce son nom Bluetooth ; sans valeur, le nom seul. Un nombre est arrondi à l'entier : de −32768 à 32767 sur 2 octets, de −128 à 127 sur 1 octet. Un texte ignore ce choix et doit rester court : 26 octets moins la longueur du nom. |
| **[Bluetooth] diffuser toutes les … ms**                       | Règle le temps entre deux annonces : 20 ms au moins, 100 ms au départ.                                                                                                                                                                                                                                                                                                                                 |
| **[Bluetooth] arrêter la diffusion**                           | Arrête l'annonce ; l'écoute continue.                                                                                                                                                                                                                                                                                                                                                                  |
| **[Bluetooth] démarrer l'écoute des appareils**                | Écoute en fond les annonces des autres appareils, sans bloquer le programme. Le choix **arrêter** l'arrête.                                                                                                                                                                                                                                                                                            |
| **[Bluetooth] nouvelle diffusion de … reçue**                  | Vrai si une annonce de cet appareil est arrivée depuis la question précédente. L'écoute doit être démarrée.                                                                                                                                                                                                                                                                                            |
| **[Bluetooth] valeur diffusée par …**                          | La valeur de la dernière annonce de cet appareil : un nombre entier ou un texte. `None` s'il n'annonce pas de valeur, ou s'il est muet depuis 3 s.                                                                                                                                                                                                                                                     |
| **[Bluetooth] puissance du signal de … (dBm)**                 | La force du signal de sa dernière annonce, en dBm : environ −30 tout près, −100 loin. `None` s'il est muet depuis 3 s.                                                                                                                                                                                                                                                                                 |
| **[Bluetooth] liste des appareils dont le nom commence par …** | La liste des noms des appareils entendus depuis 3 s dont le nom commence par ce texte (texte vide : tous), du signal le plus fort au plus faible. Un appareil sans nom y figure par son adresse ; la carte elle-même n'y est jamais.                                                                                                                                                                   |
| **[Bluetooth] chercher les appareils pendant … ms**            | Oublie les appareils déjà entendus, puis écoute pendant la durée donnée. Le programme attend la fin de l'écoute. **[Bluetooth] nombre d'appareils trouvés en … ms** fait de même et renvoie leur nombre.                                                                                                                                                                                               |
| **[Bluetooth] nom par défaut de la carte**                     | Le nom que la carte annonce quand l'annonce n'a pas de nom : `STeaMi-` suivi de 4 caractères tirés de son adresse.                                                                                                                                                                                                                                                                                     |

</Vittascience>

<MakeCode>

Ces blocs sont dans **Radio**, groupes **Annoncer**, **Cartes proches** et **Réglages**.

| Bloc                              | Ce qu'il fait                                                                                                                                       |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| **annoncer le nombre …**          | Annonce le nom de la carte et un nombre jusqu'à l'annonce suivante, sans bloquer le programme. Le nombre est arrondi à l'entier, de −32768 à 32767. |
| **annoncer le texte …**           | Annonce le nom de la carte et un texte court, 15 lettres au plus.                                                                                   |
| **annoncer … = …**                | Annonce un nombre entier sous un nom choisi, à la place du nom de la carte.                                                                         |
| **annoncer le nom de la carte**   | Annonce le nom seul, pour que les autres cartes mesurent son signal.                                                                                |
| **annoncer toutes les … ms**      | Règle le temps entre deux annonces : 20 ms au moins, 100 ms au départ.                                                                              |
| **arrêter d'annoncer**            | Arrête l'annonce ; l'écoute continue.                                                                                                               |
| **écouter la radio …**            | Démarre ou arrête l'écoute. Les blocs qui lisent une annonce la démarrent d'eux-mêmes.                                                              |
| **nouvelle annonce de …**         | Vrai si une annonce de cette carte est arrivée depuis la question précédente.                                                                       |
| **la carte … est entendue**       | Vrai si cette carte a annoncé quelque chose depuis moins de 3 s.                                                                                    |
| **nombre annoncé par …**          | Le dernier nombre annoncé par cette carte. 0 si elle n'en annonce pas, ou si elle est muette depuis 3 s.                                            |
| **texte annoncé par …**           | Le dernier texte annoncé par cette carte, ou un texte vide.                                                                                         |
| **signal de … (dBm)**             | La force du signal de sa dernière annonce, en dBm : environ −30 tout près, −100 loin. 0 si elle est muette depuis 3 s.                              |
| **cartes proches**                | La liste des noms des cartes STeaMi entendues depuis 3 s, du signal le plus fort au plus faible.                                                    |
| **nom de cette carte à la radio** | Le nom que la carte annonce : `STeaMi-` suivi de 4 caractères tirés de son adresse.                                                                 |

Un nombre annoncé peut valoir 0 : tester **la carte … est entendue** pour ne pas le confondre avec une carte muette.

</MakeCode>

## Limites {#limites-bluetooth}

- **Annoncer et écouter à la fois** : la radio ne sait pas faire les deux en même temps. Quand le programme annonce et écoute, elle alterne d'elle-même, de 0,2 à 0,7 s par cycle : une nouvelle valeur met quelques cycles au plus pour arriver.
- **16 appareils au plus** : la carte retient 16 appareils. Dans une salle pleine d'appareils Bluetooth, les appareils sans nom sortent les premiers.
- **3 secondes de silence** : un appareil muet depuis 3 s est oublié. Sa valeur et la force de son signal valent alors <Selon vittascience="None" makecode="0" />, et il sort de la liste des appareils entendus.
- **Pas de connexion** : ces blocs n'ouvrent pas de connexion GATT, et une annonce n'a pas d'accusé de réception. Une annonce perdue est remplacée par la suivante.

<Vittascience>

**Pas avec la liaison téléphone ni le thermomètre** : ces blocs, le [thermomètre Bluetooth](./telephone.md#thermometre-bluetooth) et les blocs de la [liaison avec un téléphone](./telephone.md#liaison-avec-un-telephone) prennent chacun la main sur les événements Bluetooth de la carte. Un même programme utilise l'un des trois, pas plusieurs.

</Vittascience>

## Voir aussi

- [Messages radio](./messages-radio.md) : envoyer des textes ou mesures ponctuels par groupe.
- La même page [en MicroPython](/docs/software/micropython/explorer/radio/annonces-radio) et [en Arduino](/docs/software/arduino/explorer/radio/annonces-radio).
