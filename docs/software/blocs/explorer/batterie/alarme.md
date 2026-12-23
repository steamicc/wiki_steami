---
title: 'Une alarme de batterie faible'
sidebar_position: 2
description: 'La LED clignote à 20 %, le buzzer sonne à 5 %.'
---

# Une alarme de batterie faible

La LED rouge clignote quand la batterie descend à 20 % ou moins. À 5 %, le buzzer sonne aussi. Il faut une batterie branchée : sans elle, la charge lue vaut 0 et l'alarme se déclenche.

<Blocs sample="bq27441/low-battery-alert" alt="Programme en blocs : répéter indéfiniment : affecter à charge l'état de charge du BQ27441 en %, l'écrire dans la console ; si charge ≤ 20 allumer la LED rouge, attendre 500 millisecondes, l'éteindre ; si charge ≤ 5 répéter 2 fois jouer 1500 Hz pendant 200 ms et attendre 300 millisecondes ; attendre 1 seconde" />

Les deux **si** se suivent, au lieu d'un **sinon si**. À 4 %, les deux conditions sont vraies : la LED clignote **et** le buzzer sonne.

Dans le simulateur, le curseur de la batterie permet d'essayer l'alarme sans attendre qu'elle se vide.
