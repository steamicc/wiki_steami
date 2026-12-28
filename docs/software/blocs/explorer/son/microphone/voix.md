---
title: 'Détecter une voix'
sidebar_position: 6
description: 'La LED verte s’allume quand quelqu’un parle.'
---

# Détecter une voix

![Une lampe s'allume quand un personnage parle ; à côté d'un autre qui lit en silence, elle reste éteinte](/img/software/explorer/microphone-voix-banniere.webp)

Ce programme allume la LED verte tant que quelqu'un parle près de la carte.

![La carte STeaMi dans le simulateur, sa LED allumée en vert](/img/software/blocs/ecrans/voix.webp)

<Blocs sample="imp34dt05/voice-activity-detector" alt="Programme en blocs : au démarrage, écrire Garder le silence, attendre 1 seconde et affecter à fond le niveau sonore ; répéter indéfiniment : affecter à niveau le niveau sonore et à maintenant le temps ; si niveau dépasse fond de 10 dB, ajouter 1 à serie, sinon remettre serie à 0, et rapprocher fond de niveau ; si serie vaut au moins 2, retenir le moment et, si parle est faux, allumer la LED verte et écrire Voix ; si parle est vrai et que 400 millisecondes ont passé, éteindre la LED et écrire la durée" />

## Essayer

[![Courbe du niveau sonore : une voix à plus de 10 dB au-dessus du bruit de fond allume la LED, une courte pause ne l'éteint pas, et elle s'éteint 400 ms après la fin de la parole](/img/diagrams/son-voix-blocs.svg)](pathname:///img/diagrams/son-voix-blocs.svg)

1. Lancer le programme et rester silencieux pendant la première seconde : la console écrit « Garder le silence... », et la carte mesure le bruit de la pièce.
2. Parler près de la carte : la LED s'allume en vert et la console écrit « Voix ».
3. Se taire : environ 400 ms plus tard, la LED s'éteint. La console écrit « Silence après … ms », avec la durée de la parole.
4. Jouer de la musique près de la carte : si elle est assez forte, la LED s'allume aussi. Ce programme ne reconnaît que le niveau du son.

## Comment ça marche

Le programme ne compare pas le son à un niveau fixe, mais au bruit de **fond** de la pièce. `fond` suit lentement ce bruit : la carte s'habitue à un ventilateur.

Deux mesures fortes de suite sont nécessaires, et la LED attend 400 ms de calme avant de s'éteindre : elle ne clignote pas entre deux mots.

**Défi** : compter les prises de parole.

<details>
<summary>Une solution</summary>

Donner à `nombre` la valeur 0 au démarrage. Quand la LED s'allume, ajouter 1 à `nombre` et l'écrire dans la console.

</details>

**Différence avec MicroPython** : le programme en texte reconnaît aussi l'allure d'une voix. Ici, un autre bruit prolongé allume la LED. Voir la page [en MicroPython](/docs/software/micropython/explorer/son/microphone/voix).
