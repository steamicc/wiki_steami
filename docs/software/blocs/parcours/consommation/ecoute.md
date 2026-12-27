---
title: La consommation de l'écoute et des annonces
sidebar_position: 7
description: "Le courant pendant l'écoute, puis pendant une annonce."
---

<!-- cspell:ignore activites projets -->

# La consommation de l'écoute et des annonces

La jauge de batterie mesure le courant moyen de la carte dans trois cas : la radio au repos (le témoin, T), l'écoute (S), pendant laquelle la console écrit les valeurs annoncées par les autres cartes STeaMi, et une annonce toutes les 150 ms (A). L'écran affiche le nom de la carte et les trois moyennes.

La mesure ne vaut que sur batterie, **câble USB débranché**. Téléverser le programme, débrancher le câble, puis lire l'écran (voir [Consommation électrique](/docs/software/blocs/parcours/consommation)).

![Trois cas. T, le témoin : la carte n’écoute pas et n’annonce rien. S : elle écoute et reçoit les messages des autres cartes. A : elle envoie une annonce toutes les 150 millisecondes. L’écart est la moyenne du cas moins celle du témoin.](/img/diagrams/parcours-consommation-ecoute.svg)

**Matériel** : une carte avec sa batterie et la [pile radio](/docs/software/preparer/pile-radio). Pour entendre des valeurs pendant l'écoute, une deuxième carte doit annoncer, par exemple avec le programme [Réseau de cartes qui partagent leur distance](/docs/software/blocs/projets/plusieurs/ble-steami-adv).

<Blocs sample="activites/battery-ble-scan-adv" alt="Programme en blocs : deux fonctions, mesurer_moyenne qui attend 2 secondes si stabiliser est vrai, puis fait la moyenne de 10 mesures du courant de la batterie, changé de signe, à 0,5 seconde d'intervalle, en écrivant dans la console chaque nouvelle valeur diffusée pars appareils dont le nom commence par STeaMi, et afficher_ecart qui écrit dans la console un courant et son écart au témoin ; au démarrage, démarrer la jauge de batterie et, sans jauge, afficher BATTERIE et Pas de jauge puis attendre sans fin ; nom_carte reçoit le nom par défaut de la carte, diffuser toutes les 150 ms ; répéter indéfiniment, afficher Mesure en cours, temoin reçoit la moyenne sans stabiliser ; démarrer l'écoute des appareils, scan reçoit la moyenne, arrêter l'écoute des appareils ; valeur_annonce reçoit un entier aléatoire entre 0 et 100, diffuser le nom nom_carte et la valeur valeur_annonce sur 2 octets, annonce reçoit la moyenne, arrêter la diffusion ; chaque fois avec l'écart écrit dans la console ; effacer l'écran, afficher le sous-titre nom_carte, T :, S : et A : avec les trois courants arrondis à 2 décimales en mA, actualiser l'écran, attendre 5 secondes et effacer l'écran" />

**Différences avec MicroPython** : l'écoute enchaîne des fenêtres de 300 ms au lieu d'une seule écoute de 20 s, et la valeur d'une carte s'écrit au plus une fois par mesure. Voir la [consommation de l'écoute et des annonces en MicroPython](/docs/software/micropython/parcours/consommation/ecoute).
