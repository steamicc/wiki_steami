---
title: À plusieurs cartes
sidebar_position: 6
description: 'Des projets en blocs où plusieurs cartes STeaMi se parlent par Bluetooth.'
---

<!-- cspell:ignore activites projets rssi aioble thermo -->

# À plusieurs cartes

Plusieurs cartes partagent leur distance par Bluetooth. Les annonces ont le même format dans les trois langages : une carte programmée en blocs entend une carte programmée en MicroPython ou en Arduino. Chaque carte a besoin de sa pile radio (voir [La pile radio](../explorer/radio/index.md#la-pile-radio)). Le programme téléversé reste sur la carte et repart à chaque démarrage, sur batterie aussi (voir [Ce que fait Téléverser](../outils/fonctionnement.md#ce-que-fait-téléverser)).

## Réseau de cartes qui partagent leur distance {#ble-steami-adv}

Chaque carte mesure une distance avec son capteur, l'annonce sous son nom Bluetooth et écoute les autres cartes STeaMi. L'écran montre sa propre distance et celles des 4 cartes au signal le plus fort. La console écrit chaque distance reçue, en mm.

**Matériel** : au moins deux cartes, avec le même programme.

<Blocs sample="activites/ble-steami-adv" alt="Programme en blocs : une fonction centrer_x qui renvoie l'abscisse d'un texte centré ; au démarrage, nom_carte reçoit le nom par défaut de la carte, écrit dans la console, diffuser toutes les 150 ms, démarrer l'écoute des appareils ; répéter indéfiniment, distance_locale reçoit la distance en mm, diffuser le nom nom_carte et la valeur distance_locale sur 2 octets, cartes reçoit les appareils dont le nom commence par STeaMi ; pour chaque nom de cartes, si nouvelle diffusion de nom reçue et valeur diffusée par nom non nulle, écrire dans la console Reçu de, le nom, la valeur et mm ; lignes reçoit, pour les 4 premières cartes qui ont une valeur, les 4 derniers caractères du nom et la distance ; effacer l'écran, écrire nom_carte en haut, Moi : et distance_locale, puis chaque ligne, actualiser l'écran, attendre 200 millisecondes" />

Chaque carte annonce et écoute à la fois : la radio alterne les deux d'elle-même, et une distance met jusqu'à 0,6 s environ pour arriver. Une carte muette depuis 3 s disparaît de l'écran.

**Différences avec MicroPython** : une seule boucle, toutes les 200 ms, lit le capteur, met à jour l'annonce et redessine l'écran ; l'écran garde les cartes au signal le plus fort plutôt que les dernières entendues. Voir le [réseau de cartes en MicroPython](../../micropython/projets/plusieurs.md#ble-steami-adv).

## Voir aussi

- La même page [en MicroPython](../../micropython/projets/plusieurs.md) et [en Arduino](../../arduino/projets/plusieurs.md).
