---
title: 'Scénario 3 : un réseau maillé'
sidebar_position: 3
description: 'Six cartes : trois périphériques et trois relais.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Périphérique P1',
texte: 'Il envoie sa distance à P2. Sa LED est verte.',
image: '/img/software/micropython/activites/scenario-3-peripheral-1-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : Périphérique et STeaMi-P1 au centre",
lien: '/docs/software/micropython/parcours/scenarios/scenario-3/peripherique-1',
ancres: ['scenario-3-peripheral-1'],
},
{
titre: 'Périphérique P2',
texte: 'Il envoie sa distance à P3. Sa LED est rouge.',
image: '/img/software/micropython/activites/scenario-3-peripheral-2-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : Périphérique et STeaMi-P2 au centre",
lien: '/docs/software/micropython/parcours/scenarios/scenario-3/peripherique-2',
ancres: ['scenario-3-peripheral-2'],
},
{
titre: 'Périphérique P3',
texte: 'Il envoie sa distance à P1. Sa LED est bleue.',
image: '/img/software/micropython/activites/scenario-3-peripheral-3-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : Périphérique et STeaMi-P3 au centre",
lien: '/docs/software/micropython/parcours/scenarios/scenario-3/peripherique-3',
ancres: ['scenario-3-peripheral-3'],
},
{
titre: 'Relais R1',
texte: 'Il répète les messages du réseau. Son programme est expliqué ici.',
image: '/img/software/micropython/activites/scenario-3-relay-1-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : STeaMi-R1 en haut et Relais maillé au centre",
lien: '/docs/software/micropython/parcours/scenarios/scenario-3/relais-1',
ancres: ['scenario-3-relay-1'],
},
{
titre: 'Relais R2',
texte: 'Le même programme, sous le nom STeaMi-R2.',
image: '/img/software/micropython/activites/scenario-3-relay-2-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : STeaMi-R2 en haut et Relais maillé au centre",
lien: '/docs/software/micropython/parcours/scenarios/scenario-3/relais-2',
ancres: ['scenario-3-relay-2'],
},
{
titre: 'Relais R3',
texte: 'Le même programme, sous le nom STeaMi-R3.',
image: '/img/software/micropython/activites/scenario-3-relay-3-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : STeaMi-R3 en haut et Relais maillé au centre",
lien: '/docs/software/micropython/parcours/scenarios/scenario-3/relais-3',
ancres: ['scenario-3-relay-3'],
},
];

<!-- cspell:ignore activites projets -->

# Scénario 3 : un réseau maillé

Le scénario 3 est un petit maillage de six cartes : trois périphériques, `STeaMi-P1` à `STeaMi-P3`, et trois relais, `STeaMi-R1` à `STeaMi-R3`. P1 envoie sa distance à P2, P2 à P3 et P3 à P1, à travers les relais : un message arrive même quand le destinataire est hors de portée de l'émetteur.

[![Six cartes : STeaMi-P1, P2 et P3 forment une boucle, les relais R1, R2 et R3 sont au milieu et répètent chaque message. P1 envoie sa distance à P2, P2 à P3 et P3 à P1. Une main à 114 mm de P1 allume la LED rouge de P2 ; la LED verte de P1 et la LED bleue de P3 restent éteintes.](/img/diagrams/scenario-3-chaine.svg)](pathname:///img/diagrams/scenario-3-chaine.svg)

Chaque rôle a son programme, à installer sur sa carte. Une carte programmée en Arduino peut tenir un des rôles (voir [Réseaux de cartes](/docs/software/micropython/parcours/scenarios)).

**Matériel** : six cartes V1c, V1b ou V1a, une par rôle, chacune avec sa [pile radio](/docs/software/preparer/pile-radio).

## Les messages échangés

[![STeaMi-P1 envoie 114 mm. Le relais R1, à portée, répète le message ; le relais R2, plus loin, le répète à son tour ; STeaMi-P2, hors de portée de P1, le reçoit après deux relais et allume sa LED rouge. Un relais jette un message déjà vu ou déjà passé par 3 relais.](/img/diagrams/scenario-3-trajet.svg)](pathname:///img/diagrams/scenario-3-trajet.svg)

Les messages font 6 octets (émetteur, destinataire, numéro de séquence, nombre de relais traversés, distance en mm), masqués par un XOR avec 0x5A, après l'identifiant de fabricant 0xFFFF. Le format est dans `mesh.py`, le code commun des périphériques dans `peripheral_base.py`, copiés dans le dossier de chacune des six cartes (voir par exemple <LienSample id="activites/scenario-3-peripheral-1" />). Une annonce BLE tient en 31 octets au plus : le message est codé en binaire plutôt qu'en JSON, et le XOR n'est pas un vrai chiffrement.

## Mettre en route {#mise-en-route}

Lancer les cartes une par une, dans cet ordre, et vérifier chacune avant de passer à la suivante :

1. **Les périphériques** [P1](/docs/software/micropython/parcours/scenarios/scenario-3/peripherique-1), [P2](/docs/software/micropython/parcours/scenarios/scenario-3/peripherique-2) et [P3](/docs/software/micropython/parcours/scenarios/scenario-3/peripherique-3) : leur écran montre leur nom. Leur LED reste éteinte, car ils n'écoutent que les relais.
2. **[Le relais R1](/docs/software/micropython/parcours/scenarios/scenario-3/relais-1)** : approcher la main du capteur de P1. La LED rouge de P2 s'allume.
3. **Les relais** [R2](/docs/software/micropython/parcours/scenarios/scenario-3/relais-2) et [R3](/docs/software/micropython/parcours/scenarios/scenario-3/relais-3) : éloigner les cartes. Les relais font passer les messages plus loin.

## Les rôles {#roles}

Un rôle par carte, un programme par rôle :

<AccueilCartes cartes={cartes} />
