---
title: Ajouter un thermomètre Bluetooth
sidebar_label: Thermomètre Bluetooth
sidebar_position: 2
description: 'Essayer dans le simulateur de STeaMi Python un programme qui écoute un thermomètre Xiaomi, avec un thermomètre virtuel dont on règle la température.'
---

# Ajouter un thermomètre Bluetooth

Certains programmes écoutent un appareil du commerce. Le simulateur a un thermomètre Xiaomi virtuel, qui annonce ses mesures en Bluetooth comme le vrai.

1. Ouvrir l'exemple [Relevé de thermomètres Xiaomi](https://python.steami.cc/?exemple=activites/ble-thermometer-scanner) : son aperçu suffit, sans créer de projet.
2. Dans l'onglet **Voisins**, sous la carte dessinée, cliquer sur **+ Ajouter**, puis sur **Thermomètre Xiaomi**. Le menu met en premier l'appareil utile au programme.
3. Cliquer sur **Essayer**. Au bout de quelques secondes, l'écran affiche la température du thermomètre.
4. Faire glisser **Température** dans les réglages du thermomètre : la courbe suit. Le thermomètre annonce ses mesures toutes les 2,5 secondes : le changement n'est pas immédiat.
5. Ajouter un second thermomètre. Le **Nom** de chacun, `ATC_` et la fin de son adresse, dit lequel on règle.

![Le simulateur : l'écran de la carte trace la température du thermomètre ATC_, montée de 21 à 30 °C ; dessous, l'onglet Voisins montre le Thermomètre Xiaomi avec sa distance, son nom et les curseurs Température, Humidité et Pile](/img/software/steami-python/simulateur-xiaomi.webp)

Le vrai thermomètre demande une préparation avant de parler à la carte : voir [Relevé de thermomètres Xiaomi](/docs/software/micropython/explorer/radio/programmes/thermometres).
