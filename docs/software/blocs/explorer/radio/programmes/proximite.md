---
title: Détecteur de proximité
sidebar_position: 2
description: 'Une jauge monte quand une carte balise se rapproche.'
---

<!-- cspell:ignore activites projets -->

# Détecteur de proximité

![Un personnage à antenne avance pas à pas vers un autre, dont le tableau montre des barres de plus en plus hautes](/img/software/explorer/radio-proximite-banniere.webp)

Ce programme estime si une carte est proche ou loin d'une autre, d'après la force du signal Bluetooth.

Deux cartes font tourner le même programme. Pendant le compte à rebours de 10 secondes du démarrage, tenir le bouton **HAUT** fait de la carte la balise `Beacon_M1`. Sinon, elle devient le scanner : elle écoute la balise, fait la moyenne des deux dernières forces de signal et l'affiche en jauge de proximité, de 0 à 100 %. Plus la balise est proche, plus la jauge monte.

**Matériel** : deux cartes.

<Blocs sample="activites/ble-rssi-proximity" alt="Programme en blocs : trois fonctions, rssi_vers_proximite qui ramène la force du signal entre -90 et -30 dBm à un pourcentage, couleur_proximite qui renvoie rouge au-dessus de 70, gris clair au-dessus de 40, sinon gris, et moyenne_rssi qui fait la moyenne des 2 dernières mesures ; au démarrage, NOM_BALISE vaut Beacon_M1 ; compter avec reste de 10 à 1 : effacer l'écran, afficher le titre CHOIX MODE et le sous-titre HAUT : BALISE, sinon : SCANNER et le temps restant, attendre 1000 millisecondes, et si le bouton Haut est appuyé, est_balise reçoit vrai et quitter la boucle ; afficher MODE BALISE ou MODE SCANNER ; si est_balise, diffuser toutes les 50 ms, diffuser le nom NOM_BALISE, puis répéter tant que vrai l'écran BALISE ; sinon, démarrer l'écoute des appareils, puis répéter tant que vrai : si nouvelle diffusion de NOM_BALISE reçue, rssi reçoit la puissance du signal de NOM_BALISE, rssi_courant sa moyenne, écrire les deux dans la console, et toutes les 3 réceptions, afficher le titre PROXIMITÉ, une jauge de 0 à 100 de la couleur de la proximité, la valeur en dBm et le pourcentage ; attendre 50 millisecondes" />

## Essayer

[![Tout près de la balise, −30 dBm et une jauge rouge à 100 % ; entre les deux, −60 dBm et 50 % ; loin, −90 dBm et une jauge vide](/img/diagrams/radio-proximite.svg)](pathname:///img/diagrams/radio-proximite.svg)

1. Lancer le programme sur la première carte : l'écran affiche « CHOIX MODE » et le compte à rebours. Tenir le bouton HAUT au moins une seconde, car il n'est lu qu'une fois par seconde : la carte affiche « MODE BALISE », puis « BALISE ».
2. Lancer le même programme sur la deuxième carte sans toucher aux boutons : après 10 s, elle affiche « MODE SCANNER », puis « PROXIMITÉ » dès qu'elle entend la balise. Sans balise, elle reste sur « MODE SCANNER ».
3. Rapprocher les deux cartes : la jauge monte, et devient rouge au-dessus de 70 %. La console écrit chaque force de signal et sa moyenne.
4. Éloigner les cartes : la jauge descend.
5. Passer une main entre les deux cartes sans les bouger : le signal peut baisser, alors que la distance n'a pas changé.

## Comment ça marche

La force du signal va de -90 dBm, loin (0 %), à -30 dBm, tout près (100 %). Elle varie beaucoup : un corps ou un mur entre les deux cartes la fait aussi baisser.

**Différences avec MicroPython** : la balise annonce sans arrêt ; le scanner écoute sans arrêt et regarde toutes les 50 ms si une annonce de la balise est arrivée, au lieu de compter chaque annonce. **En MicroPython** : [Détecteur de proximité](/docs/software/micropython/explorer/radio/programmes/proximite).
