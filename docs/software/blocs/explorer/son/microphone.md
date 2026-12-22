---
title: Microphone
sidebar_position: 2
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

Le niveau est une estimation, pas la mesure d'un sonomètre. Il va d'environ 30 dB SPL, le bruit propre du microphone, à 100 dB SPL, où le signal sature. La sensibilité varie d'un microphone à l'autre, et le niveau n'est pas pondéré comme les dB(A) d'un sonomètre : un son grave lit plus fort. Il sert à comparer deux sons ou à réagir quand le bruit monte. Le détail est dans [Ce que vaut l'estimation](../../../micropython/explorer/son/microphone.md#ce-que-vaut-lestimation).

### La fenêtre

Le niveau est calculé sur une courte durée de son, la fenêtre : 100 ms par défaut. Le bloc **[IMP34DT05] mesurer le niveau sur … ms** la règle, de 1 à 4000 ms ; la raccourcir aide à attraper un claquement de mains. Voir [La fenêtre](../../../micropython/explorer/son/microphone.md#la-fenêtre).

### Le volume

Le volume, un gain numérique, n'a pas de bloc : les blocs gardent le volume par défaut. Le baisser repousse la saturation dans un lieu très bruyant : voir [Le volume](../../../micropython/explorer/son/microphone.md#le-volume).

### Le décalage et la calibration

Une calibration enregistrée dans la carte, d'après un sonomètre, corrige le niveau sans rien faire : les blocs l'appliquent comme les programmes MicroPython. Voir [Le décalage et la calibration](../../../micropython/explorer/son/microphone.md#le-décalage-et-la-calibration).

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

Les échantillons du son forment une suite de nombres qui suit la pression de l'air, de -32768 à 32767, 16 000 par seconde. **[IMP34DT05] liste de … échantillons** enregistre le son et renvoie la liste. Pour lire sans cesse, **[IMP34DT05] tampon de … échantillons** crée un tableau (1600 échantillons font 100 ms), que **[IMP34DT05] lire les échantillons dans …** remplit. Voir [Les échantillons](../../../micropython/explorer/son/microphone.md#les-échantillons) en MicroPython.

## La mémoire et l'arrêt

Le microphone prend environ 6 900 octets de mémoire vive, et l'image de l'écran demande un grand bloc d'un seul tenant. Dans un programme qui utilise les deux, l'écran doit être créé avant le microphone. C'est le cas dans le MicroPython produit par le programme du [niveau sonore](#le-niveau-sonore) : `Screen()` et `begin()` viennent avant `Microphone()`. Voir [La mémoire et l'arrêt](../../../micropython/explorer/son/microphone.md#la-mémoire-et-larrêt).

## Avec le pilote IMP34DT05

Les blocs passent par la couche `steami`, qui choisit le composant de la carte. Le pilote IMP34DT05 donne accès à ce qu'elle ne propose pas, comme les échantillons bruts et la détection de claquements. Il n'a pas de bloc : il se programme en MicroPython, voir [Avec le pilote IMP34DT05](../../../micropython/explorer/son/microphone.md#avec-le-pilote-imp34dt05).

## Auto-test du buzzer {#buzzer-self-test}

La carte écoute son propre buzzer. Le programme joue 2000, 3000 et 4000 Hz et, pour chaque son, mesure la fréquence la plus forte entendue par le microphone, placé à côté du buzzer. Un son réussit quand la fréquence mesurée est à 1 % près de celle jouée. Les sons restent entre 2000 et 4000 Hz, la plage utile du buzzer, un petit transducteur électromagnétique qui résonne vers 3 kHz. Quand la fréquence mesurée est un multiple de celle jouée, le programme dit quelle harmonique il a entendue.

**Matériel** : une carte, dans une pièce silencieuse pendant le test.

<Blocs sample="activites/buzzer-self-test" alt="Programme en blocs : trois fonctions, afficher_son qui efface l'écran, dessine le titre TEST BUZZER, la valeur de la fréquence jouée en Hz et le sous-titre Son joué, afficher_bilan qui dessine le titre TEST BUZZER, la valeur du verdict et le sous-titre du nombre de sons réussis sur 3 et RESET : refaire, et tester_son qui joue la fréquence jouee pendant 100 ms, fait trois mesures de la fréquence du son (0 quand le son est trop faible) dans une liste, lit le niveau, coupe le buzzer, prend la médiane des trois mesures, juge le résultat OK à 1 % près de la fréquence jouée, ÉCHEC (trop faible) à 0 ou ÉCHEC avec l'harmonique entendue, écrit dans la console la fréquence jouée, la fréquence entendue, le niveau et le verdict, attend 150 millisecondes et renvoie 1 quand le son réussit ; au démarrage, démarrer le microphone et, sans microphone, afficher TEST BUZZER et Pas de micro ; sinon régler la fenêtre à 50 millisecondes, attendre 200 millisecondes, écrire dans la console le niveau de fond, reussis reçoit la somme de tester_son pour 2000, 3000 et 4000, puis écrire le bilan dans la console et afficher_bilan avec OK quand les 3 sons sont reconnus, sinon ÉCHEC" />

L'écran montre trois bips, puis un bilan OK ou ÉCHEC. La console donne, pour chaque son, la fréquence mesurée, le niveau et le verdict. Le test tourne une fois : appuyer sur RESET pour le relancer.

**Différences avec MicroPython** : les trois sons sont testés par trois appels de fonction, et la médiane est la somme des trois mesures moins la plus petite et la plus grande, au lieu d'un tri. Une mesure trop faible compte pour 0 Hz : le résultat visible est le même qu'en MicroPython avec trois mesures réelles, et ne diffère que si une mesure est trop faible. Un niveau indisponible s'écrit 0 dans la console, et OK et ÉCHEC restent en blanc. Voir l'[auto-test du buzzer en MicroPython](../../../micropython/explorer/son/microphone.md#buzzer-self-test).

## Voir aussi

- La même page [en MicroPython](../../../micropython/explorer/son/microphone.md) et [en Arduino](../../../arduino/explorer/son/microphone.md).
- [Microphone en MicroPython](../../../micropython/explorer/son/microphone.md) : ce que vaut l'estimation, la fenêtre de mesure et le pilote IMP34DT05.
