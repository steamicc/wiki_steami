---
title: Réseau de cartes qui partagent leur distance
sidebar_position: 6
description: 'Chaque carte annonce sa mesure et affiche celles des autres.'
---

<!-- cspell:ignore activites projets -->

# Réseau de cartes qui partagent leur distance

Chaque carte mesure une distance avec son capteur, l'annonce sous son nom Bluetooth et écoute les autres cartes STeaMi. L'écran montre sa propre distance et celles des 4 cartes au signal le plus fort. La console écrit chaque distance reçue, en mm.

**Matériel** : au moins deux cartes, avec le même programme et la [pile radio](/docs/software/preparer/pile-radio) sur chacune.

<Blocs sample="activites/ble-steami-adv" alt="Programme en blocs : une fonction centrer_x qui renvoie l'abscisse d'un texte centré ; au démarrage, nom_carte reçoit le nom par défaut de la carte, écrit dans la console, diffuser toutes les 150 ms, démarrer l'écoute des appareils ; répéter indéfiniment, distance_locale reçoit la distance en mm, diffuser le nom nom_carte et la valeur distance_locale sur 2 octets, cartes reçoit les appareils dont le nom commence par STeaMi ; pour chaque nom de cartes, si nouvelle diffusion de nom reçue et valeur diffusée par nom non nulle, écrire dans la console Reçu de, le nom, la valeur et mm ; lignes reçoit, pour les 4 premières cartes qui ont une valeur, les 4 derniers caractères du nom et la distance ; effacer l'écran, écrire nom_carte en haut, Moi : et distance_locale, puis chaque ligne, actualiser l'écran, attendre 200 millisecondes" />

Chaque carte annonce et écoute à la fois : la radio alterne les deux d'elle-même, et une distance met quelques cycles au plus, de 0,2 à 0,7 s chacun, pour arriver. Une carte muette depuis 3 s disparaît de l'écran.

**Différences avec MicroPython** : une seule boucle, toutes les 200 ms, lit le capteur, met à jour l'annonce et redessine l'écran ; l'écran garde les cartes au signal le plus fort plutôt que les dernières entendues. Voir le [réseau de cartes en MicroPython](/docs/software/micropython/projets/plusieurs/ble-steami-adv).

**Pour comprendre** : [Mesurer la distance](/docs/software/blocs/explorer/distance/mesurer) et [Annonces et proximité](/docs/software/blocs/explorer/radio/annonces-radio).
