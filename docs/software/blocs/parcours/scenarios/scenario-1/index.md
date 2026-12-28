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
image: '/img/software/micropython/activites/scenario-1-peripheral-1-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : STeaMi-S, puis Moi : 114 et I: 0.0 mA",
lien: '/docs/software/blocs/parcours/scenarios/scenario-1/capteur',
ancres: ['scenario-1-peripheral-1'],
},
{
titre: 'Relais',
texte: 'Il transforme la distance en une commande : proche ou loin.',
image: '/img/software/micropython/activites/scenario-1-relay-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : STeaMi-R en haut et I: 0.0 mA",
lien: '/docs/software/blocs/parcours/scenarios/scenario-1/relais',
ancres: ['scenario-1-relay'],
},
{
titre: 'Actionneur',
texte: 'Il allume sa LED en vert ou en rouge selon la commande.',
image: '/img/software/micropython/activites/scenario-1-peripheral-2-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : STeaMi-A en haut et I: 0.0 mA",
lien: '/docs/software/blocs/parcours/scenarios/scenario-1/actionneur',
ancres: ['scenario-1-peripheral-2'],
},
];

<!-- cspell:ignore activites projets -->

# Scénario 1 : trois cartes

Trois cartes forment une chaîne : le capteur `STeaMi-S` annonce une distance, le relais `STeaMi-R` en tire une commande, et l'actionneur `STeaMi-A` allume sa LED selon cette commande. La commande vaut 1 (LED verte) quand un objet est à 300 mm au plus du capteur, et 0 (LED rouge) au-delà ou quand le capteur ne voit rien. Chaque rôle a son programme, avec le nom de la carte écrit dedans.

[![Trois cartes reliées par radio. Le capteur STeaMi-S est à plat, une main au-dessus. Main proche : il annonce 114 mm, le relais STeaMi-R annonce le code 1, et l'actionneur STeaMi-A allume sa LED verte. Main loin : 450 mm, code 0, LED rouge.](/img/diagrams/scenario-1-chaine.svg)](pathname:///img/diagrams/scenario-1-chaine.svg)

:::warning Ne pas mêler les scénarios

Le code 0 veut dire « loin » dans le scénario 1 et « proche » dans le scénario 2. Ne pas faire tourner les deux scénarios à portée l'un de l'autre.

:::

<ChoixEditeur />

**Matériel** : trois cartes, une par rôle, chacune avec la [pile radio](/docs/software/preparer/pile-radio) (voir [Réseaux de cartes](/docs/software/blocs/parcours/scenarios)).

## Le code échangé

| Carte      | Ce qu'elle annonce              | Ce que cela veut dire                                                    |
| ---------- | ------------------------------- | ------------------------------------------------------------------------ |
| `STeaMi-S` | la distance en mm, sur 2 octets | −1 : le capteur ne voit rien                                             |
| `STeaMi-R` | la commande, sur 1 octet        | 1 : objet à 300 mm au plus, LED verte ; 0 : plus loin ou rien, LED rouge |

L'actionneur n'annonce rien.

<MakeCode>

Avec MakeCode, une valeur annoncée occupe toujours 2 octets. Cela ne change rien à l'échange : les autres cartes lisent le même nombre.

</MakeCode>

## Mettre en route {#mise-en-route}

Lancer les cartes une par une, dans cet ordre, et vérifier chacune avant de passer à la suivante :

1. **[Le capteur](/docs/software/blocs/parcours/scenarios/scenario-1/capteur)** : son écran montre la distance, après `Moi :`.
2. **[Le relais](/docs/software/blocs/parcours/scenarios/scenario-1/relais)** : approcher la main du capteur. La LED du relais passe au vert à 300 mm ou moins, au rouge au-delà.
3. **[L'actionneur](/docs/software/blocs/parcours/scenarios/scenario-1/actionneur)** : sa LED suit celle du relais.

## Les rôles {#roles}

Un rôle par carte, un programme par rôle :

<AccueilCartes cartes={cartes} />

**Différences avec MicroPython** : chaque carte annonce ou écoute sans arrêt, et une seule boucle fait tout le travail. Le relais garde son annonce tant que le capteur parle, au lieu d'annoncer 500 ms par distance reçue. Les cartes se reconnaissent à leur nom exact. Voir le [scénario 1 en MicroPython](/docs/software/micropython/parcours/scenarios/scenario-1).
