---
title: 'Ne perdre aucun appui'
sidebar_position: 4
description: 'Compter les appuis faits pendant que le programme attend.'
---

# Ne perdre aucun appui

![Un personnage glisse des lettres dans une boîte pendant qu'un autre, dos tourné, plante un clou](/img/software/explorer/boutons-appuis-brefs-banniere.webp)

Un programme ne lit pas toujours les boutons au bon moment : il dessine, mesure ou attend. Celui-ci ne les lit qu'une fois par seconde, pendant dix secondes.

<Blocs sample="io/appuis-boucle-lente" alt="Programme en blocs : au démarrage, lire une première fois le nombre d'appuis sur le bouton A, écrire la consigne dans la console ; répéter 10 fois : attendre 1 seconde, affecter à a le nombre d'appuis sur le bouton A et à haut le nombre d'appuis sur le bouton Haut, écrire les deux dans la console" />

## Essayer

<Vittascience>

[![Entre deux lectures séparées d'une seconde, trois tapes sur A comptent pour trois appuis, trois tapes sur UP pour un seul](/img/diagrams/commandes-appuis-brefs.svg)](pathname:///img/diagrams/commandes-appuis-brefs.svg)

</Vittascience>

<MakeCode>

La carte surveille ses boutons pendant les pauses : aucun appui ne se perd, sur A comme sur les flèches.

</MakeCode>

<Vittascience>

1. Lancer le programme : la console écrit `Taper plusieurs fois sur A ou sur UP, pendant 10 secondes`, puis une ligne par seconde.
2. Taper trois fois de suite sur le bouton A : la ligne suivante écrit `A : 3 appui(s), UP : 0 appui(s)`. Si une ligne s'écrit pendant les tapes, elles se partagent entre deux lignes.
3. Taper trois fois aussi vite sur la flèche du haut : la ligne écrit `A : 0 appui(s), UP : 1 appui(s)`. Les deux autres tapes sont perdues.
4. Au bout de dix lignes, le programme se termine. Le relancer pour recommencer.

</Vittascience>

<MakeCode>

1. Lancer le programme : la console écrit `Taper plusieurs fois sur A ou sur UP, pendant 10 secondes`, puis une ligne par seconde.
2. Taper trois fois de suite sur le bouton A : la ligne suivante écrit `A : 3 appui(s), UP : 0 appui(s)`. Si une ligne s'écrit pendant les tapes, elles se partagent entre deux lignes.
3. Taper trois fois aussi vite sur la flèche du haut : la ligne écrit `A : 0 appui(s), UP : 3 appui(s)`.
4. Au bout de dix lignes, le programme se termine. Le relancer pour recommencer.

</MakeCode>

## Comment ça marche

**nombre d'appuis sur le bouton** compte les appuis faits depuis la dernière question. Le premier bloc, avant la boucle, sert à oublier ceux d'avant.

<Vittascience>

Pour A, B et Menu, tous les appuis sont comptés. Pour les quatre flèches, **au plus un** par question : la puce qui les lit ne garde que le premier changement. Un programme qui compte des appuis rapides sur une flèche doit donc la lire souvent.

</Vittascience>

<MakeCode>

Tous les appuis sont comptés, sur les sept boutons : la bibliothèque les regarde toutes les 20 millisecondes, même pendant une **pause**.

</MakeCode>
