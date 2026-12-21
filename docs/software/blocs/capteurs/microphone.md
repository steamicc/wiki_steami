---
title: Microphone
sidebar_position: 7
description: Mesurer le niveau sonore et la fréquence dominante avec le microphone de la carte STeaMi, en blocs.
---

# Microphone

| Bloc (Capteurs › STeaMi)                                                                                | Ce qu'il donne                                                                                          |
| ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| **[IMP34DT05] niveau sonore (dB)**                                                                      | une estimation du niveau sonore, en dB SPL ; autres choix : niveau numérique (dBFS), amplitude maximale |
| **[IMP34DT05] son plus fort que … dB**                                                                  | vrai quand le niveau dépasse le seuil                                                                   |
| **[IMP34DT05] fréquence du son (Hz) à partir de … dB**                                                  | la fréquence la plus présente dans le son, ou `nan` quand le son est plus faible que le seuil           |
| **[IMP34DT05] mesurer le niveau sur … ms**                                                              | règle la fenêtre, décrite plus bas                                                                      |
| **[IMP34DT05] nouvelle mesure disponible**                                                              | vrai quand un niveau a été mesuré depuis la dernière lecture                                            |
| **[IMP34DT05] liste de … échantillons**, **tampon de … échantillons**, **lire les échantillons dans …** | les échantillons du son, décrits plus bas                                                               |

## Le niveau sonore

<Blocs sample="microphone/niveau" alt="Programme en blocs : répéter indéfiniment effacer l'écran, afficher le titre Son, afficher la valeur arrondie du niveau sonore en dB, actualiser l'écran, écrire le niveau sonore dans la console, attendre 500 millisecondes" />

Dans une pièce calme, avec un ordinateur qui tourne à côté :

![Écran rond de 240 pixels d'une V1c : Son en titre, 62 dB au centre](/img/software/blocs/microphone-niveau-v1c.webp)

### Ce que vaut l'estimation

Le niveau est une estimation, pas la mesure d'un sonomètre. Il va d'environ 30 dB SPL, le bruit propre du microphone, à 100 dB SPL, où le signal sature. La sensibilité varie d'un microphone à l'autre, et le niveau n'est pas pondéré comme les dB(A) d'un sonomètre : un son grave lit plus fort. Il sert à comparer deux sons ou à réagir quand le bruit monte. Le détail est dans [Ce que vaut l'estimation](../../micropython/capteurs/microphone.md#ce-que-vaut-lestimation).

### La fenêtre

Le niveau est calculé sur une courte durée de son, la fenêtre : 100 ms par défaut. Le bloc **[IMP34DT05] mesurer le niveau sur … ms** la règle, de 1 à 4000 ms ; la raccourcir aide à attraper un claquement de mains. Voir [La fenêtre](../../micropython/capteurs/microphone.md#la-fenêtre).

### Le volume

Le volume, un gain numérique, n'a pas de bloc : les blocs gardent le volume par défaut. Le baisser repousse la saturation dans un lieu très bruyant : voir [Le volume](../../micropython/capteurs/microphone.md#le-volume).

### Le décalage et la calibration

Une calibration enregistrée dans la carte, d'après un sonomètre, corrige le niveau sans rien faire : les blocs l'appliquent comme les programmes MicroPython. Voir [Le décalage et la calibration](../../micropython/capteurs/microphone.md#le-décalage-et-la-calibration).

## Afficher le niveau sur l'écran

Le programme ci-dessus affiche déjà le niveau. Pour une jauge, remplacer **[Écran] afficher la valeur** par **[Écran] afficher la jauge**, avec min 30 et max 100, la plage de lecture : voir [Jauge](../ecran/widgets/jauge.md).

## La fréquence dominante

<Blocs sample="microphone/frequence" alt="Programme en blocs : répéter indéfiniment, écrire la fréquence du son à partir de 50 dB dans la console, attendre 1 seconde" />

Avec un son pur de 1000 Hz joué par le haut-parleur d'un ordinateur posé à côté, la console écrit :

```text
999.998
1000.07216
1000.2369
```

Quand le son est plus faible que le seuil, ici 50 dB, le bloc renvoie `nan` : il n'y a pas de fréquence à lire.

## Les échantillons

Les échantillons du son forment une suite de nombres qui suit la pression de l'air, de -32768 à 32767, 16 000 par seconde. **[IMP34DT05] liste de … échantillons** enregistre le son et renvoie la liste. Pour lire sans cesse, **[IMP34DT05] tampon de … échantillons** crée un tableau (1600 échantillons font 100 ms), que **[IMP34DT05] lire les échantillons dans …** remplit. Voir [Les échantillons](../../micropython/capteurs/microphone.md#les-échantillons) en MicroPython.

## La mémoire et l'arrêt

Le microphone prend environ 6 900 octets de mémoire vive, et l'image de l'écran demande un grand bloc d'un seul tenant. Dans un programme qui utilise les deux, l'écran doit être créé avant le microphone. C'est le cas dans le MicroPython produit par le programme du [niveau sonore](#le-niveau-sonore) : `Screen()` et `begin()` viennent avant `Microphone()`. Voir [La mémoire et l'arrêt](../../micropython/capteurs/microphone.md#la-mémoire-et-larrêt).

## Avec le pilote IMP34DT05

Les blocs passent par la couche `steami`, qui choisit le composant de la carte. Le pilote IMP34DT05 donne accès à ce qu'elle ne propose pas, comme les échantillons bruts et la détection de claquements. Il n'a pas de bloc : il se programme en MicroPython, voir [Avec le pilote IMP34DT05](../../micropython/capteurs/microphone.md#avec-le-pilote-imp34dt05).

## Voir aussi

- La même page [en MicroPython](../../micropython/capteurs/microphone.md) et [en Arduino](../../arduino/capteurs/microphone.md).
- [Microphone en MicroPython](../../micropython/capteurs/microphone.md) : ce que vaut l'estimation, la fenêtre de mesure et le pilote IMP34DT05.
