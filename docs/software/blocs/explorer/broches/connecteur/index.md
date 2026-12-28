---
title: Broches du connecteur edge
sidebar_position: 1
description: Lire et écrire les broches du connecteur edge de la carte STeaMi avec les blocs, en numérique, en analogique et en PWM.
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Entrée analogique',
texte: "Lire une tension, par exemple celle d'un potentiomètre.",
image: '/img/software/io/broches-v1c.webp',
alt: 'Le connecteur edge de la carte STeaMi V1c',
lien: '/docs/software/blocs/explorer/broches/connecteur/entree-analogique',
ancres: ['entrée-analogique'],
},
{
titre: 'Sortie PWM',
texte: 'Faire varier une luminosité ou une vitesse.',
image: '/img/software/io/broches-v1c.webp',
alt: 'Le connecteur edge de la carte STeaMi V1c',
lien: '/docs/software/blocs/explorer/broches/connecteur/pwm',
ancres: ['sortie-pwm'],
},
{
titre: 'Sortie numérique',
texte: 'Mettre une broche à 0 ou à 3,3 V.',
image: '/img/software/io/broches-v1c.webp',
alt: 'Le connecteur de la carte STeaMi V1c et ses broches',
lien: '/docs/software/blocs/explorer/broches/connecteur/sortie-numerique',
},
{
titre: 'Entrée numérique',
texte: 'Lire un contact branché sur une broche.',
image: '/img/software/io/broches-v1c.webp',
alt: 'Le connecteur de la carte STeaMi V1c et ses broches',
lien: '/docs/software/blocs/explorer/broches/connecteur/entree-numerique',
},
];

Les blocs de <Selon vittascience="Entrées/Sorties › Broches" makecode="Broches" /> lisent et écrivent les broches du connecteur, pour un montage branché sur la carte.

<ChoixEditeur />

<AccueilCartes cartes={cartes} />

## Sortie numérique

<Vittascience>

Le bloc **écrire l'état … sur la broche numérique …**, avec le bloc **HAUT (1)**, met la broche à 3,3 V ; avec **BAS (0)**, à 0 V.

</Vittascience>

<MakeCode>

Le bloc **écrire … sur la broche …** met la broche à 3,3 V avec **1**, à 0 V avec **0**.

</MakeCode>

## Entrée numérique

<Vittascience>

Le bloc **état de la broche numérique …** vaut 1 ou 0 selon la tension sur la broche. Pour un bouton branché entre la broche et GND, **lire l'état de la broche … avec résistance de tirage** (P0 à P7, dans **Entrées/Sorties › STeaMi**) tire la broche vers le haut : elle vaut 1 au repos et 0 quand le bouton est appuyé. **lire l'impulsion (μs) de l'état … sur la broche …** mesure la durée d'une impulsion.

</Vittascience>

<MakeCode>

Le bloc **état de la broche …** vaut 1 ou 0 selon la tension sur la broche. Pour un bouton branché entre la broche et GND, placer **tirer la broche … vers 3V3** dans **au démarrage** : la broche vaut 1 au repos et 0 quand le bouton est appuyé. **quand la broche … passe à …** lance des blocs au moment où elle passe à 0, ou à 1, sans boucle.

</MakeCode>

## Donner un nom à une broche

<Vittascience>

Quand un programme utilise une broche à plusieurs endroits, la ranger dans une variable au démarrage : le nom dit à quoi elle sert, et le numéro n'est écrit qu'une fois. Ces blocs sont dans **Entrées/Sorties › STeaMi**, groupe **Broches** :

| Bloc                                                   | Ce qu'il fait                                                           |
| ------------------------------------------------------ | ----------------------------------------------------------------------- |
| **affecter à** `led` **la valeur broche P0 en sortie** | range la broche dans la variable `led` ; à placer dans **Au démarrage** |
| **allumer la broche …**, **éteindre la broche …**      | met la sortie à 1 ou à 0                                                |
| **mettre la broche … à …**                             | met la sortie à la valeur donnée, 0 ou 1                                |
| **niveau de la broche …**                              | donne l'état de la broche, 0 ou 1                                       |

Exemple : une LED branchée sur P0, en série avec une résistance de 220 ohms, vers GND, clignote.

<img src="/img/software/blocs/io-broche-variable.webp" alt="Programme en blocs : au démarrage, affecter à led la valeur broche P0 en sortie ; répéter indéfiniment, allumer la broche led, attendre 500 millisecondes, éteindre la broche led, attendre 500 millisecondes" width="420" />

Le même programme en MicroPython, à ouvrir en blocs avec **Ouvrir dans Vittascience** :

```python run
from machine import Pin
import utime

led = Pin('P0', Pin.OUT)

while True:
    led.on()
    utime.sleep_ms(500)
    led.off()
    utime.sleep_ms(500)
```

Pour une entrée, choisir un autre mode à la place de **sortie** dans le bloc **broche**, puis lire **niveau de la broche**.

</Vittascience>

<MakeCode>

MakeCode n'a pas de bloc pour ranger une broche dans une variable : le numéro se choisit dans le menu de chaque bloc. Pour ne l'écrire qu'une fois, créer une fonction (**Avancé › Fonctions**) dont le nom dit à quoi sert la broche, par exemple `allumer_led`, et y placer **écrire 1 sur la broche P0**. Le programme utilise ensuite **appel allumer_led**.

Exemple : une LED branchée sur P0, en série avec une résistance de 220 ohms, vers GND, clignote. Dans **répéter indéfiniment**, placer dans l'ordre :

1. **écrire 1 sur la broche P0** ;
2. **pause 500 ms** ;
3. **écrire 0 sur la broche P0** ;
4. **pause 500 ms**.

</MakeCode>
