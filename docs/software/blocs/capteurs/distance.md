---
title: Distance
sidebar_position: 3
description: Mesurer une distance et détecter un objet proche avec le capteur de temps de vol de la carte STeaMi, en blocs.
---

# Distance : capteur de temps de vol

Le capteur envoie une lumière infrarouge invisible et mesure le temps qu'elle met à revenir : il donne la distance de l'objet qui lui fait face, jusqu'à environ 4 m.

| Bloc (Capteurs › STeaMi)    | Ce qu'il donne                                 |
| --------------------------- | ---------------------------------------------- |
| **distance (mm / cm / m)**  | la distance, dans l'unité choisie              |
| **proximité (0 à 255)**     | une valeur qui grandit quand l'objet approche  |
| **objet à moins de … mm ?** | vrai quand un objet est plus près que le seuil |

## Mesurer la distance

<Blocs sample="distance/mesure" alt="Programme en blocs : répéter indéfiniment effacer l'écran, dessiner le titre Distance, dessiner la valeur distance en mm, actualiser l'écran, écrire la distance dans la console, attendre 200 millisecondes" />

Avec un objet devant le capteur :

![Écran rond de 240 pixels d'une V1c : Distance en titre, 128 mm au centre](/img/software/blocs/distance-mesure-v1c.png)

La console écrit une mesure tous les cinquièmes de seconde, à quelques millimètres près :

```text
159
160
161
```

Quand aucun objet n'est à portée, la mesure n'est pas valable : le bloc **distance** renvoie alors -1.

## Mesurer la proximité

Ce programme allume la LED rouge quand un objet passe à moins de 10 cm :

<Blocs sample="distance/proximite" alt="Programme en blocs : répéter indéfiniment, si objet à moins de 100 mm, allumer la LED rouge, sinon éteindre la LED rouge, attendre 100 millisecondes" />

## Avec le pilote VL53L1X

Les blocs passent par la couche `steami`, qui choisit le composant de la carte. Le pilote VL53L1X donne accès à ce qu'elle ne propose pas, comme le statut de chaque mesure, le compteur de passages. Il n'a pas de bloc : il se programme en MicroPython, voir [Avec le pilote VL53L1X](../../micropython/capteurs/distance.md#avec-le-pilote-vl53l1x).

## Voir aussi

- La même page [en MicroPython](../../micropython/capteurs/distance.md) et [en Arduino](../../arduino/capteurs/distance.md).
- [Distance en MicroPython](../../micropython/capteurs/distance.md) : la portée, les mesures non valables et le pilote VL53L1X.
