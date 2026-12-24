---
title: À plusieurs cartes
sidebar_position: 6
description: "Huit projets en Arduino où plusieurs cartes STeaMi se parlent par radio : jeux, alarme de porte, simulation d'épidémie, chasse au trésor et position par balises."
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore activites projets -->

export const cartes = [
{
titre: 'La patate chaude',
texte: 'La passer avant la fin du temps, par radio.',
image: '/img/software/micropython/projets/patate-chaude.webp',
alt: 'Écran rond : la patate chaude',
lien: '/docs/software/arduino/projets/plusieurs/patate-chaude',
},
{
titre: "Des lucioles qui s'accordent",
texte: 'Chaque carte se règle sur ses voisines, sans chef.',
image: '/img/software/micropython/projets/lucioles.webp',
alt: 'Écran rond : une luciole au ventre allumé',
lien: '/docs/software/arduino/projets/plusieurs/lucioles',
},
{
titre: 'Une alarme de porte',
texte: 'Une carte sur la porte, une autre qui prévient.',
image: '/img/software/micropython/projets/alarme-porte.webp',
alt: "Écran rond de l'alarme de porte",
lien: '/docs/software/arduino/projets/plusieurs/alarme-porte',
},
{
titre: 'Simuler une épidémie par radio',
texte: 'La classe entière devient un modèle de contagion.',
image: '/img/software/micropython/projets/epidemie.webp',
alt: "Écran rond de la simulation d'épidémie",
lien: '/docs/software/arduino/projets/plusieurs/epidemie',
},
{
titre: 'Chasse au trésor chaud-froid',
texte: "Une carte cachée, une carte qui dit si l'on s'en approche.",
image: '/img/software/arduino/activites/ble-hot-cold-v1c.webp',
alt: 'Écran rond : le choix du rôle, trésor ou chercheur',
lien: '/docs/software/arduino/projets/plusieurs/ble-hot-cold',
},
{
titre: 'Réseau de cartes qui partagent leur distance',
texte: 'Chaque carte annonce sa mesure et affiche celles des autres.',
image: '/img/software/arduino/activites/ble-steami-adv-v1c.webp',
alt: "Écran rond d'une carte qui annonce son nom et sa distance",
lien: '/docs/software/arduino/projets/plusieurs/ble-steami-adv',
},
{
titre: 'Relevé du RSSI dans une salle',
texte: 'Dresser la carte du signal radio, point par point.',
image: '/img/software/arduino/activites/ble-room-mapper-v1c.webp',
alt: 'Écran rond du relevé de la salle',
lien: '/docs/software/arduino/projets/plusieurs/ble-room-mapper',
},
{
titre: 'Positionnement par trilatération',
texte: 'Trouver sa position à partir de trois balises.',
image: '/img/software/arduino/activites/ble-trilateration-v1c.webp',
alt: 'Écran rond de la position calculée',
lien: '/docs/software/arduino/projets/plusieurs/ble-trilateration',
},
];

# À plusieurs cartes

Ces projets demandent au moins deux cartes, avec le **même croquis** sur chacune et la pile radio installée (voir [La pile radio](/docs/software/arduino/explorer/radio#la-pile-radio)). Les mêmes programmes existent en MicroPython, avec les mêmes messages : une classe peut mêler les deux langages. [Pierre, feuille, ciseaux](/docs/software/arduino/projets/jeux/pierre-feuille-ciseaux) se joue aussi à deux cartes. Le bouton **Essayer sur la carte** envoie le croquis déjà compilé depuis le navigateur ; il reste sur la carte et repart à chaque démarrage, sur batterie aussi.

Une carte qui annonce répète sans arrêt la même chose, au lieu de l'envoyer une seule fois. Une annonce perdue n'a donc pas d'importance : la suivante la remplace.

<AccueilCartes cartes={cartes} />

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/projets/plusieurs) et [en blocs](/docs/software/blocs/projets/plusieurs).
