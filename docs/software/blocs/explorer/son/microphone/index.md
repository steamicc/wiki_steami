---
title: Microphone
sidebar_position: 2
description: Mesurer le niveau sonore et la fréquence dominante avec le microphone de la carte STeaMi, en blocs.
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore lécran -->

export const cartes = [
{
titre: 'Le niveau sonore',
texte: "Mesurer le bruit en dB et l'afficher.",
image: '/img/software/blocs/microphone-niveau-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : Son en titre, 62 dB au centre",
lien: '/docs/software/blocs/explorer/son/microphone/niveau',
ancres: ['le-niveau-sonore', 'afficher-le-niveau-sur-lécran'],
},
{
titre: 'La fréquence dominante',
texte: "La hauteur d'un son : un sifflement, une note.",
image: '/img/software/micropython/jumelles/microphone-sound-level-demo-v1c.webp',
alt: "L'écran rond affiche le niveau sonore",
lien: '/docs/software/blocs/explorer/son/microphone/frequence',
ancres: ['la-fréquence-dominante'],
},
{
titre: 'Auto-test du buzzer',
texte: "La carte joue trois sons et vérifie qu'elle les entend.",
image: '/img/software/io/buzzer-v1c.svg',
alt: 'Dessin du dos de la carte STeaMi V1c, centré sur le buzzer rond, avec des ondes sonores de part et d’autre',
lien: '/docs/software/blocs/explorer/son/microphone/auto-test',
ancres: ['buzzer-self-test'],
},
{
titre: 'Compter des claquements',
texte: 'Compter les claquements de mains avec le microphone.',
image: '/img/software/micropython/activites/clap-led-v1c.webp',
alt: "L'écran rond d'un projet qui compte les claquements",
lien: '/docs/software/blocs/explorer/son/microphone/claquements',
},
{
titre: 'Enregistrer le niveau sonore',
texte: 'Le niveau moyen et le plus fort, toutes les dix secondes.',
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c vue de dessus',
lien: '/docs/software/blocs/explorer/son/microphone/journal',
},
{
titre: 'Détecter une voix',
texte: 'La LED verte s’allume quand quelqu’un parle.',
image: '/img/software/blocs/ecrans/voix.webp',
alt: 'La carte STeaMi dans le simulateur, sa LED allumée en vert',
lien: '/docs/software/blocs/explorer/son/microphone/voix',
},
];

# Microphone

Le microphone IMP34DT05, présent sur les trois releases, mesure le son autour de la carte. Ses blocs en donnent le niveau sonore, la fréquence la plus forte et les échantillons.

<ChoixEditeur />

<Vittascience>

| Bloc (Capteurs › STeaMi)                                                                                | Ce qu'il donne                                                                                          |
| ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| **[IMP34DT05] niveau sonore (dB)**                                                                      | une estimation du niveau sonore, en dB SPL ; autres choix : niveau numérique (dBFS), amplitude maximale |
| **[IMP34DT05] son plus fort que … dB**                                                                  | vrai quand le niveau dépasse le seuil                                                                   |
| **[IMP34DT05] fréquence du son (Hz) à partir de … dB**                                                  | la fréquence la plus présente dans le son, ou `nan` quand le son est plus faible que le seuil           |
| **[IMP34DT05] mesurer le niveau sur … ms**                                                              | règle la fenêtre (voir Le niveau sonore)                                                                |
| **[IMP34DT05] nouvelle mesure disponible**                                                              | vrai quand un niveau a été mesuré depuis la dernière lecture                                            |
| **[IMP34DT05] liste de … échantillons**, **tampon de … échantillons**, **lire les échantillons dans …** | les échantillons du son, sous les cartes                                                                |

</Vittascience>

<MakeCode>

| Bloc (Capteurs)                              | Ce qu'il donne                                                                                                            |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| **niveau sonore (dB)**                       | une estimation du niveau sonore, en dB SPL                                                                                |
| **son plus fort que … dB**                   | vrai quand le niveau dépasse le seuil                                                                                     |
| **quand un son dépasse … dB**                | lance ses blocs quand le son passe au-dessus du seuil                                                                     |
| **fréquence du son (Hz)**                    | la fréquence la plus présente dans le son, ou 0 quand le son est plus faible que 50 dB ; le **+** du bloc change ce seuil |
| **mesurer le niveau sonore sur … ms** (plus) | règle la fenêtre (voir Le niveau sonore)                                                                                  |
| **nouveau niveau sonore** (plus)             | vrai quand un niveau a été mesuré depuis la dernière lecture                                                              |
| **… échantillons de son** (plus)             | les échantillons du son, sous les cartes                                                                                  |

Les trois derniers blocs sont dans **Capteurs › plus**.

</MakeCode>

<AccueilCartes cartes={cartes} />

## Les échantillons

Les échantillons du son forment une suite de nombres qui suit la pression de l'air, de -32768 à 32767, 16 000 par seconde.

<Vittascience>

**[IMP34DT05] liste de … échantillons** enregistre le son et renvoie la liste. Pour lire sans cesse, **[IMP34DT05] tampon de … échantillons** crée un tableau (1600 échantillons font 100 ms), que **[IMP34DT05] lire les échantillons dans …** remplit.

</Vittascience>

<MakeCode>

**… échantillons de son** enregistre le son et renvoie la liste, de 4000 échantillons au plus : 1600 échantillons font 100 ms.

</MakeCode>

Voir [Les échantillons](/docs/software/micropython/explorer/son/microphone/echantillons) en MicroPython.

## La mémoire et l'arrêt

<Vittascience>

Le microphone prend environ 6 900 octets de mémoire vive, et l'image de l'écran demande un grand bloc d'un seul tenant. Dans un programme qui utilise les deux, l'écran doit être créé avant le microphone. C'est le cas dans le MicroPython produit par le programme du [niveau sonore](/docs/software/blocs/explorer/son/microphone/niveau) : `Screen()` et `begin()` viennent avant `Microphone()`. Voir [La mémoire et l'arrêt](/docs/software/micropython/explorer/son/microphone#la-mémoire-et-larrêt).

</Vittascience>

<MakeCode>

Cette précaution concerne les programmes MicroPython, où l'écran doit être créé avant le microphone.

</MakeCode>

## Avec le pilote IMP34DT05

Le pilote IMP34DT05 donne accès à ce que les blocs ne proposent pas, comme les échantillons perdus et le niveau en valeur efficace. Il n'a pas de bloc : il se programme en MicroPython, voir [Avec le pilote IMP34DT05](/docs/software/micropython/explorer/son/microphone/pilote).

**En faire un projet** : [Sonomètre](/docs/software/blocs/projets/instruments/sound-meter), [Accordeur](/docs/software/blocs/projets/musique/tuner), [Interrupteur à claquement](/docs/software/blocs/projets/objets/clap-led).

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/explorer/son/microphone) et [en Arduino](/docs/software/arduino/explorer/son/microphone).
