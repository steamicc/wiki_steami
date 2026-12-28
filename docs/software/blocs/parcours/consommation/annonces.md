---
title: La consommation des annonces Bluetooth
sidebar_position: 6
description: 'Une annonce toutes les 100 ms, puis toutes les secondes.'
---

<!-- cspell:ignore activites projets -->

# La consommation des annonces Bluetooth

La jauge de batterie mesure le courant moyen de la carte dans trois cas : la radio allumée sans annonce (le témoin, T), une annonce rapide toutes les 100 ms (ADV R) et une annonce lente toutes les secondes (ADV L). L'écran affiche les trois moyennes, la console les écarts au témoin, puis la série recommence 5 s plus tard.

La mesure ne vaut que sur batterie, **câble USB débranché**. Envoyer le programme à la carte, débrancher le câble, puis lire l'écran (voir [Consommation électrique](/docs/software/blocs/parcours/consommation)).

![Trois lignes de temps de deux secondes. Témoin : la radio est allumée, sans annonce. Annonce rapide : une annonce toutes les 100 millisecondes. Annonce lente : une annonce par seconde, soit dix fois moins. L’écart est la moyenne du cas moins celle du témoin.](/img/diagrams/parcours-consommation-annonces.svg)

**Matériel** : une carte avec sa batterie et la [pile radio](/docs/software/preparer/pile-radio).

<Blocs sample="activites/battery-ble-mode" alt="Programme en blocs : trois fonctions, mesurer_moyenne qui attend 1 seconde puis fait la moyenne de 10 mesures du courant de la batterie, changé de signe, à 0,5 seconde d'intervalle, annoncer qui annonce un nom et un entier aléatoire entre 0 et 255 à l'intervalle donné, et afficher_ecart qui écrit dans la console un courant et son écart au témoin ; au démarrage, démarrer la jauge de batterie et, sans jauge, afficher BATTERIE et Pas de jauge puis attendre sans fin ; arrêter l'écoute des appareils ; répéter indéfiniment, temoin reçoit la moyenne mesurée, puis annoncer STM32WB55_FAST toutes les 100 ms, rapide reçoit la moyenne, arrêter la diffusion, annoncer STM32WB55_SLOW toutes les 1000 ms, lente reçoit la moyenne, arrêter la diffusion, chaque fois avec l'écart écrit dans la console ; effacer l'écran, afficher le sous-titre T:, ADV R: et ADV L: avec les trois courants arrondis à 1 décimale en mA, attendre 5 secondes et effacer l'écran" />

**Différences avec MicroPython** : pour le témoin, le programme commence par arrêter l'écoute, avec <Selon vittascience="[Bluetooth] arrêter l'écoute des appareils" makecode="écouter la radio" /> : la radio s'allume sans écouter ni annoncer. L'annonce est celle des blocs. Voir la [consommation des annonces en MicroPython](/docs/software/micropython/parcours/consommation/annonces).
