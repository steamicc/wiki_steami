---
title: Annonces et proximité
sidebar_position: 3
description: 'Diffuser un état en continu, écouter plusieurs cartes STeaMi, mesurer la force du signal (RSSI), chercher les voisins et essayer en mode multicarte en blocs.'
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore multicarte rssi -->

# Annonces et proximité

Contrairement aux [messages radio](./messages-radio.md) qui envoient un message ponctuel dans une file, les **annonces radio** fonctionnent comme une balise :

- une carte **annonce** : elle diffuse en continu son nom et une petite valeur (un nombre entier ou un court texte), sans bloquer le programme ;
- les autres cartes **écoutent** : chacune retient la dernière annonce reçue de chaque appareil entendu, ainsi que la **force du signal (RSSI, en dBm)**, qui diminue avec la distance.

Il n'y a pas de connexion : une carte qui annonce est entendue par toutes celles qui écoutent autour d'elle.

<TOCInline toc={toc} />

## 1. Diffuser une mesure en continu (balise) {#bluetooth-entre-cartes}

Une balise mesure régulièrement sa température et la diffuse en continu dans son annonce, en centièmes de degré, tout en l'affichant à l'écran :

<Blocs sample="activites/ble-beacon" alt="Programme en blocs de balise BLE : au démarrage, récupérer le nom par défaut de la carte et diffuser toutes les 200 ms ; répéter indéfiniment lire la température, diffuser le nom de la carte et la température en centièmes de degré, afficher BALISE BLE et la température à l'écran, attendre 1000 ms" />

## 2. Écouter une balise et mesurer la proximité

Une deuxième carte écoute la balise précédente (**[Bluetooth] démarrer l'écoute des appareils**) et lit **[Bluetooth] puissance du signal de … (dBm)** pour estimer la proximité : autour de −30 à −40 dBm, la balise est tout près ; vers −90 dBm, elle est loin ou derrière un obstacle.

<Blocs sample="activites/ble-rssi-proximity" alt="Programme en blocs de détecteur de proximité : au démarrage, démarrer l'écoute des appareils ; dans la boucle, lire la puissance du signal de la balise et afficher la proximité à l'écran" />

## 3. Annoncer et écouter en même temps

Une carte peut à la fois diffuser sa propre valeur et lire celles des autres cartes STeaMi présentes dans la salle :

<Blocs sample="activites/ble-steami-adv" alt="Programme en blocs qui annonce et écoute en même temps : la carte diffuse son nom par défaut et une valeur tout en affichant les valeurs reçues des autres cartes STeaMi" />

## 4. Chercher les appareils voisins {#chercher-les-appareils-voisins}

Ce programme écoute pendant 5 secondes, puis écrit dans la console chaque appareil entendu, du signal le plus fort au plus faible, avec la force de son signal, et enfin le nombre d'appareils trouvés. Il entend les autres cartes STeaMi, mais aussi les téléphones, les montres et les autres appareils Bluetooth de la salle.

<Blocs sample="communication/ble-voisins" alt="Programme en blocs : au démarrage, chercher les appareils pendant 5000 ms ; appareils reçoit la liste des appareils dont le nom commence par un texte vide ; pour chaque élément nom de la liste appareils, écrire dans la console la puissance du signal de nom, dBm et nom ; enfin écrire dans la console la longueur de appareils suivie de appareils trouvés" />

Un signal proche de −40 dBm signale un appareil tout près ; vers −90 dBm, l'appareil est loin ou derrière un obstacle.

## Essayer sans deuxième carte : le mode multicarte {#essayer-sans-deuxieme-carte}

Dans le [simulateur](/docs/software/blocs/outils/simulateur), une carte simulée entend les cartes STeaMi simulées des autres éditeurs ouverts dans le même navigateur. Le **mode multicarte** s'appuie sur cette propriété pour essayer un échange entre deux cartes sans en avoir deux.

La [page à deux éditeurs](https://vittascience.steami.cc/multi/?iframe1=steami&iframe2=steami&simu=1) place deux éditeurs STeaMi côte à côte, chacun avec son programme et sa carte simulée. Le lien **Un seul éditeur**, en haut de la page, revient à un éditeur seul.

![Page à deux éditeurs : en haut, STeaMi : deux éditeurs et Deux cartes simulées côte à côte, qui se parlent par steami.Radio ; dessous, deux éditeurs STeaMi, chacun avec les boutons Ouvrir, Enregistrer et Téléverser et une carte STeaMi V1c simulée](/img/software/blocs/multicarte-deux-editeurs.webp)

Pour essayer un échange :

1. Ouvrir la page à deux éditeurs.
2. Dans l'éditeur de gauche, assembler le programme de la carte qui annonce (par exemple **[Bluetooth] diffuser le nom … et la valeur …** avec une mesure, dans une boucle).
3. Dans l'éditeur de droite, assembler le programme de la carte qui écoute (**[Bluetooth] démarrer l'écoute des appareils**, puis **[Bluetooth] valeur diffusée par …** affichée sur l'écran).
4. Lancer les deux simulateurs avec leur bouton vert.

La carte de droite affiche alors les valeurs annoncées par celle de gauche. Le même échange marche entre deux éditeurs STeaMi ouverts dans deux onglets du même navigateur. Chaque éditeur garde son bouton **Téléverser** : une fois les deux programmes au point, chacun s'envoie sur sa propre carte.

Les cartes simulées n'ont pas de distance entre elles : la force du signal y vaut toujours −60 dBm. Les activités qui mesurent une proximité s'essaient donc sur de vraies cartes.

## Récapitulatif des blocs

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

## Limites {#limites-bluetooth}

- **Annoncer et écouter à la fois** : la radio ne sait pas faire les deux en même temps. Quand le programme annonce et écoute, elle alterne d'elle-même, environ 0,6 s par cycle : une nouvelle valeur met jusqu'à un cycle pour arriver.
- **16 appareils au plus** : la carte retient 16 appareils. Dans une salle pleine d'appareils Bluetooth, les appareils sans nom sortent les premiers.
- **3 secondes de silence** : un appareil muet depuis 3 s est oublié. Sa valeur et la force de son signal valent alors `None`, et il sort de la liste des appareils entendus.
- **Pas de connexion** : ces blocs n'ouvrent pas de connexion GATT, et une annonce n'a pas d'accusé de réception. Une annonce perdue est remplacée par la suivante.
- **Pas avec la liaison téléphone ni le thermomètre** : ces blocs, le [thermomètre Bluetooth](./telephone.md#thermometre-bluetooth) et les blocs de la [liaison avec un téléphone](./telephone.md#liaison-avec-un-telephone) prennent chacun la main sur les événements Bluetooth de la carte. Un même programme utilise l'un des trois, pas plusieurs.

## Voir aussi

- [Messages radio](./messages-radio.md) : envoyer des textes ou mesures ponctuels par groupe.
- La même page [en MicroPython](/docs/software/micropython/communication/radio-bluetooth/annonces-radio) et [en Arduino](/docs/software/arduino/communication/radio-bluetooth/annonces-radio).
