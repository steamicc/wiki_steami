---
title: Une balise
sidebar_position: 1
description: 'Annoncer sa température à tous les appareils voisins.'
---

<!-- cspell:ignore activites projets -->

# Une balise

La carte devient une balise : elle annonce son nom Bluetooth, `STeaMi-` suivi de 4 caractères, et sa température en centièmes de degré, toutes les 200 ms. L'écran montre la température et le nom annoncé. Une application de scan Bluetooth sur un téléphone (nRF Connect, LightBlue…) lit l'annonce.

**Matériel** : une carte et un téléphone avec une application de scan Bluetooth.

<Blocs sample="activites/ble-beacon" alt="Programme en blocs : au démarrage, nom_appareil reçoit le nom par défaut de la carte, écrire dans la console Nom de la carte : et nom_appareil, diffuser toutes les 200 ms, temperature vaut 0 ; répéter indéfiniment, valeur reçoit la température, si valeur = valeur, temperature reçoit valeur ; centiemes reçoit temperature × 100 ; diffuser le nom nom_appareil et la valeur centiemes convertie en entier sur 2 octets ; effacer l'écran, afficher le titre BALISE BLE, afficher la valeur temperature arrondie à 1 décimale en C, afficher le sous-titre nom_appareil et Annonce en cours, actualiser l'écran, attendre 1000 millisecondes" />

Dans l'application, la balise apparaît sous son nom. Ses données fabricant contiennent la température × 100 sur 2 octets, l'octet de poids faible en premier : une carte à 21,37 °C donne `0x5908`, car 0x0859 = 2137. Poser un doigt sur le capteur le réchauffe, et les données fabricant changent.

Le test **valeur = valeur** écarte une mesure ratée : quand aucun capteur ne répond, la température vaut `nan`, et `nan` n'est égal à aucune valeur, même pas à lui-même. La carte garde alors la dernière température.

**Différences avec MicroPython** : l'annonce ne porte que le nom et la valeur, sans identifiant de fabricant ; elle est continue, et une seule boucle met à jour l'annonce et l'écran chaque seconde. **En MicroPython** : [Une balise](/docs/software/micropython/explorer/radio/programmes/balise).
