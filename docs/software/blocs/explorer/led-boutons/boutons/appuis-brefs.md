---
title: 'Ne perdre aucun appui'
sidebar_position: 4
description: 'Compter les appuis faits pendant que le programme attend.'
---

# Ne perdre aucun appui

Un programme ne lit pas toujours les boutons au bon moment : il dessine, mesure ou attend. Celui-ci ne les lit qu'une fois par seconde. Taper plusieurs fois sur A, puis sur la flèche du haut, pendant dix secondes.

<Blocs sample="io/appuis-boucle-lente" alt="Programme en blocs : au démarrage, affecter à a le nombre d'appuis sur le bouton A, écrire la consigne dans la console ; répéter 10 fois : attendre 1 seconde, affecter à a le nombre d'appuis sur le bouton A et à haut le nombre d'appuis sur le bouton Haut, écrire les deux dans la console" />

**nombre d'appuis sur le bouton** compte les appuis faits depuis la dernière question. Le premier bloc, avant la boucle, sert à oublier ceux d'avant.

Pour A, B et Menu, tous les appuis sont comptés. Pour les quatre flèches, **au plus un** par question : la puce qui les lit ne garde que le premier changement. Un programme qui compte des appuis rapides sur une flèche doit donc la lire souvent.
