---
title: Boussole
sidebar_position: 1
description: Lire le cap et la direction de la boussole de la carte STeaMi, et l'étalonner, avec les blocs.
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Le cap, carte à plat',
texte: "La direction du nord, la carte posée ou tenue à l'horizontale.",
image: '/img/software/blocs/boussole-cap-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : une rose des vents avec N à gauche, E en haut, S à droite et W en bas, l'aiguille vers N",
lien: '/docs/software/blocs/explorer/mouvement/boussole/a-plat',
ancres: ['carte-tenue-à-plat'],
},
{
titre: 'Le cap, carte inclinée',
texte: "Corriger l'inclinaison avec l'accéléromètre.",
image: '/img/software/micropython/jumelles/ecran-boussole-v1c.webp',
alt: "Une rose des vents sur l'écran rond",
lien: '/docs/software/blocs/explorer/mouvement/boussole/inclinee',
ancres: ['carte-tenue-inclinée'],
},
{
titre: 'Enregistrer le champ magnétique',
texte: 'Une ligne par seconde, sur les trois axes.',
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c vue de dessus',
lien: '/docs/software/blocs/explorer/mouvement/boussole/journal',
},
];

# Boussole : magnétomètre

Le magnétomètre LIS2MDL mesure le champ magnétique autour de la carte, et ses blocs en déduisent la direction du nord. Pour un cap juste, il faut d'abord l'étalonner, comme l'explique [Le cap, carte à plat](/docs/software/blocs/explorer/mouvement/boussole/a-plat#calibration).

<ChoixEditeur />

<Vittascience>

| Bloc (Capteurs › STeaMi)                                      | Ce qu'il donne                                                                         |
| ------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| **[LIS2MDL] cap (°)**, choix **cap**                          | de 0 à 360°, 0° quand le haut de l'écran pointe vers le nord                           |
| **[LIS2MDL] cap (°)**, choix **cap corrigé de l'inclinaison** | le même cap, qui reste juste avec la carte penchée                                     |
| **[LIS2MDL] direction**                                       | un texte : `N`, `NE`, `E`, `SE`, `S`, `SW`, `W` ou `NW`                                |
| **[LIS2MDL] champ magnétique axe …**                          | le champ mesuré sur un axe, en µT                                                      |
| **[…] force totale**, choix **LIS2MDL - magnétomètre**        | l'intensité du champ, en µT                                                            |
| **[LIS2MDL] calibrer (…) pendant … s et …**                   | l'étalonnage de la boussole ; sa variante qui finit par **: réussi** dit s'il a réussi |

</Vittascience>

<MakeCode>

| Bloc (Capteurs)                              | Ce qu'il donne                                                                                        |
| -------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| **cap de la boussole (°)**                   | de 0 à 360°, 0° quand le haut de l'écran pointe vers le nord                                          |
| **cap de la boussole (°) carte penchée oui** | le même cap, qui reste juste avec la carte penchée ; **carte penchée** s'ajoute avec le **+** du bloc |
| **direction de la boussole**                 | un texte : `N`, `NE`, `E`, `SE`, `S`, `SW`, `W` ou `NW`                                               |
| **champ magnétique … (µT)**                  | le champ mesuré sur l'axe **x**, **y** ou **z**, ou son **intensité**                                 |
| **étalonner la boussole pendant … s**        | l'étalonnage de la boussole ; le **+** du bloc permet de l'enregistrer dans la carte                  |
| **l'étalonnage a réussi**                    | vrai quand le dernier étalonnage du programme a réussi                                                |

</MakeCode>

<AccueilCartes cartes={cartes} />

## Le champ magnétique

Le bloc <Selon vittascience="[LIS2MDL] champ magnétique axe …" makecode="champ magnétique … (µT)" /> donne la mesure sur un axe, et <Selon vittascience="[…] force totale" makecode="son choix intensité" />, l'intensité du champ, en microteslas. Le champ terrestre vaut de 25 à 65 µT, mais la carte elle-même ajoute le sien, souvent plus fort : c'est ce que corrige l'étalonnage. Approcher un aimant de la carte fait monter l'intensité.

## Avec le pilote LIS2MDL

Le pilote LIS2MDL donne accès à ce que les blocs ne proposent pas, comme la calibration en deux dimensions et le champ brut. Il n'a pas de bloc : il se programme en MicroPython, voir [Avec le pilote LIS2MDL](/docs/software/micropython/explorer/mouvement/boussole/pilote).

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/explorer/mouvement/boussole) et [en Arduino](/docs/software/arduino/explorer/mouvement/boussole).
