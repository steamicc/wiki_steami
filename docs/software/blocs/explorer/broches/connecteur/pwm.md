---
title: Sortie PWM
sidebar_position: 4
description: 'Faire varier une luminosité ou une vitesse.'
---

<!-- cspell:ignore activites projets -->

# Sortie PWM

![Un personnage pousse un curseur ; cinq ampoules brillent de plus en plus fort](/img/software/explorer/broches-pwm-banniere.webp)

Trois blocs produisent un signal carré sur les broches P7, P10 et P11 : de quoi faire varier la luminosité d'une LED ou piloter un servomoteur.

| Bloc                                                              | Ce qu'il fait                                                  |
| ----------------------------------------------------------------- | -------------------------------------------------------------- |
| **appliquer un signal carré de fréquence … (Hz) sur la broche …** | règle la fréquence du signal, avec un rapport cyclique de 50 % |
| **écrire le rapport cyclique … % sur la broche PWM …**            | règle la part du temps où la broche est à 1, de 0 à 100 %      |
| **arrêter le signal PWM de la broche …**                          | coupe le signal : la broche reste à 0                          |

Le signal part à 100 Hz. Une valeur hors de la plage 0 à 100 est ramenée à 0 ou 100 %.

Ce programme allume puis éteint peu à peu, 3 fois, une LED branchée sur P10, par pas de 6,25 %, puis l'éteint :

<Blocs sample="io/pwm" alt="Programme en blocs : au démarrage, répéter 3 fois : compter avec niveau de 0 à 16 par pas de 1, écrire le rapport cyclique niveau × 6.25 % sur la broche PWM P10 et attendre 30 millisecondes, puis compter avec niveau de 16 à 0 par pas de -1, mêmes blocs ; enfin arrêter le signal PWM de la broche P10" />

## Essayer

[![Une LED et une résistance de 220 Ω en série entre P10 et GND, patte longue du côté de P10 ; plus P10 reste longtemps à 3,3 V à chaque période (25, 50 puis 75 % du temps), plus la LED éclaire](/img/diagrams/broches-pwm.svg)](pathname:///img/diagrams/broches-pwm.svg)

1. Carte débranchée (câble USB, et batterie si elle est branchée), relier la patte **longue** de la LED (anode) à P10, avec un adaptateur pour connecteur edge. Placer une résistance de 220 Ω entre la patte **courte** (cathode) et GND.
2. Vérifier le montage, brancher la carte, puis lancer le programme : la LED s'allume puis s'éteint peu à peu, 3 fois, puis reste éteinte. Chaque montée et chaque descente dure environ une demi-seconde.
3. Dans les deux boucles, remplacer l'attente de 30 millisecondes par 100, puis relancer : la lumière monte et descend plus lentement.

## Comment ça marche

Le buzzer utilise le même timer que P7 et P11 : ne pas jouer de son pendant un signal sur ces broches. Le détail est dans [Sortie PWM](/docs/software/micropython/explorer/broches/connecteur/pwm).

**Entrées/Sorties › Entrées externes** et **Actionneurs** lisent des modules Grove (bouton, potentiomètre, joystick) et commandent un servomoteur ou un relais branchés sur ces broches.

Le branchement et un programme complet sont dans [Animer un servomoteur](/docs/software/blocs/apprendre/montages/servomoteur).
