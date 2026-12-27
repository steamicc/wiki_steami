---
title: 'Scénario 2 : deux relais'
sidebar_position: 2
description: "L'information passe par deux relais."
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Capteur',
texte: "Il mesure une distance et l'annonce chaque seconde.",
image: '/img/software/arduino/activites/scenario-2-peripheral-1-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : STeaMi-S, puis Moi : 105 et I: 0.0 mA",
lien: '/docs/software/arduino/parcours/scenarios/scenario-2/capteur',
ancres: ['scenario-2-peripheral-1'],
},
{
titre: 'Premier relais',
texte: 'Il classe la distance en trois niveaux.',
image: '/img/software/arduino/activites/scenario-2-relay-1-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : STeaMi-R1 en haut et I: 0.0 mA",
lien: '/docs/software/arduino/parcours/scenarios/scenario-2/relais-1',
ancres: ['scenario-2-relay-1'],
},
{
titre: 'Second relais',
texte: 'Il répète le code du premier relais.',
image: '/img/software/arduino/activites/scenario-2-relay-2-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : STeaMi-R2 en haut et E:0.00 mA",
lien: '/docs/software/arduino/parcours/scenarios/scenario-2/relais-2',
ancres: ['scenario-2-relay-2'],
},
{
titre: 'Actionneur',
texte: 'Il allume sa LED en rouge, vert ou bleu selon le code.',
image: '/img/software/arduino/activites/scenario-2-peripheral-2-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : STeaMi-A en haut et I: 0.0 mA",
lien: '/docs/software/arduino/parcours/scenarios/scenario-2/actionneur',
ancres: ['scenario-2-peripheral-2'],
},
];

<!-- cspell:ignore activites projets -->

# Scénario 2 : deux relais

Quatre cartes forment une chaîne plus longue : le capteur `STeaMi-S` annonce une distance, le premier relais `STeaMi-R1` la classe en trois niveaux, le second relais `STeaMi-R2` répète ce code, et l'actionneur `STeaMi-A`, qui n'écoute que `STeaMi-R2`, fait clignoter sa LED. Le code vaut 0 sous 300 mm (LED rouge), 1 de 300 à 600 mm (LED verte) et 2 au-delà ou quand le capteur ne voit rien (LED bleue).

[![Quatre cartes reliées par radio. Le capteur STeaMi-S mesure 114 mm et l'annonce ; le premier relais STeaMi-R1 en fait le code 0 ; le second relais STeaMi-R2 répète 0 ; l'actionneur STeaMi-A allume sa LED rouge. Code 0 : moins de 300 mm, LED rouge. Code 1 : de 300 à 600 mm, LED verte. Code 2 : plus loin ou rien devant, LED bleue.](/img/diagrams/scenario-2-chaine.svg)](pathname:///img/diagrams/scenario-2-chaine.svg)

Chaque rôle a son croquis, à envoyer sur sa carte. Il existe en deux versions, à lire dans cet ordre : la **version simplifiée** utilise la classe `SteamiRadio` de la bibliothèque STeaMi, la **version complète** écrit tout avec STM32duinoBLE. Les trois langages se comprennent : une carte programmée en MicroPython ou en blocs peut tenir un des rôles (voir [Réseaux de cartes](/docs/software/arduino/parcours/scenarios)).

**Matériel** : quatre cartes V1c, V1b ou V1a, une par rôle, chacune avec sa [pile radio](/docs/software/preparer/pile-radio).

:::warning Ne pas mêler les scénarios

Le code 0 veut dire « loin » dans le scénario 1 et « proche » dans le scénario 2. Ne pas faire tourner les deux scénarios à portée l'un de l'autre.

:::

## Le code échangé

| Carte       | Ce qu'elle annonce              | Ce que cela veut dire                         |
| ----------- | ------------------------------- | --------------------------------------------- |
| `STeaMi-S`  | la distance en mm, sur 2 octets | −1 : le capteur ne voit rien                  |
| `STeaMi-R1` | le code, sur 1 octet            | 0 : LED rouge ; 1 : LED verte ; 2 : LED bleue |
| `STeaMi-R2` | le même code, sur 1 octet       | comme `STeaMi-R1`                             |

L'actionneur n'annonce rien.

## Mettre en route {#mise-en-route}

Lancer les cartes une par une, dans cet ordre, et vérifier chacune avant de passer à la suivante :

1. **[Le capteur](/docs/software/arduino/parcours/scenarios/scenario-2/capteur)** : son écran montre la distance, après `Moi :`.
2. **[Le premier relais](/docs/software/arduino/parcours/scenarios/scenario-2/relais-1)** : approcher et éloigner la main du capteur. La LED du relais passe du rouge au vert, puis au bleu.
3. **[Le second relais](/docs/software/arduino/parcours/scenarios/scenario-2/relais-2)** : sa LED reprend la couleur du premier.
4. **[L'actionneur](/docs/software/arduino/parcours/scenarios/scenario-2/actionneur)** : sa LED suit à son tour, avec le retard des deux relais.

## Les rôles {#roles}

Un rôle par carte, un croquis par rôle :

<AccueilCartes cartes={cartes} />
