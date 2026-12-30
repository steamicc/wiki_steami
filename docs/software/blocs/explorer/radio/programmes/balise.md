---
title: Une balise
sidebar_position: 1
description: 'Annoncer sa température à tous les appareils voisins.'
---

<!-- cspell:ignore activites projets -->

# Une balise

![Un phare porte un thermomètre et envoie des ondes ; un personnage dans une barque et un autre sur un ponton les reçoivent](/img/software/explorer/radio-balise-banniere.webp)

La carte devient une balise : elle annonce son nom Bluetooth, `STeaMi-` suivi de 4 caractères, et sa température en centièmes de degré, toutes les 200 ms. L'écran montre la température et le nom annoncé. Une application de scan Bluetooth sur un téléphone (nRF Connect, LightBlue…) lit l'annonce.

**Matériel** : une carte et un téléphone avec une application de scan Bluetooth.

<Blocs sample="activites/ble-beacon" alt="Programme en blocs : au démarrage, nom_appareil reçoit le nom de la carte, écrire dans la console Nom de la carte : et nom_appareil, diffuser toutes les 200 ms, temperature vaut 0 ; répéter indéfiniment, valeur reçoit la température, si valeur = valeur, temperature reçoit valeur ; centiemes reçoit temperature × 100 ; diffuser le nom de la carte et la valeur centiemes convertie en entier ; effacer l'écran, afficher le titre BALISE BLE, afficher la valeur temperature arrondie à 1 décimale en C, afficher le sous-titre nom_appareil et Annonce en cours, ou En annonce sur un écran de moins de 240 pixels, attendre 1000 millisecondes" />

## Essayer

[![21,37 °C devient 2137, soit 0x0859, puis les octets 59 et 08 dans l'annonce : le téléphone lit le nom de la carte et 0x5908, sans connexion](/img/diagrams/radio-balise.svg)](pathname:///img/diagrams/radio-balise.svg)

1. Lancer le programme : l'écran affiche « BALISE BLE », la température et le nom de la carte, que la console écrit aussi.
2. Ouvrir l'application sur le téléphone et chercher ce nom. Il n'y a pas besoin de se connecter.
3. Lire les données fabricant : la température × 100 sur 2 octets, l'octet de poids faible en premier. Une carte à 21,37 °C donne `0x5908`, car 0x0859 = 2137.
4. Poser un doigt sur le capteur de température : la valeur à l'écran et les données fabricant changent.

## Comment ça marche

Le test **valeur = valeur** écarte une mesure ratée : quand aucun capteur ne répond, la température vaut `nan`, et `nan` n'est égal à aucune valeur, même pas à lui-même. La carte garde alors la dernière température.

**Différences avec MicroPython** : l'annonce ne porte que le nom et la valeur, sans identifiant de fabricant ; elle est continue, et une seule boucle met à jour l'annonce et l'écran chaque seconde. **En MicroPython** : [Une balise](/docs/software/micropython/explorer/radio/programmes/balise).
