---
title: 'Compter des claquements'
sidebar_position: 2
description: 'Compter les claquements de mains avec le microphone.'
---

# Compter des claquements

![Un personnage claque des mains ; un autre compte en faisant glisser les boules d'un boulier](/img/software/explorer/microphone-claquements-banniere.webp)

À chaque claquement de mains, la console écrit une ligne, par exemple « Claquement 3 ».

![L'écran rond d'un projet qui compte les claquements](/img/software/micropython/activites/clap-led-v1c.webp)

<Blocs sample="microphone/claquements" alt="Programme en blocs : au démarrage, mesurer le niveau sur 20 ms, affecter à claquements la valeur 0 et à fort la valeur faux ; répéter indéfiniment : si une nouvelle mesure est disponible, affecter à maintenant son plus fort que 70 dB ; si maintenant et non fort, ajouter 1 à claquements et l'écrire dans la console ; affecter maintenant à fort ; attendre 5 millisecondes" altMakecode="Programme en blocs : au démarrage, écrire Pas de microphone dans la console si le microphone n'est pas prêt, mesurer le niveau sur 20 ms, affecter à claquements la valeur 0 et à fort la valeur faux ; répéter indéfiniment : si une nouvelle mesure est disponible, affecter à maintenant son plus fort que 70 dB ; si maintenant et non fort, ajouter 1 à claquements et l'écrire dans la console ; affecter maintenant à fort ; attendre 5 millisecondes" />

## Essayer

[![Courbe du niveau sonore avec un seuil à 70 dB : deux pics brefs comptent pour les claquements 1 et 2, et un bruit qui dure au-dessus du seuil compte une seule fois, claquement 3](/img/diagrams/son-claquements.svg)](pathname:///img/diagrams/son-claquements.svg)

1. Lancer le programme et faire silence : la console n'écrit rien.
2. Taper une fois dans les mains : la console écrit « Claquement 1 ». Taper encore : « Claquement 2 ».
3. Faire un bruit fort qui dure, par exemple un long « aaa » près de la carte : tant que le son reste au-dessus du seuil, une seule ligne s'ajoute.
4. S'éloigner peu à peu en tapant dans les mains : le son arrive plus faible à la carte, et peut finir par ne plus compter.

## Comment ça marche

Un claquement est un bruit bref et fort : le son est donc mesuré sur une durée très courte, 20 ms.

`fort` se souvient de la mesure précédente. Le programme ne compte que le passage du calme au bruit : **maintenant et non fort**. Un bruit qui dure ne compte qu'une fois.

Si la pièce est bruyante, ou si un claquement compte double, monter le seuil de 70 à 80 dB.

**En faire un projet** : [Interrupteur à claquement](/docs/software/blocs/projets/objets/clap-led).
