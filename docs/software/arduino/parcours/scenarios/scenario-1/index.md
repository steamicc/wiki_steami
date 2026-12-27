---
title: 'Scénario 1 : trois cartes'
sidebar_position: 1
description: 'Un capteur, un relais, un actionneur.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Capteur',
texte: "Il mesure une distance et l'annonce chaque seconde.",
image: '/img/software/arduino/activites/scenario-1-peripheral-1-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : STeaMi-S, puis Moi : 105 et I: 0.0 mA",
lien: '/docs/software/arduino/parcours/scenarios/scenario-1/capteur',
ancres: ['scenario-1-peripheral-1'],
},
{
titre: 'Relais',
texte: 'Il transforme la distance en une commande : proche ou loin.',
image: '/img/software/arduino/activites/scenario-1-relay-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : STeaMi-R en haut et I: 0.0 mA",
lien: '/docs/software/arduino/parcours/scenarios/scenario-1/relais',
ancres: ['scenario-1-relay'],
},
{
titre: 'Actionneur',
texte: 'Il allume sa LED en vert ou en rouge selon la commande.',
image: '/img/software/arduino/activites/scenario-1-peripheral-2-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : STeaMi-A en haut et I: 0.0 mA",
lien: '/docs/software/arduino/parcours/scenarios/scenario-1/actionneur',
ancres: ['scenario-1-peripheral-2'],
},
];

<!-- cspell:ignore activites projets -->

# Scénario 1 : trois cartes

Trois cartes forment une chaîne : le capteur `STeaMi-S` annonce une distance, le relais `STeaMi-R` en tire une commande, et l'actionneur `STeaMi-A` fait clignoter sa LED selon cette commande. La commande vaut 1 (LED verte) quand un objet est à 300 mm au plus du capteur, et 0 (LED rouge) au-delà ou quand le capteur ne voit rien.

[![Trois cartes reliées par radio. Le capteur STeaMi-S est à plat, une main au-dessus. Main proche : il annonce 114 mm, le relais STeaMi-R annonce le code 1, et l'actionneur STeaMi-A allume sa LED verte. Main loin : 450 mm, code 0, LED rouge.](/img/diagrams/scenario-1-chaine.svg)](pathname:///img/diagrams/scenario-1-chaine.svg)

Chaque rôle a son croquis, à envoyer sur sa carte. Il existe en deux versions, à lire dans cet ordre : la **version simplifiée** utilise la classe `SteamiRadio` de la bibliothèque STeaMi, la **version complète** écrit tout avec STM32duinoBLE. Les trois langages se comprennent : une carte programmée en MicroPython ou en blocs peut tenir un des rôles (voir [Réseaux de cartes](/docs/software/arduino/parcours/scenarios)).

**Matériel** : trois cartes V1c, V1b ou V1a, une par rôle, chacune avec sa [pile radio](/docs/software/preparer/pile-radio).

:::warning Ne pas mêler les scénarios

Le code 0 veut dire « loin » dans le scénario 1 et « proche » dans le scénario 2. Ne pas faire tourner les deux scénarios à portée l'un de l'autre.

:::

## Le code échangé

| Carte      | Ce qu'elle annonce              | Ce que cela veut dire                                                    |
| ---------- | ------------------------------- | ------------------------------------------------------------------------ |
| `STeaMi-S` | la distance en mm, sur 2 octets | −1 : le capteur ne voit rien                                             |
| `STeaMi-R` | la commande, sur 1 octet        | 1 : objet à 300 mm au plus, LED verte ; 0 : plus loin ou rien, LED rouge |

L'actionneur n'annonce rien.

## Mettre en route {#mise-en-route}

Lancer les cartes une par une, dans cet ordre, et vérifier chacune avant de passer à la suivante :

1. **[Le capteur](/docs/software/arduino/parcours/scenarios/scenario-1/capteur)** : son écran montre la distance, après `Moi :`.
2. **[Le relais](/docs/software/arduino/parcours/scenarios/scenario-1/relais)** : approcher la main du capteur. La LED du relais passe au vert à 300 mm ou moins, au rouge au-delà.
3. **[L'actionneur](/docs/software/arduino/parcours/scenarios/scenario-1/actionneur)** : sa LED suit celle du relais.

## Les rôles {#roles}

Un rôle par carte, un croquis par rôle :

<AccueilCartes cartes={cartes} />
