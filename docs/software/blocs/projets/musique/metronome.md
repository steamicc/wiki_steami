---
title: 'Un métronome'
sidebar_position: 4
description: 'Battre la mesure, du plus lent au plus rapide.'
---

# Un métronome

A lance et arrête le métronome. Haut et bas changent le tempo de 5 battements par minute. Le premier temps de chaque mesure est plus aigu.

![Écran rond de la carte : En marche, 110 bpm et A : arrêt](/img/software/blocs/ecrans/metronome.webp)

<Blocs sample="projets/metronome" alt="Programme en blocs : au démarrage, affecter à tempo 100, à actif faux, à temps 0, noter l'heure dans dernier et afficher ; définir afficher avec tempo et actif ; répéter indéfiniment : A inverse actif, Haut ajoute 5 au tempo jusqu'à 200, Bas retire 5 jusqu'à 40 ; si actif et si les millisecondes écoulées depuis dernier atteignent 60000 ÷ tempo, noter l'heure, jouer 1760 Hz si temps = 0 sinon 880 Hz, puis avancer temps avec le reste de la division par 4 ; attendre 5 millisecondes" />

Une minute compte 60 000 millisecondes. À 100 battements par minute, il faut donc attendre 60 000 ÷ 100, soit 600 ms, entre deux battements.

Le programme ne s'arrête pas pour attendre : il regarde l'heure à chaque tour. Les boutons répondent donc même pendant que le métronome bat.

**Défi** : battre une valse, à trois temps.

<details>
<summary>Une solution</summary>

Remplacer 4 par 3 dans **reste de temps + 1 ÷ 4**.

</details>

**Différence avec MicroPython** : le programme en texte choisit aussi le nombre de temps et reste plus juste sur la durée. Voir la page [en MicroPython](/docs/software/micropython/projets/musique/metronome).

**Pour comprendre** : [Buzzer](/docs/software/blocs/explorer/son/buzzer).
