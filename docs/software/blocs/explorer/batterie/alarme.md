---
title: 'Une alarme de batterie faible'
sidebar_position: 2
description: 'La LED clignote à 20 %, le buzzer sonne à 5 %.'
---

# Une alarme de batterie faible

![Une grande batterie est presque vide ; un personnage agite une cloche, un autre bâille](/img/software/explorer/batterie-alarme-banniere.webp)

La LED rouge clignote quand la batterie descend à 20 % ou moins. À 5 %, le buzzer sonne aussi. Il faut une batterie branchée : sans elle, la charge lue vaut 0 et l'alarme se déclenche.

<Blocs sample="bq27441/low-battery-alert" alt="Programme en blocs : répéter indéfiniment : affecter à charge l'état de charge du BQ27441 en %, l'écrire dans la console ; si charge ≤ 20 allumer la LED rouge, attendre 500 millisecondes, l'éteindre ; si charge ≤ 5 répéter 2 fois jouer 1500 Hz pendant 200 ms et attendre 300 millisecondes ; attendre 1 seconde" />

## Essayer

[![Plus de 20 % de charge : pas d'alerte. 20 % ou moins : un éclair rouge. 5 % ou moins : un éclair rouge et deux bips](/img/diagrams/batterie-alarme.svg)](pathname:///img/diagrams/batterie-alarme.svg)

1. Lancer le programme dans le simulateur : chaque seconde, la console écrit la charge, par exemple `Charge : 80 %`. Au-dessus de 20 %, rien d'autre ne se passe.
2. Baisser le curseur de la batterie à 20 % ou moins : la LED fait un éclair rouge à chaque tour.
3. Le baisser à 5 % ou moins : après l'éclair rouge, le buzzer émet deux bips.
4. Batterie branchée, téléverser le programme : la console écrit la vraie charge. L'alarme ne se déclenche que si la batterie est faible.

## Comment ça marche

Les deux **si** se suivent, au lieu d'un **sinon si**. À 4 %, les deux conditions sont vraies : la LED clignote **et** le buzzer sonne.
