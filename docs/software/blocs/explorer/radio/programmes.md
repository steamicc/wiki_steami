---
title: Programmes Bluetooth
sidebar_position: 6
description: Des activités en blocs qui font communiquer plusieurs cartes STeaMi en Bluetooth, de la balise aux chaînes capteur, relais et actionneur.
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore activites réannonce réannoncé -->

# Programmes Bluetooth

Ces programmes font communiquer des cartes STeaMi en Bluetooth avec les [blocs Radio](./annonces-radio.md#bluetooth-entre-cartes) : chaque carte annonce un nom et une valeur, et écoute les annonces des autres. Elles existent aussi [en MicroPython](../../../micropython/explorer/radio/programmes.md), avec des programmes plus complets. Les annonces ont le même format dans les trois langages : dans une même activité, une carte programmée en blocs entend une carte programmée en MicroPython ou en Arduino.

:::note Avant de commencer

- Chaque carte a besoin de sa pile radio : voir [La pile radio](./index.md#la-pile-radio).
- Les blocs Radio demandent le firmware MicroPython que l'éditeur installe au téléversement (voir [Installation](../../demarrer/installation.md)).
- Le programme téléversé reste sur la carte et repart à chaque démarrage, même loin de l'ordinateur, sur batterie (voir [Ce que fait Téléverser](../../outils/fonctionnement.md#ce-que-fait-téléverser)). Pour une activité à plusieurs cartes, téléverser chaque programme sur sa carte, puis débrancher les cartes.
- Sans deuxième carte, le simulateur suffit pour les échanges : voir [Essayer sans deuxième carte](./annonces-radio.md#essayer-sans-deuxieme-carte). La force du signal y vaut toujours -60 dBm.

:::

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Balise {#ble-beacon}

La carte devient une balise : elle annonce son nom Bluetooth, `STeaMi-` suivi de 4 caractères, et sa température en centièmes de degré, toutes les 200 ms. L'écran montre la température et le nom annoncé. Une application de scan Bluetooth sur un téléphone (nRF Connect, LightBlue…) lit l'annonce.

**Matériel** : une carte et un téléphone avec une application de scan Bluetooth.

<Blocs sample="activites/ble-beacon" alt="Programme en blocs : au démarrage, nom_appareil reçoit le nom par défaut de la carte, écrire dans la console Nom de la carte : et nom_appareil, diffuser toutes les 200 ms, temperature vaut 0 ; répéter indéfiniment, valeur reçoit la température, si valeur = valeur, temperature reçoit valeur ; centiemes reçoit temperature × 100 ; diffuser le nom nom_appareil et la valeur centiemes convertie en entier sur 2 octets ; effacer l'écran, afficher le titre BALISE BLE, afficher la valeur temperature arrondie à 1 décimale en C, afficher le sous-titre nom_appareil et Annonce en cours, actualiser l'écran, attendre 1000 millisecondes" />

Dans l'application, la balise apparaît sous son nom. Ses données fabricant contiennent la température × 100 sur 2 octets, l'octet de poids faible en premier : une carte à 21,37 °C donne `0x5908`, car 0x0859 = 2137. Poser un doigt sur le capteur le réchauffe, et les données fabricant changent.

Le test **valeur = valeur** écarte une mesure ratée : quand aucun capteur ne répond, la température vaut `nan`, et `nan` n'est égal à aucune valeur, même pas à lui-même. La carte garde alors la dernière température.

**Différences avec MicroPython** : l'annonce ne porte que le nom et la valeur, sans identifiant de fabricant ; elle est continue, et une seule boucle met à jour l'annonce et l'écran chaque seconde. Voir la [balise en MicroPython](../../../micropython/explorer/radio/programmes.md#ble-beacon).

## Détecteur de proximité {#ble-rssi-proximity}

Deux cartes font tourner le même programme. Pendant le compte à rebours de 10 secondes du démarrage, tenir le bouton **HAUT** fait de la carte la balise `Beacon_M1`. Sinon, elle devient le scanner : elle écoute la balise, fait la moyenne des deux dernières forces de signal et l'affiche en jauge de proximité, de 0 à 100 %. Plus la balise est proche, plus la jauge monte.

**Matériel** : deux cartes.

<Blocs sample="activites/ble-rssi-proximity" alt="Programme en blocs : trois fonctions, rssi_vers_proximite qui ramène la force du signal entre -90 et -30 dBm à un pourcentage, couleur_proximite qui renvoie rouge au-dessus de 70, gris clair au-dessus de 40, sinon gris, et moyenne_rssi qui fait la moyenne des 2 dernières mesures ; au démarrage, NOM_BALISE vaut Beacon_M1 ; compter avec reste de 10 à 1 : effacer l'écran, afficher le titre CHOIX MODE et le sous-titre HAUT : BALISE, sinon : SCANNER et le temps restant, attendre 1000 millisecondes, et si le bouton Haut est appuyé, est_balise reçoit vrai et quitter la boucle ; afficher MODE BALISE ou MODE SCANNER ; si est_balise, diffuser toutes les 50 ms, diffuser le nom NOM_BALISE, puis répéter tant que vrai l'écran BALISE ; sinon, démarrer l'écoute des appareils, puis répéter tant que vrai : si nouvelle diffusion de NOM_BALISE reçue, rssi reçoit la puissance du signal de NOM_BALISE, rssi_courant sa moyenne, écrire les deux dans la console, et toutes les 3 réceptions, afficher le titre PROXIMITÉ, une jauge de 0 à 100 de la couleur de la proximité, la valeur en dBm et le pourcentage ; attendre 50 millisecondes" />

La force du signal va de -90 dBm, loin (0 %), à -30 dBm, tout près (100 %). Elle varie beaucoup : une main, un corps ou un mur entre les deux cartes la fait aussi baisser.

**Différences avec MicroPython** : la balise annonce sans arrêt ; le scanner écoute sans arrêt et regarde toutes les 50 ms si une annonce de la balise est arrivée, au lieu de compter chaque annonce. Voir le [détecteur de proximité en MicroPython](../../../micropython/explorer/radio/programmes.md#ble-rssi-proximity).

## Voir aussi

- La même activité [en MicroPython](../../../micropython/explorer/radio/programmes.md), avec les [scénarios à plusieurs cartes](../../../micropython/parcours/scenarios.md), et [en Arduino](../../../arduino/explorer/radio/programmes.md).
- [Annonces et proximité](./annonces-radio.md#bluetooth-entre-cartes) : les blocs Radio, un par un.
- [Pile radio Bluetooth](../../../preparer/pile-radio.md) : installer la pile radio de la carte.
