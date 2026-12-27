---
title: La consommation des annonces Bluetooth
sidebar_position: 6
description: 'Une annonce toutes les 100 ms, puis toutes les secondes.'
---

<!-- cspell:ignore activites projets -->

# La consommation des annonces Bluetooth

Le programme mesure en boucle le courant moyen (10 mesures, une toutes les 0,5 s, après 1 s de stabilisation) dans trois cas : T, le témoin, radio allumée mais sans annonce ; ADV R, une annonce Bluetooth rapide, toutes les 100 ms, sous le nom `STM32WB55_FAST` ; ADV L, une annonce lente, toutes les secondes, sous le nom `STM32WB55_SLOW`. Chaque annonce, non connectable, porte une valeur aléatoire (0 à 255) en donnée fabricant, sur 2 octets petit-boutistes sans identifiant de fabricant.

La mesure ne vaut que sur batterie, **câble USB débranché**. Installer le programme sur la carte, la redémarrer, débrancher le câble, puis lire l'écran (voir [Consommation électrique](/docs/software/micropython/parcours/consommation)).

![Trois lignes de temps de deux secondes. Témoin : la radio est allumée, sans annonce. Annonce rapide : une annonce toutes les 100 millisecondes. Annonce lente : une annonce par seconde, soit dix fois moins. L’écart est la moyenne du cas moins celle du témoin.](/img/diagrams/parcours-consommation-annonces.svg)

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c, et la pile radio (voir [Programmes Bluetooth](/docs/software/micropython/explorer/radio/programmes)).

**Ce qu'on observe** : l'écran affiche les trois moyennes, puis la série recommence 5 s plus tard. Les annonces tournent pendant les mesures et s'arrêtent à la fin de chaque série : chaque mesure commence sans l'annonce précédente.

```python file=.external/micropython-steami-sample/examples/activites/battery-ble-mode/main.py

```

**Dossier** : <LienSample id="activites/battery-ble-mode" />.

**En Arduino** : [La consommation des annonces Bluetooth](/docs/software/arduino/parcours/consommation/annonces).
