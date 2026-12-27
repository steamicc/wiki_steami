---
title: La consommation de l'écran
sidebar_position: 4
description: 'Un écran noir, un texte, puis un écran blanc.'
---

<!-- cspell:ignore activites projets -->

# La consommation de l'écran

Le programme mesure le courant moyen avec l'écran vide (noir), avec un texte, puis tout blanc (10 mesures chacune, une par seconde, après 2 s de stabilisation). L'écran reste allumé dans les trois cas. La console écrit chaque moyenne, l'écran affiche les trois, puis la série recommence 15 s plus tard.

La mesure ne vaut que sur batterie, **câble USB débranché**. Téléverser le programme, débrancher le câble, puis lire l'écran (voir [Consommation électrique](/docs/software/blocs/parcours/consommation)).

![Le programme mesure le courant avec un écran vide, tout noir, puis avec un texte, puis tout blanc. Sur les cartes V1a et V1b, un pixel noir est éteint. Sur la V1c, un rétroéclairage éclaire tout l’écran : la couleur change peu la consommation.](/img/diagrams/parcours-consommation-ecran.svg)

**Matériel** : une carte avec sa batterie. Sur l'écran OLED de la V1a et de la V1b, un pixel noir est éteint : l'écart entre vide et blanc est net. Sur l'écran rétroéclairé de la V1c, la couleur change peu la consommation.

<Blocs sample="activites/battery-screen" alt="Programme en blocs : une fonction mesurer_moyenne qui attend 2 secondes, puis fait la moyenne de 10 mesures du courant de la batterie, changé de signe, à 1 seconde d'intervalle ; au démarrage, démarrer la jauge de batterie et, sans jauge, afficher BATTERIE et Pas de jauge puis attendre sans fin ; répéter indéfiniment, effacer et actualiser l'écran, vide reçoit la moyenne et la console l'écrit, effacer l'écran, dessiner le texte Consommation: à un point fixe, actualiser l'écran, texte reçoit la moyenne et la console l'écrit, effacer l'écran en blanc, actualiser l'écran, plein reçoit la moyenne et la console l'écrit ; effacer l'écran, dessiner en sous-titre Moyennes:, pour 10 mesures, Vide, Texte et Plein avec les courants arrondis à 1 décimale en mA, actualiser l'écran, attendre 15 secondes" />

**Différences avec MicroPython** : le texte de la deuxième mesure est posé en un point fixe au lieu du centre, donc il n'est pas centré sur l'écran de la V1c. Les cinq lignes de bilan s'écrivent d'un seul bloc **sous-titre**. Voir la [consommation de l'écran en MicroPython](/docs/software/micropython/parcours/consommation/ecran).
