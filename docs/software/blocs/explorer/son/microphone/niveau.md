---
title: Le niveau sonore
sidebar_position: 1
description: "Mesurer le bruit en dB et l'afficher."
---

<!-- cspell:ignore activites projets -->

# Le niveau sonore

![Trois personnages : l'un chuchote, l'autre parle, le dernier crie dans un porte-voix](/img/software/explorer/microphone-niveau-banniere.webp)

Ce programme affiche le bruit autour de la carte sur l'écran, en décibels, et l'écrit dans la console deux fois par seconde :

<Blocs sample="microphone/niveau" alt="Programme en blocs : répéter indéfiniment effacer l'écran, afficher le titre Son, si le niveau sonore est supérieur à 0, afficher sa valeur arrondie en dB, sinon afficher Pas de son au centre, écrire le niveau sonore dans la console, attendre 500 millisecondes" />

## Essayer

[![Échelle de 30 à 100 dB : une pièce calme avec un ordinateur allumé se place environ entre 50 et 60, une voix près de la carte à 70 ou plus ; 30 est le bruit propre du microphone, et à 100 le microphone est dépassé](/img/diagrams/son-niveau.svg)](pathname:///img/diagrams/son-niveau.svg)

1. Poser la carte et faire silence : le nombre au centre de l'écran est le bruit de la pièce. La console écrit le même niveau, avec ses décimales.
2. Parler près de la carte : le nombre monte, par exemple à 70 dB ou plus.
3. Taper plusieurs fois dans les mains : le nombre fait un bond. Un claquement tombé entre deux lectures ne se voit pas, car la carte n'affiche que deux mesures par seconde.
4. Approcher la carte d'un ordinateur allumé, puis l'éloigner : comparer les deux nombres.

Dans une pièce calme, avec un ordinateur qui tourne à côté :

![Écran rond de 240 pixels d'une V1c : Son en titre, 62 dB au centre](/img/software/blocs/microphone-niveau-v1c.webp)

## Ce que vaut l'estimation

Le niveau est une estimation, pas la mesure d'un sonomètre. Il va d'environ 30 dB SPL, le bruit propre du microphone, à 100 dB SPL, où le signal sature. La sensibilité varie d'un microphone à l'autre, et le niveau n'est pas pondéré comme les dB(A) d'un sonomètre : un son grave lit plus fort. Il sert à comparer deux sons ou à réagir quand le bruit monte. Le détail est dans [Ce que vaut l'estimation](/docs/software/micropython/explorer/son/microphone/niveau#ce-que-vaut-lestimation).

## La fenêtre

Le niveau est calculé sur une courte durée de son, la fenêtre : 100 ms par défaut. Le bloc <Selon vittascience="[IMP34DT05] mesurer le niveau sur … ms" makecode="mesurer le niveau sonore sur … ms" /> la règle, de 1 à 4000 ms ; la raccourcir aide à attraper un claquement de mains. Voir [La fenêtre](/docs/software/micropython/explorer/son/microphone/reglages#la-fenêtre).

## Le volume

Le volume, un gain numérique, n'a pas de bloc : les blocs gardent le volume par défaut. Le baisser repousse la saturation dans un lieu très bruyant : voir [Le volume](/docs/software/micropython/explorer/son/microphone/reglages#le-volume).

## Le décalage et la calibration

Une calibration enregistrée dans la carte, d'après un sonomètre, corrige le niveau sans rien faire : les blocs l'appliquent comme les programmes MicroPython. Voir [Le décalage et la calibration](/docs/software/micropython/explorer/son/microphone/reglages#le-décalage-et-la-calibration).

## Afficher le niveau sur l'écran

Le programme du haut de la page affiche le niveau en chiffres. Pour une jauge, remplacer <Selon vittascience="[Écran] afficher la valeur" makecode="afficher la valeur" /> par <Selon vittascience="[Écran] afficher la jauge, avec min 30 et max 100" makecode="afficher la jauge … de 30 à 100" />, la plage de lecture : voir [Jauge](/docs/software/blocs/explorer/ecran/widgets/jauge).
