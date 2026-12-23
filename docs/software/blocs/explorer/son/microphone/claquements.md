---
title: 'Compter des claquements'
sidebar_position: 2
description: 'Compter les claquements de mains avec le microphone.'
---

# Compter des claquements

À chaque claquement de mains, la console écrit une ligne, par exemple « Claquement 3 ».

![L'écran rond d'un projet qui compte les claquements](/img/software/micropython/activites/clap-led-v1c.webp)

<Blocs sample="microphone/claquements" alt="Programme en blocs : au démarrage, mesurer le niveau sur 20 ms, affecter à claquements la valeur 0 et à fort la valeur faux ; répéter indéfiniment : si une nouvelle mesure est disponible, affecter à maintenant son plus fort que 70 dB ; si maintenant et non fort, ajouter 1 à claquements et l'écrire dans la console ; affecter maintenant à fort ; attendre 5 millisecondes" />

Un claquement est un bruit bref et fort : le son est donc mesuré sur une durée très courte, 20 ms.

`fort` se souvient de la mesure précédente. Le programme ne compte que le passage du calme au bruit : **maintenant et non fort**. Un bruit qui dure ne compte qu'une fois.

Si la pièce est bruyante, ou si un claquement compte double, monter le seuil de 70 à 80 dB.

**En faire un projet** : [Interrupteur à claquement](/docs/software/blocs/projets/objets/clap-led).
