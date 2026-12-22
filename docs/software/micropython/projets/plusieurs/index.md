---
title: 'À plusieurs cartes'
sidebar_position: 6
description: "Huit projets MicroPython à plusieurs cartes STeaMi reliées par radio : jeux, alarme de porte, simulation d'épidémie, chasse au trésor et position par balises."
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore activites projets -->

export const cartes = [
{
titre: 'La patate chaude',
texte: 'La passer avant la fin du temps, par radio.',
image: '/img/software/micropython/projets/patate-chaude.webp',
alt: 'Écran rond : la patate chaude',
lien: '/docs/software/micropython/projets/plusieurs/patate-chaude',
},
{
titre: "Des lucioles qui s'accordent",
texte: 'Chaque carte se règle sur ses voisines, sans chef.',
image: '/img/software/micropython/projets/lucioles.webp',
alt: 'Écran rond : une luciole au ventre allumé',
lien: '/docs/software/micropython/projets/plusieurs/lucioles',
},
{
titre: 'Une alarme de porte',
texte: 'Une carte sur la porte, une autre qui prévient.',
image: '/img/software/micropython/projets/alarme-porte.webp',
alt: "Écran rond de l'alarme de porte",
lien: '/docs/software/micropython/projets/plusieurs/alarme-porte',
},
{
titre: 'Simuler une épidémie par radio',
texte: 'La classe entière devient un modèle de contagion.',
image: '/img/software/micropython/projets/epidemie.webp',
alt: "Écran rond de la simulation d'épidémie",
lien: '/docs/software/micropython/projets/plusieurs/epidemie',
},
{
titre: 'Chasse au trésor chaud-froid',
texte: "Une carte cachée, une carte qui dit si l'on s'en approche.",
image: '/img/software/arduino/activites/ble-hot-cold-v1c.webp',
alt: 'Écran rond : le choix du rôle, trésor ou chercheur',
lien: '/docs/software/micropython/projets/plusieurs/ble-hot-cold',
},
{
titre: 'Réseau de cartes qui partagent leur distance',
texte: 'Chaque carte annonce sa mesure et affiche celles des autres.',
image: '/img/software/micropython/activites/ble-steami-adv-v1c.webp',
alt: "Écran rond d'une carte qui annonce son nom et sa distance",
lien: '/docs/software/micropython/projets/plusieurs/ble-steami-adv',
},
{
titre: 'Relevé du RSSI dans une salle',
texte: 'Dresser la carte du signal radio, point par point.',
image: '/img/software/micropython/activites/ble-room-mapper-v1c.webp',
alt: 'Écran rond du relevé de la salle',
lien: '/docs/software/micropython/projets/plusieurs/ble-room-mapper',
},
{
titre: 'Positionnement par trilatération',
texte: 'Trouver sa position à partir de trois balises.',
image: '/img/software/micropython/activites/ble-trilateration-v1c.webp',
alt: 'Écran rond de la position calculée',
lien: '/docs/software/micropython/projets/plusieurs/ble-trilateration',
},
];

# À plusieurs cartes

Ces projets demandent au moins deux cartes, avec le **même programme** sur chacune et la [pile radio](/docs/software/preparer/pile-radio) installée. [Pierre, feuille, ciseaux](/docs/software/micropython/projets/jeux/pierre-feuille-ciseaux) se joue aussi à deux cartes.

Sans carte, ouvrir le même programme dans deux onglets de STeaMi Python : les cartes simulées s'entendent (voir [Avec un deuxième onglet](/docs/software/micropython/outils/steami-python/simulateur/radio-bluetooth/deux-cartes#avec-un-deuxième-onglet)).

Une carte qui annonce répète sans arrêt la même chose, au lieu de l'envoyer une seule fois. Une annonce perdue n'a donc pas d'importance : la suivante la remplace.

<AccueilCartes cartes={cartes} />

## Voir aussi

- La même page [en Arduino](/docs/software/arduino/projets/plusieurs) et [en blocs](/docs/software/blocs/projets/plusieurs).
