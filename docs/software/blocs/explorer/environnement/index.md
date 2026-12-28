---
title: Température, humidité, pression
sidebar_position: 6
description: Mesurer la température, l'humidité, la pression et le point de rosée avec les blocs de la carte STeaMi.
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore lhumidité -->

export const cartes = [
{
titre: "Mesurer la température, l'humidité et la pression",
texte: "La température et l'humidité sur l'écran, les trois mesures dans la console.",
image: '/img/software/blocs/environnement-mesures-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : Météo en titre, 26.8 °C au centre, une barre remplie au quart en bas",
lien: '/docs/software/blocs/explorer/environnement/mesurer',
ancres: ['mesurer-la-température-lhumidité-et-la-pression'],
},
{
titre: 'Le point de rosée',
texte: 'La température à laquelle la buée apparaît.',
image: '/img/software/micropython/jumelles/ecran-humidite-v1c.webp',
alt: "L'écran rond affiche l'humidité au-dessus d'une barre",
lien: '/docs/software/blocs/explorer/environnement/point-de-rosee',
ancres: ['le-point-de-rosée'],
},
{
titre: "Une alarme d'humidité",
texte: "Deux bips quand l'air devient trop humide.",
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c vue de dessus',
lien: '/docs/software/blocs/explorer/environnement/alarme',
},
{
titre: "Enregistrer l'humidité et la température",
texte: 'Une ligne toutes les cinq secondes, à ouvrir dans un tableur.',
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c vue de dessus',
lien: '/docs/software/blocs/explorer/environnement/journal',
},
];

# Température, humidité, pression

La carte mesure la température, l'humidité et la pression de l'air. Ses blocs donnent aussi deux valeurs calculées : l'altitude et le point de rosée.

<ChoixEditeur />

<Vittascience>

| Bloc (Capteurs › STeaMi)                                                 | Ce qu'il donne                                                                        |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| **[BME280] humidité**, choix **humidité** ou **température**             | l'humidité relative, de 0 à 100 %, ou la température de l'air près de la carte, en °C |
| **[BME280] pression**, choix **pression** ou **température**             | la pression de l'air, en hPa, ou la température                                       |
| **[BME280] altitude (m) pour une pression au niveau de la mer de … hPa** | l'altitude qu'on déduit de la pression                                                |
| **[BME280] point de rosée (°C)**                                         | la température à laquelle l'humidité de l'air se condenserait                         |

Sur une V1a ou une V1b, les mêmes blocs s'appellent **[WSEN_HIDS] humidité** et **[WSEN_PADS] pression** : voir [Quel composant pour quelle fonction](/docs/software/blocs/explorer/avance/carte/toutes-les-cartes#quel-composant-pour-quelle-fonction).

</Vittascience>

<MakeCode>

| Bloc (Capteurs)           | Ce qu'il donne                                                                                   |
| ------------------------- | ------------------------------------------------------------------------------------------------ |
| **température (°C)**      | la température de l'air près de la carte                                                         |
| **humidité relative (%)** | l'humidité de l'air, de 0 à 100 %                                                                |
| **pression (hPa)**        | la pression de l'air                                                                             |
| **altitude (m)**          | l'altitude qu'on déduit de la pression ; le **+** du bloc ajoute la pression au niveau de la mer |
| **point de rosée (°C)**   | la température à laquelle l'humidité de l'air se condenserait                                    |

Ces blocs portent les mêmes noms sur les trois révisions de la carte.

</MakeCode>

<AccueilCartes cartes={cartes} />

## Avec les pilotes BME280, WSEN-HIDS et WSEN-PADS

Les pilotes BME280, WSEN-HIDS et WSEN-PADS donnent accès à ce que les blocs ne proposent pas, comme les modes de mesure et la fréquence des mesures. Ils n'ont pas de bloc : ils se programment en MicroPython, voir [Avec les pilotes BME280, WSEN-HIDS et WSEN-PADS](/docs/software/micropython/explorer/environnement/pilote).

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/explorer/environnement) et [en Arduino](/docs/software/arduino/explorer/environnement).
