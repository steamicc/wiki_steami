---
title: La consommation des LED
sidebar_position: 1
description: 'Le courant de chaque couleur.'
---

<!-- cspell:ignore activites projets -->

# La consommation des LED

Le programme mesure le courant moyen (10 mesures, une par seconde) LED éteintes, après 1 s de stabilisation, puis, après 2 s de stabilisation, avec la LED rouge, verte, bleue, les paires et les trois ensemble. L'écran affiche les 8 moyennes, la console les écarts au témoin, puis la série recommence 10 s plus tard.

La mesure ne vaut que sur batterie, **câble USB débranché**. Envoyer le programme à la carte, débrancher le câble, puis lire l'écran (voir [Consommation électrique](/docs/software/blocs/parcours/consommation)).

![Le programme mesure d’abord le courant avec les trois LED éteintes : c’est le témoin. Il allume ensuite la rouge, la verte, la bleue, puis les paires, puis les trois. L’écart est la moyenne du cas moins la moyenne du témoin.](/img/diagrams/parcours-consommation-leds.svg)

**Matériel** : une carte avec sa batterie.

<Blocs sample="activites/battery-led" alt="Programme en blocs : quatre fonctions, allumer qui allume ou éteint la LED rouge, la verte et la bleue selon trois indicateurs, mesurer_moyenne qui fait la moyenne de 10 mesures du courant de la batterie, changé de signe, à 1 seconde d'intervalle, mesurer_leds qui allume les LED choisies, attend 2 secondes, mesure la moyenne et éteint tout, et afficher_ecart qui écrit dans la console un courant et son écart au témoin ; au démarrage, démarrer la jauge de batterie et, sans jauge, afficher BATTERIE et Pas de jauge puis attendre sans fin ; répéter indéfiniment, effacer l'écran, attendre 1 seconde, temoin reçoit la moyenne, puis rouge, verte, bleue, rv, rb, vb et toutes reçoivent la mesure avec les LED correspondantes ; effacer l'écran, dessiner en sous-titre les 8 lignes T, R, V, B, R+V, R+B, V+B et RVB avec les courants arrondis à 1 décimale en mA, écrire les résultats dans la console, attendre 10 secondes" />

**Différences avec MicroPython** : les huit lignes de bilan s'écrivent d'un seul bloc **afficher le sous-titre** ; les LED se règlent par trois tests, sans boucle sur des couples couleur et indicateur ; la console écrit des nombres arrondis. Voir la [consommation des LED en MicroPython](/docs/software/micropython/parcours/consommation/leds).

<Vittascience>

Il n'y a pas de bloc pour remettre les LED à zéro à l'arrêt : après une interruption en plein essai, une LED peut rester allumée.

</Vittascience>
