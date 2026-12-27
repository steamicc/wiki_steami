---
title: Jouer un son
sidebar_position: 3
description: 'Une note tant que le bouton est appuyé.'
---

<!-- cspell:ignore activites projets -->

# Jouer un son

Le buzzer joue un la, 440 Hz, tant que le bouton A est appuyé.

![Deux courbes l’une sous l’autre. En haut, le bouton A est appuyé trois fois, plus ou moins longtemps. En bas, le buzzer reçoit un signal carré pendant chaque appui, et rien entre les appuis.](/img/diagrams/bases-son.svg)

**[Buzzer STeaMi] jouer … Hz pendant … ms** lance le son et passe aussitôt au bloc suivant ; le son s'arrête seul à la fin de sa durée. Tant que A est appuyé, le programme relance une note de 100 ms toutes les 100 ms : le son paraît continu, et il s'arrête au plus 100 ms après le relâchement.

<Blocs sample="io/jouer-son" alt="Programme en blocs : répéter indéfiniment, si le bouton A est appuyé alors jouer 440 Hz pendant 100 ms, attendre 100 millisecondes" />

Pour jouer une mélodie, enchaîner des blocs **[Buzzer STeaMi] jouer … Hz pendant … ms**, chacun suivi d'un bloc **attendre** de la même durée (voir [Buzzer](/docs/software/blocs/explorer/son/buzzer)).

**La suite** : [Écrire à l'écran](/docs/software/blocs/apprendre/premiers-programmes/texte)
