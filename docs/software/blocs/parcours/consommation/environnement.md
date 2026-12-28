---
title: La consommation du capteur de température et d'humidité
sidebar_position: 5
description: 'Le capteur au repos, puis lu sans pause.'
---

<!-- cspell:ignore activites projets -->

# La consommation du capteur de température et d'humidité

Le programme mesure le courant moyen (5 mesures, une toutes les 0,5 s) capteur au repos (OFF), puis en lisant la température (TEMP), l'humidité (HUM) et les deux (T+H), après 2 s de stabilisation. Pendant les séries TEMP, HUM et T+H, le capteur est lu en boucle, sans pause. L'écran affiche les moyennes et les dernières valeurs lues, la console les mêmes chiffres, puis la série recommence ; un tour dure environ 25 s.

La mesure ne vaut que sur batterie, **câble USB débranché**. Envoyer le programme à la carte, débrancher le câble, puis lire l'écran (voir [Consommation électrique](/docs/software/blocs/parcours/consommation)).

![Le capteur est d’abord laissé au repos : c’est le témoin, OFF. Le programme lit ensuite la température en boucle, puis l’humidité, puis les deux. L’écart est la moyenne du cas moins la moyenne du témoin.](/img/diagrams/parcours-consommation-environnement.svg)

**Matériel** : une carte avec sa batterie. Température et humidité viennent de la même puce : le WSEN-HIDS sur une V1a ou une V1b, le BME280 sur une V1c.

<Blocs sample="activites/battery-temp-humidity" alt="Programme en blocs : deux fonctions, attendre qui, pendant ms millisecondes comptées avec l'horloge de la carte, lit en boucle la température dans temp et l'humidité dans hum selon deux indicateurs, et mesurer_moyenne qui attend 2 secondes de lecture puis fait la moyenne de 5 mesures du courant de la batterie, changé de signe, à 0,5 seconde d'intervalle ; au démarrage, démarrer la jauge de batterie et, sans jauge, afficher BATTERIE et Pas de jauge puis attendre sans fin ; temp et hum valent nan ; répéter indéfiniment, repos reçoit la moyenne sans lecture, puis conso_temp avec la température, conso_hum avec l'humidité et conso_both avec les deux, chaque fois précédée d'une attente de 1 seconde et suivie d'une ligne écrite dans la console ; effacer l'écran, dessiner en sous-titre Consommation, OFF, TEMP, HUM et T+H avec les courants arrondis à 1 décimale en mA, puis T: et la température et H: et l'humidité, attendre 5 secondes, effacer l'écran, attendre 1 seconde" />

**Différences avec MicroPython** : le temps se lit avec les blocs de temps de la carte, et les sept lignes de bilan s'écrivent d'un seul bloc **afficher le sous-titre**. La console écrit des nombres arrondis. Voir la [consommation du capteur de température et d'humidité en MicroPython](/docs/software/micropython/parcours/consommation/environnement).
