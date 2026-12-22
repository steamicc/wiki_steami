---
title: Comparer la carte à un thermomètre Xiaomi
sidebar_position: 5
description: "La température et l'humidité de la carte face à une référence."
---

<!-- cspell:ignore pvvx rssi xiaomi thermo hygromètre BTHome -->

# Comparer la carte à un thermomètre Xiaomi

Ce programme sert à **contrôler les capteurs de la carte**. Il compare sa température et son humidité à celles d'un thermo-hygromètre Xiaomi **LYWSD03MMC** posé à côté d'elle, qui diffuse ses mesures dans ses annonces Bluetooth. Une photo de l'écran suffit pour garder la trace de la comparaison.

**Matériel** : une carte avec sa [pile radio](/docs/software/preparer/pile-radio), et un LYWSD03MMC avec le micrologiciel [pvvx](https://github.com/pvvx/ATC_MiThermometer), au format « custom », « atc1441 » ou BTHome v2 non chiffré. Le micrologiciel d'origine chiffre ses données : le programme le signale, mais ne peut pas les lire.

Laisser les deux appareils côte à côte une dizaine de minutes avant de comparer : la carte chauffe en fonctionnant, et les deux capteurs ne réagissent pas à la même vitesse.

**À l'écran**, de haut en bas :

| Ligne     | Contenu                                                                 |
| --------- | ----------------------------------------------------------------------- |
| `Carte`   | température et humidité mesurées par la carte                           |
| nom       | température et humidité reçues du thermomètre                           |
| `HR à Tc` | humidité qu'aurait l'air de référence à la température de la carte      |
| `Ecart`   | carte moins référence, pour la température puis pour l'humidité         |
| en bas    | force du signal (RSSI) et âge de la dernière annonce reçue, en secondes |

`--` marque une mesure absente.

```python file=.external/micropython-steami-sample/examples/ble/reference-xiaomi/main.py

```

**Dossier** : <LienSample id="ble/reference-xiaomi" />.

La ligne `HR à Tc` évite un piège. La carte est un peu plus chaude que l'air de la pièce, et l'humidité relative d'un même air baisse quand il se réchauffe. Comparer directement les deux humidités mélangerait l'erreur du capteur et cet échauffement : le programme ramène donc l'humidité de la référence à la température de la carte, avec la formule de Magnus.

La console reçoit aussi une ligne CSV à intervalles réguliers, à garder pour tracer la comparaison. Le thermomètre a lui-même sa propre erreur : il sert à repérer un décalage, pas à étalonner la carte. Pour la corriger, voir [Calibrer la température](/docs/software/micropython/parcours/calibrer/temperature).

**En Arduino** : [Comparer la carte à un thermomètre Xiaomi](/docs/software/arduino/explorer/radio/programmes/reference).
