---
title: La consommation de l'écoute et des annonces
sidebar_position: 7
description: "Le courant pendant l'écoute, puis pendant une annonce."
---

<!-- cspell:ignore activites projets -->

# La consommation de l'écoute et des annonces

Le programme mesure en boucle le courant moyen (10 mesures, une toutes les 0,5 s) dans trois cas : T, le témoin, sans scan ni annonce ; S, une écoute (scan actif), qui écrit sur la console la valeur reçue des autres cartes `STeaMi-xxxx` ; A, une annonce non connectable, toutes les 150 ms, qui envoie une valeur aléatoire de 0 à 100. S et A commencent par 2 s de stabilisation. L'annonce porte le nom complet de la carte, `STeaMi-` suivi des 2 derniers octets de son adresse, puis une donnée fabricant de 2 octets.

La mesure ne vaut que sur batterie, **câble USB débranché**. Installer le programme sur la carte, la redémarrer, débrancher le câble, puis lire l'écran (voir [Consommation électrique](/docs/software/micropython/parcours/consommation)).

![Trois cas. T, le témoin : la carte n’écoute pas et n’annonce rien. S : elle écoute et reçoit les messages des autres cartes. A : elle envoie une annonce toutes les 150 millisecondes. L’écart est la moyenne du cas moins celle du témoin.](/img/diagrams/parcours-consommation-ecoute.svg)

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c, et la pile radio (voir [Programmes Bluetooth](/docs/software/micropython/explorer/radio/programmes)). Pour que l'écoute reçoive quelque chose, d'autres cartes qui font tourner cette activité, en MicroPython ou en Arduino.

**Ce qu'on observe** : l'écran affiche le nom de la carte et les trois moyennes, puis la série recommence 5 s plus tard. L'écoute et l'annonce tournent pendant les mesures et s'arrêtent à la fin de la série : S et A sont bien prises pendant l'écoute et pendant l'annonce.

```python file=.external/micropython-steami-sample/examples/activites/battery-ble-scan-adv/main.py

```

**Dossier** : <LienSample id="activites/battery-ble-scan-adv" />.

**En Arduino** : [La consommation de l'écoute et des annonces](/docs/software/arduino/parcours/consommation/ecoute).
