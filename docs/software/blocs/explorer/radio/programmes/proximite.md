---
title: Détecteur de proximité
sidebar_position: 2
description: 'Une jauge monte quand une carte balise se rapproche.'
---

<!-- cspell:ignore activites projets -->

# Détecteur de proximité

Ce programme estime si une carte est proche ou loin d'une autre, d'après la force du signal Bluetooth.

Deux cartes font tourner le même programme. Pendant le compte à rebours de 10 secondes du démarrage, tenir le bouton **HAUT** fait de la carte la balise `Beacon_M1`. Sinon, elle devient le scanner : elle écoute la balise, fait la moyenne des deux dernières forces de signal et l'affiche en jauge de proximité, de 0 à 100 %. Plus la balise est proche, plus la jauge monte.

**Matériel** : deux cartes.

<Blocs sample="activites/ble-rssi-proximity" alt="Programme en blocs : trois fonctions, rssi_vers_proximite qui ramène la force du signal entre -90 et -30 dBm à un pourcentage, couleur_proximite qui renvoie rouge au-dessus de 70, gris clair au-dessus de 40, sinon gris, et moyenne_rssi qui fait la moyenne des 2 dernières mesures ; au démarrage, NOM_BALISE vaut Beacon_M1 ; compter avec reste de 10 à 1 : effacer l'écran, afficher le titre CHOIX MODE et le sous-titre HAUT : BALISE, sinon : SCANNER et le temps restant, attendre 1000 millisecondes, et si le bouton Haut est appuyé, est_balise reçoit vrai et quitter la boucle ; afficher MODE BALISE ou MODE SCANNER ; si est_balise, diffuser toutes les 50 ms, diffuser le nom NOM_BALISE, puis répéter tant que vrai l'écran BALISE ; sinon, démarrer l'écoute des appareils, puis répéter tant que vrai : si nouvelle diffusion de NOM_BALISE reçue, rssi reçoit la puissance du signal de NOM_BALISE, rssi_courant sa moyenne, écrire les deux dans la console, et toutes les 3 réceptions, afficher le titre PROXIMITÉ, une jauge de 0 à 100 de la couleur de la proximité, la valeur en dBm et le pourcentage ; attendre 50 millisecondes" />

La force du signal va de -90 dBm, loin (0 %), à -30 dBm, tout près (100 %). Elle varie beaucoup : une main, un corps ou un mur entre les deux cartes la fait aussi baisser.

**Différences avec MicroPython** : la balise annonce sans arrêt ; le scanner écoute sans arrêt et regarde toutes les 50 ms si une annonce de la balise est arrivée, au lieu de compter chaque annonce. **En MicroPython** : [Détecteur de proximité](/docs/software/micropython/explorer/radio/programmes/proximite).
