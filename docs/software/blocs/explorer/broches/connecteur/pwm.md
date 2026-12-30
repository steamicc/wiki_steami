---
title: Sortie PWM
sidebar_position: 4
description: 'Faire varier une luminosité ou une vitesse.'
---

<!-- cspell:ignore activites projets -->

# Sortie PWM

![Un personnage pousse un curseur ; cinq ampoules brillent de plus en plus fort](/img/software/explorer/broches-pwm-banniere.webp)

Des blocs produisent un signal carré sur les broches P7, P10 et P11 : de quoi faire varier la luminosité d'une LED ou piloter un servomoteur.

<Vittascience>

| Bloc                                                              | Ce qu'il fait                                                  |
| ----------------------------------------------------------------- | -------------------------------------------------------------- |
| **appliquer un signal carré de fréquence … (Hz) sur la broche …** | règle la fréquence du signal, avec un rapport cyclique de 50 % |
| **écrire le rapport cyclique … % sur la broche PWM …**            | règle la part du temps où la broche est à 1, de 0 à 100 %      |
| **arrêter le signal PWM de la broche …**                          | coupe le signal : la broche reste à 0                          |

Le signal part à 100 Hz. Une valeur hors de la plage 0 à 100 est ramenée à 0 ou 100 %.

</Vittascience>

<MakeCode>

| Bloc                                              | Ce qu'il fait                                                                                  |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| **écrire la valeur analogique … sur la broche …** | règle la part du temps où la broche est à 1 : de 0, toujours éteinte, à 1023, toujours allumée |
| **régler les impulsions de la broche … à … Hz**   | choisit la fréquence, pour la prochaine écriture                                               |

Ces blocs sont dans **Broches**, groupe **Analogique**. Le signal part à 1000 Hz. Écrire **0** le coupe : la broche reste à 0. La part du temps à 1 s'appelle le rapport cyclique ; dans le programme, un calcul change le pourcentage en valeur de 0 à 1023.

</MakeCode>

Ce programme allume puis éteint peu à peu, 3 fois, une LED branchée sur P10, par pas de 6,25 %, puis l'éteint :

<Blocs sample="io/pwm" alt="Programme en blocs : au démarrage, répéter 3 fois : faire monter niveau de 0 à 16, écrire le rapport cyclique niveau × 6,25 % sur la broche P10 et attendre 30 millisecondes à chaque pas, puis faire redescendre niveau de la même façon ; enfin mettre P10 à 0" />

## Essayer

[![Une LED et une résistance de 220 Ω en série entre P10 et GND, patte longue du côté de P10 ; plus P10 reste longtemps à 3,3 V à chaque période (25, 50 puis 75 % du temps), plus la LED éclaire](/img/diagrams/broches-pwm.svg)](pathname:///img/diagrams/broches-pwm.svg)

1. Carte débranchée (câble USB, et batterie si elle est branchée), relier la patte **longue** de la LED (anode) à P10, avec un adaptateur pour connecteur edge. Placer une résistance de 220 Ω entre la patte **courte** (cathode) et GND.
2. Vérifier le montage, brancher la carte, puis lancer le programme : la LED s'allume puis s'éteint peu à peu, 3 fois, puis reste éteinte. Chaque montée et chaque descente dure environ une demi-seconde.
3. Dans les deux boucles, remplacer l'attente de 30 millisecondes par 100, puis relancer : la lumière monte et descend plus lentement.

## Comment ça marche

Le buzzer utilise le même timer que P7 et P11 : ne pas jouer de son pendant un signal sur ces broches. Le détail est dans [Sortie PWM](/docs/software/micropython/explorer/broches/connecteur/pwm).

<Vittascience>

**Entrées/Sorties › Entrées externes** et **Actionneurs** lisent des modules Grove (bouton, potentiomètre, joystick) et commandent un servomoteur ou un relais branchés sur ces broches.

</Vittascience>

<MakeCode>

La catégorie **Broches** a aussi des blocs pour un servomoteur (**tourner le servo de … à … °**) et pour un buzzer (**jouer … Hz sur le buzzer de …**) branchés sur ces broches.

</MakeCode>

Le plus simple reste le module Jacdac Servo, qui fabrique lui-même ce signal : voir [Animer un servomoteur](/docs/software/blocs/apprendre/montages/servomoteur).
