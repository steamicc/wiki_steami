---
title: Batterie
sidebar_position: 8
description: Lire la charge, la tension et l'état de la batterie de la carte STeaMi avec les blocs.
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore létat -->

export const cartes = [
{
titre: 'Lire la charge, la tension et le courant',
texte: "La charge sur une jauge à l'écran, la tension dans la console.",
image: '/img/software/blocs/batterie-charge-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : Batterie en titre, une jauge circulaire remplie de 0 à 100",
lien: '/docs/software/blocs/explorer/batterie/charge',
ancres: ['lire-la-charge-la-tension-et-létat-de-charge'],
},
{
titre: 'Une alarme de batterie faible',
texte: 'La LED clignote à 20 %, le buzzer sonne à 5 %.',
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c vue de dessus',
lien: '/docs/software/blocs/explorer/batterie/alarme',
},
{
titre: 'Enregistrer la batterie',
texte: 'Une ligne par minute, pour tracer la durée d’une charge.',
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c vue de dessus',
lien: '/docs/software/blocs/explorer/batterie/journal',
},
];

# Batterie

La jauge de batterie de la carte mesure la batterie branchée sur la carte. Sans batterie, quand la carte vit sur l'USB seul, la jauge ne répond pas et ses blocs renvoient 0. Deux blocs de **Capteurs › STeaMi** ont un menu qui choisit la mesure.

| Choix du bloc **[BQ27441] état de charge (%)** | Ce qu'il donne                         |
| ---------------------------------------------- | -------------------------------------- |
| état de charge (%)                             | de 0 à 100 %                           |
| tension (mV)                                   | autour de 4200 mV batterie pleine      |
| courant moyen (mA)                             | positif en charge, négatif en décharge |
| capacité totale (mAh), capacité restante (mAh) | l'énergie disponible                   |

| Choix du bloc **[BQ27441] tension (V)** | Ce qu'il donne                                                                                      |
| --------------------------------------- | --------------------------------------------------------------------------------------------------- |
| tension (V)                             | autour de 4,2 V batterie pleine                                                                     |
| temps restant (min)                     | le temps avant la décharge complète, au courant du moment ; -1 quand la batterie ne se décharge pas |
| état de santé (%)                       | la capacité de la batterie comparée à celle d'une batterie neuve                                    |
| température                             | la température de la batterie, en °C                                                                |

Le bloc **[BQ27441] en charge** vaut vrai pendant la charge par le câble USB.

<AccueilCartes cartes={cartes} />

## Capacité, santé et temps restant

Les autres choix des deux blocs se lisent de la même façon. Le temps restant n'a de sens que câble USB débranché, quand la carte vit sur sa batterie : câble USB branché, il vaut -1.

## Avec le pilote BQ27441

Les blocs passent par la couche `steami`, qui choisit le composant de la carte. Le pilote BQ27441 donne accès à ce qu'elle ne propose pas, comme le suivi détaillé de la charge et de la décharge. Il n'a pas de bloc : il se programme en MicroPython, voir [Avec le pilote BQ27441](/docs/software/micropython/explorer/batterie/pilote).

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/explorer/batterie) et [en Arduino](/docs/software/arduino/explorer/batterie).
