---
title: Bluetooth entre cartes
sidebar_position: 2
description: Des activités en blocs qui font communiquer plusieurs cartes STeaMi en Bluetooth, de la balise aux chaînes capteur, relais et actionneur.
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore activites réannonce réannoncé -->

# Bluetooth entre cartes

Ces activités font communiquer des cartes STeaMi en Bluetooth avec les [blocs Radio](../communication/radio-bluetooth/annonces-radio.md#bluetooth-entre-cartes) : chaque carte annonce un nom et une valeur, et écoute les annonces des autres. Elles existent aussi [en MicroPython](../../micropython/activites/bluetooth.md), avec des programmes plus complets. Les annonces ont le même format dans les trois langages : dans une même activité, une carte programmée en blocs entend une carte programmée en MicroPython ou en Arduino.

:::note Avant de commencer

- Chaque carte a besoin de sa pile radio : voir [La pile radio](../communication/radio-bluetooth/index.md#la-pile-radio).
- Les blocs Radio demandent le firmware MicroPython que l'éditeur installe au téléversement (voir [Installation](../installation.md)).
- Le programme téléversé reste sur la carte et repart à chaque démarrage, même loin de l'ordinateur, sur batterie (voir [Ce que fait Téléverser](../outils/fonctionnement.md#ce-que-fait-téléverser)). Pour une activité à plusieurs cartes, téléverser chaque programme sur sa carte, puis débrancher les cartes.
- Sans deuxième carte, le simulateur suffit pour les échanges : voir [Essayer sans deuxième carte](../communication/radio-bluetooth/annonces-radio.md#essayer-sans-deuxieme-carte). La force du signal y vaut toujours -60 dBm.

:::

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Balise {#ble-beacon}

La carte devient une balise : elle annonce son nom Bluetooth, `STeaMi-` suivi de 4 caractères, et sa température en centièmes de degré, toutes les 200 ms. L'écran montre la température et le nom annoncé. Une application de scan Bluetooth sur un téléphone (nRF Connect, LightBlue…) lit l'annonce.

**Matériel** : une carte et un téléphone avec une application de scan Bluetooth.

<Blocs sample="activites/ble-beacon" alt="Programme en blocs : au démarrage, nom_appareil reçoit le nom par défaut de la carte, écrire dans la console Nom de la carte : et nom_appareil, diffuser toutes les 200 ms, temperature vaut 0 ; répéter indéfiniment, valeur reçoit la température, si valeur = valeur, temperature reçoit valeur ; centiemes reçoit temperature × 100 ; diffuser le nom nom_appareil et la valeur centiemes convertie en entier sur 2 octets ; effacer l'écran, afficher le titre BALISE BLE, afficher la valeur temperature arrondie à 1 décimale en C, afficher le sous-titre nom_appareil et Annonce en cours, actualiser l'écran, attendre 1000 millisecondes" />

Dans l'application, la balise apparaît sous son nom. Ses données fabricant contiennent la température × 100 sur 2 octets, l'octet de poids faible en premier : une carte à 21,37 °C donne `0x5908`, car 0x0859 = 2137. Poser un doigt sur le capteur le réchauffe, et les données fabricant changent.

Le test **valeur = valeur** écarte une mesure ratée : quand aucun capteur ne répond, la température vaut `nan`, et `nan` n'est égal à aucune valeur, même pas à lui-même. La carte garde alors la dernière température.

**Différences avec MicroPython** : l'annonce ne porte que le nom et la valeur, sans identifiant de fabricant ; elle est continue, et une seule boucle met à jour l'annonce et l'écran chaque seconde. Voir la [balise en MicroPython](../../micropython/activites/bluetooth.md#ble-beacon).

## Détecteur de proximité {#ble-rssi-proximity}

Deux cartes font tourner le même programme. Pendant le compte à rebours de 10 secondes du démarrage, tenir le bouton **HAUT** fait de la carte la balise `Beacon_M1`. Sinon, elle devient le scanner : elle écoute la balise, fait la moyenne des deux dernières forces de signal et l'affiche en jauge de proximité, de 0 à 100 %. Plus la balise est proche, plus la jauge monte.

**Matériel** : deux cartes.

<Blocs sample="activites/ble-rssi-proximity" alt="Programme en blocs : trois fonctions, rssi_vers_proximite qui ramène la force du signal entre -90 et -30 dBm à un pourcentage, couleur_proximite qui renvoie rouge au-dessus de 70, gris clair au-dessus de 40, sinon gris, et moyenne_rssi qui fait la moyenne des 2 dernières mesures ; au démarrage, NOM_BALISE vaut Beacon_M1 ; compter avec reste de 10 à 1 : effacer l'écran, afficher le titre CHOIX MODE et le sous-titre HAUT : BALISE, sinon : SCANNER et le temps restant, attendre 1000 millisecondes, et si le bouton Haut est appuyé, est_balise reçoit vrai et quitter la boucle ; afficher MODE BALISE ou MODE SCANNER ; si est_balise, diffuser toutes les 50 ms, diffuser le nom NOM_BALISE, puis répéter tant que vrai l'écran BALISE ; sinon, démarrer l'écoute des appareils, puis répéter tant que vrai : si nouvelle diffusion de NOM_BALISE reçue, rssi reçoit la puissance du signal de NOM_BALISE, rssi_courant sa moyenne, écrire les deux dans la console, et toutes les 3 réceptions, afficher le titre PROXIMITÉ, une jauge de 0 à 100 de la couleur de la proximité, la valeur en dBm et le pourcentage ; attendre 50 millisecondes" />

La force du signal va de -90 dBm, loin (0 %), à -30 dBm, tout près (100 %). Elle varie beaucoup : une main, un corps ou un mur entre les deux cartes la fait aussi baisser.

**Différences avec MicroPython** : la balise annonce sans arrêt ; le scanner écoute sans arrêt et regarde toutes les 50 ms si une annonce de la balise est arrivée, au lieu de compter chaque annonce. Voir le [détecteur de proximité en MicroPython](../../micropython/activites/bluetooth.md#ble-rssi-proximity).

## Réseau de cartes qui partagent leur distance {#ble-steami-adv}

Chaque carte mesure une distance avec son capteur, l'annonce sous son nom Bluetooth et écoute les autres cartes STeaMi. L'écran montre sa propre distance et celles des 4 cartes au signal le plus fort. La console écrit chaque distance reçue, en mm.

**Matériel** : au moins deux cartes, avec le même programme.

<Blocs sample="activites/ble-steami-adv" alt="Programme en blocs : une fonction centrer_x qui renvoie l'abscisse d'un texte centré ; au démarrage, nom_carte reçoit le nom par défaut de la carte, écrit dans la console, diffuser toutes les 150 ms, démarrer l'écoute des appareils ; répéter indéfiniment, distance_locale reçoit la distance en mm, diffuser le nom nom_carte et la valeur distance_locale sur 2 octets, cartes reçoit les appareils dont le nom commence par STeaMi ; pour chaque nom de cartes, si nouvelle diffusion de nom reçue et valeur diffusée par nom non nulle, écrire dans la console Reçu de, le nom, la valeur et mm ; lignes reçoit, pour les 4 premières cartes qui ont une valeur, les 4 derniers caractères du nom et la distance ; effacer l'écran, écrire nom_carte en haut, Moi : et distance_locale, puis chaque ligne, actualiser l'écran, attendre 200 millisecondes" />

Chaque carte annonce et écoute à la fois : la radio alterne les deux d'elle-même, et une distance met jusqu'à 0,6 s environ pour arriver. Une carte muette depuis 3 s disparaît de l'écran.

**Différences avec MicroPython** : une seule boucle, toutes les 200 ms, lit le capteur, met à jour l'annonce et redessine l'écran ; l'écran garde les cartes au signal le plus fort plutôt que les dernières entendues. Voir le [réseau de cartes en MicroPython](../../micropython/activites/bluetooth.md#ble-steami-adv).

## Scénario 1 : capteur, relais, actionneur {#scenario-1}

Trois cartes forment une chaîne : le capteur `STeaMi-S` annonce une distance, le relais `STeaMi-R` en tire une commande, et l'actionneur `STeaMi-A` allume sa LED selon cette commande. La commande vaut 1 (LED verte) quand un objet est à 300 mm au plus du capteur, et 0 (LED rouge) au-delà ou quand le capteur ne voit rien. Chaque rôle a son programme, avec le nom de la carte écrit dedans.

**Matériel** : trois cartes, une par rôle.

### Capteur {#scenario-1-peripheral-1}

Le capteur mesure la distance chaque seconde et l'annonce sur 2 octets, toutes les 150 ms. La distance vaut -1 quand le capteur ne voit rien. L'écran montre le nom de la carte, la distance et le courant de la batterie.

<Blocs sample="activites/scenario-1-peripheral-1" alt="Programme en blocs : une fonction centrer_x qui renvoie l'abscisse d'un texte centré ; au démarrage, NOM_CARTE vaut STeaMi-S, écrit dans la console, diffuser toutes les 150 ms ; répéter indéfiniment, distance_locale reçoit la distance en mm et courant le courant de la batterie en mA, diffuser le nom NOM_CARTE et la valeur distance_locale sur 2 octets ; effacer l'écran, écrire NOM_CARTE, Moi : et distance_locale, puis I: et le courant arrondi à 1 décimale en mA, actualiser l'écran, attendre 1000 millisecondes" />

### Relais {#scenario-1-relay}

Le relais écoute les cartes STeaMi. À chaque nouvelle distance de `STeaMi-S`, il annonce la commande sur 1 octet et allume sa LED 500 ms, de la couleur de la commande. Quand `STeaMi-S` se tait depuis 3 s, il arrête l'annonce. L'écran montre les distances de 3 cartes entendues et le courant de la batterie.

<Blocs sample="activites/scenario-1-relay" alt="Programme en blocs : une fonction centrer_x qui renvoie l'abscisse d'un texte centré ; au démarrage, NOM_CARTE vaut STeaMi-R et SEUIL_MM 300, diffuser toutes les 150 ms, démarrer l'écoute des appareils ; répéter indéfiniment, pour chaque nom des appareils dont le nom commence par STeaMi qui ne commence pas par STeaMi-R et a une valeur : si nouvelle diffusion de nom reçue, écrire dans la console Reçu de, le nom et la valeur en mm, et si le nom est STeaMi-S, nouvelle_distance reçoit vrai et distance_relayee la valeur ; ajouter aux lignes les 3 premières cartes ; effacer l'écran, écrire NOM_CARTE en haut, les lignes et le courant de la batterie, actualiser l'écran ; si nouvelle_distance, si distance_relayee est inférieure à 0 ou supérieure à SEUIL_MM, diffuser le nom NOM_CARTE et la valeur 0 sur 1 octet et allumer la LED rouge, sinon diffuser la valeur 1 sur 1 octet et allumer la LED verte, puis attendre 500 millisecondes et éteindre la LED ; sinon si la valeur diffusée par STeaMi-S est nulle, arrêter la diffusion ; attendre 200 millisecondes" />

### Actionneur {#scenario-1-peripheral-2}

L'actionneur écoute le relais `STeaMi-R`. À chaque nouvelle commande, il allume 200 ms la LED verte (1) ou rouge (0). Il montre aussi à l'écran les distances des cartes STeaMi qu'il entend directement.

<Blocs sample="activites/scenario-1-peripheral-2" alt="Programme en blocs : une fonction centrer_x qui renvoie l'abscisse d'un texte centré ; au démarrage, NOM_CARTE vaut STeaMi-A, écrit dans la console, démarrer l'écoute des appareils ; répéter indéfiniment, pour chaque nom des appareils dont le nom commence par STeaMi qui ne commence pas par STeaMi-R et a une valeur : si nouvelle diffusion de nom reçue, écrire dans la console Reçu de, le nom et la valeur en mm ; ajouter aux lignes les 3 premières cartes ; effacer l'écran, écrire NOM_CARTE en haut, les lignes et le courant de la batterie, actualiser l'écran ; si nouvelle diffusion de STeaMi-R reçue et valeur diffusée par STeaMi-R non nulle, presence reçoit cette valeur, écrite dans la console ; si presence = 1, écrire Présence détectée ! et allumer la LED verte, sinon écrire Aucune présence détectée. et allumer la LED rouge ; attendre 200 millisecondes, éteindre la LED ; attendre 300 millisecondes" />

**Différences avec MicroPython** : chaque carte annonce ou écoute sans arrêt, et une seule boucle fait tout le travail. Le relais garde son annonce tant que le capteur parle, au lieu d'annoncer 500 ms par distance reçue. Les cartes se reconnaissent à leur nom exact. Voir le [scénario 1 en MicroPython](../../micropython/activites/scenarios.md#scenario-1-peripheral-1).

## Scénario 2 : deux relais {#scenario-2}

Quatre cartes forment une chaîne plus longue : le capteur `STeaMi-S` annonce une distance, le premier relais `STeaMi-R1` la classe en trois niveaux, le second relais `STeaMi-R2` répète ce code, et l'actionneur `STeaMi-A`, qui n'écoute que `STeaMi-R2`, allume sa LED. Le code vaut 0 sous 300 mm (LED rouge), 1 de 300 à 600 mm (LED verte) et 2 au-delà ou quand le capteur ne voit rien (LED bleue).

:::warning Ne pas mêler les scénarios

Le code 0 veut dire « loin » dans le scénario 1 et « proche » dans le scénario 2. Ne pas faire tourner les deux scénarios à portée l'un de l'autre.

:::

**Matériel** : quatre cartes, une par rôle.

### Capteur {#scenario-2-peripheral-1}

Le même capteur qu'au scénario 1 : il annonce la distance sur 2 octets, toutes les 150 ms.

<Blocs sample="activites/scenario-2-peripheral-1" alt="Programme en blocs : une fonction centrer_x qui renvoie l'abscisse d'un texte centré ; au démarrage, NOM_CARTE vaut STeaMi-S, écrit dans la console, diffuser toutes les 150 ms ; répéter indéfiniment, distance_locale reçoit la distance en mm et courant le courant de la batterie en mA, diffuser le nom NOM_CARTE et la valeur distance_locale sur 2 octets ; effacer l'écran, écrire NOM_CARTE, Moi : et distance_locale, puis I: et le courant arrondi à 1 décimale en mA, actualiser l'écran, attendre 1000 millisecondes" />

### Premier relais {#scenario-2-relay-1}

Le premier relais écoute `STeaMi-S`. À chaque nouvelle distance, il annonce le code sur 1 octet et allume 500 ms la LED de ce code. Quand `STeaMi-S` se tait depuis 3 s, il arrête l'annonce.

<Blocs sample="activites/scenario-2-relay-1" alt="Programme en blocs : une fonction centrer_x qui renvoie l'abscisse d'un texte centré ; au démarrage, NOM_CARTE vaut STeaMi-R1, SEUIL_PROCHE_MM 300 et SEUIL_MOYEN_MM 600, diffuser toutes les 150 ms, démarrer l'écoute des appareils ; répéter indéfiniment, pour chaque nom des appareils dont le nom commence par STeaMi qui ne commence pas par STeaMi-R et a une valeur : si nouvelle diffusion de nom reçue, écrire dans la console Reçu de, le nom et la valeur en mm, et si le nom est STeaMi-S, nouvelle_distance reçoit vrai et distance_relayee la valeur ; ajouter aux lignes les 4 premières cartes ; effacer l'écran, écrire NOM_CARTE en haut, les lignes et le courant de la batterie, actualiser l'écran ; si nouvelle_distance, écrire dans la console la distance annoncée, puis selon distance_relayee, entre 0 et SEUIL_PROCHE_MM, diffuser le nom NOM_CARTE et la valeur 0 sur 1 octet et allumer la LED rouge, entre 0 et SEUIL_MOYEN_MM, diffuser 1 et allumer la LED verte, sinon diffuser 2 et allumer la LED bleue, puis attendre 500 millisecondes et éteindre la LED ; sinon si la valeur diffusée par STeaMi-S est nulle, arrêter la diffusion ; attendre 200 millisecondes" />

### Second relais {#scenario-2-relay-2}

Le second relais écoute `STeaMi-R1`. À chaque nouveau code, il le réannonce sous son nom et allume 500 ms la LED de ce code. Tout code autre que 0 et 1 est réannoncé comme 2.

<Blocs sample="activites/scenario-2-relay-2" alt="Programme en blocs : une fonction centrer_x qui renvoie l'abscisse d'un texte centré ; au démarrage, NOM_CARTE vaut STeaMi-R2, diffuser toutes les 150 ms, démarrer l'écoute des appareils ; répéter indéfiniment, pour chaque nom des appareils dont le nom commence par STeaMi qui a une valeur : si le nom ne commence pas par STeaMi-R et qu'une nouvelle diffusion est reçue, écrire dans la console Reçu de, le nom et la valeur en mm ; sinon si le nom est STeaMi-R1 et qu'une nouvelle diffusion est reçue, écrire dans la console Présence reçue de, le nom et la valeur, nouveau_code reçoit vrai et presence la valeur ; ajouter aux lignes les 4 premières cartes ; effacer l'écran, écrire NOM_CARTE en haut, E: et le courant de la batterie arrondi à 2 décimales en mA, puis les lignes, actualiser l'écran ; si nouveau_code, écrire dans la console la présence annoncée, puis si presence = 0, diffuser le nom NOM_CARTE et la valeur 0 sur 1 octet et allumer la LED rouge, si presence = 1, diffuser 1 et allumer la LED verte, sinon diffuser 2 et allumer la LED bleue, puis attendre 500 millisecondes et éteindre la LED ; sinon si la valeur diffusée par STeaMi-R1 est nulle, arrêter la diffusion ; attendre 200 millisecondes" />

### Actionneur {#scenario-2-peripheral-2}

L'actionneur écoute `STeaMi-R2` seulement : le code passe donc par les deux relais. À chaque nouveau code, il allume 200 ms la LED rouge, verte ou bleue.

<Blocs sample="activites/scenario-2-peripheral-2" alt="Programme en blocs : une fonction centrer_x qui renvoie l'abscisse d'un texte centré ; au démarrage, NOM_CARTE vaut STeaMi-A, écrit dans la console, démarrer l'écoute des appareils ; répéter indéfiniment, pour chaque nom des appareils dont le nom commence par STeaMi qui a une valeur et ne commence pas par STeaMi-R, ou qui est STeaMi-R2 : si le nom n'est pas STeaMi-R2 et qu'une nouvelle diffusion est reçue, écrire dans la console Reçu de, le nom et la valeur en mm ; ajouter aux lignes les 4 premières cartes ; effacer l'écran, écrire NOM_CARTE en haut, les lignes et le courant de la batterie, actualiser l'écran ; si nouvelle diffusion de STeaMi-R2 reçue et valeur diffusée par STeaMi-R2 non nulle, presence reçoit cette valeur ; si presence = 0, écrire dans la console Présence détectée à moins de 300 mm ! et allumer la LED rouge, si presence = 1, écrire Présence détectée entre 300 mm et 600 mm ! et allumer la LED verte, si presence = 2, écrire Présence détectée au-delà de 600 mm ! et allumer la LED bleue ; attendre 200 millisecondes, éteindre la LED ; attendre 300 millisecondes" />

**Différences avec MicroPython** : les mêmes qu'au scénario 1. Voir le [scénario 2 en MicroPython](../../micropython/activites/scenarios.md#scenario-2-peripheral-1).

## Consommation des annonces {#battery-ble-mode}

La jauge de batterie mesure le courant moyen de la carte dans trois cas : la radio allumée sans annonce (le témoin, T), une annonce rapide toutes les 100 ms (ADV R) et une annonce lente toutes les secondes (ADV L). L'écran affiche les trois moyennes, la console les écarts au témoin, puis la série recommence 5 s plus tard.

**Matériel** : une carte sur batterie, câble USB débranché, car les mesures ne valent que sur batterie.

<Blocs sample="activites/battery-ble-mode" alt="Programme en blocs : trois fonctions, mesurer_moyenne qui attend 1 seconde puis fait la moyenne de 10 mesures du courant de la batterie, changé de signe, à 0,5 seconde d'intervalle, annoncer qui annonce un nom et un entier aléatoire entre 0 et 255 sur 2 octets à l'intervalle donné, et afficher_ecart qui écrit dans la console un courant et son écart au témoin ; au démarrage, démarrer la jauge de batterie et, sans jauge, afficher BATTERIE et Pas de jauge puis attendre sans fin ; arrêter l'écoute des appareils ; répéter indéfiniment, temoin reçoit la moyenne mesurée, puis annoncer STM32WB55_FAST toutes les 100 ms, rapide reçoit la moyenne, arrêter la diffusion, annoncer STM32WB55_SLOW toutes les 1000 ms, lente reçoit la moyenne, arrêter la diffusion, chaque fois avec l'écart écrit dans la console ; effacer l'écran, afficher le sous-titre T:, ADV R: et ADV L: avec les trois courants arrondis à 1 décimale en mA, actualiser l'écran, attendre 5 secondes et effacer l'écran" />

**Différences avec MicroPython** : le bloc **[Bluetooth] arrêter l'écoute des appareils** allume la radio sans écouter ni annoncer, pour le témoin ; l'annonce est celle des blocs. Voir la [consommation des annonces en MicroPython](../../micropython/activites/consommation.md#battery-ble-mode).

## Consommation de l'écoute et des annonces {#battery-ble-scan-adv}

La même mesure compare le témoin (T), l'écoute (S), pendant laquelle la console écrit les valeurs annoncées par les autres cartes STeaMi, et l'annonce toutes les 150 ms (A). L'écran affiche le nom de la carte et les trois moyennes.

**Matériel** : une carte sur batterie, câble USB débranché. Pour entendre des valeurs pendant l'écoute, une deuxième carte doit annoncer, par exemple avec le programme du [réseau de cartes](#ble-steami-adv).

<Blocs sample="activites/battery-ble-scan-adv" alt="Programme en blocs : deux fonctions, mesurer_moyenne qui attend 2 secondes si stabiliser est vrai, puis fait la moyenne de 10 mesures du courant de la batterie, changé de signe, à 0,5 seconde d'intervalle, en écrivant dans la console chaque nouvelle valeur diffusée pars appareils dont le nom commence par STeaMi, et afficher_ecart qui écrit dans la console un courant et son écart au témoin ; au démarrage, démarrer la jauge de batterie et, sans jauge, afficher BATTERIE et Pas de jauge puis attendre sans fin ; nom_carte reçoit le nom par défaut de la carte, diffuser toutes les 150 ms ; répéter indéfiniment, afficher Mesure en cours, temoin reçoit la moyenne sans stabiliser ; démarrer l'écoute des appareils, scan reçoit la moyenne, arrêter l'écoute des appareils ; valeur_annonce reçoit un entier aléatoire entre 0 et 100, diffuser le nom nom_carte et la valeur valeur_annonce sur 2 octets, annonce reçoit la moyenne, arrêter la diffusion ; chaque fois avec l'écart écrit dans la console ; effacer l'écran, afficher le sous-titre nom_carte, T :, S : et A : avec les trois courants arrondis à 2 décimales en mA, actualiser l'écran, attendre 5 secondes et effacer l'écran" />

**Différences avec MicroPython** : l'écoute enchaîne des fenêtres de 300 ms au lieu d'une seule écoute de 20 s, et la valeur d'une carte s'écrit au plus une fois par mesure. Voir la [consommation de l'écoute et des annonces en MicroPython](../../micropython/activites/consommation.md#battery-ble-scan-adv).

## Voir aussi

- La même activité [en MicroPython](../../micropython/activites/bluetooth.md), avec les [scénarios à plusieurs cartes](../../micropython/activites/scenarios.md), et [en Arduino](../../arduino/activites/bluetooth.md).
- [Annonces et proximité](../communication/radio-bluetooth/annonces-radio.md#bluetooth-entre-cartes) : les blocs Radio, un par un.
- [Pile radio Bluetooth](../../preparer/pile-radio.md) : installer la pile radio de la carte.
