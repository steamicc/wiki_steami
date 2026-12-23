---
title: Un programme pour toutes les cartes
sidebar_position: 2
description: 'Le même programme sur V1a, V1b et V1c.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';
import EssayerExemple from '@site/src/components/EssayerExemple';

export const suite = [
{
titre: 'Toutes les classes',
texte: 'Le composant de chaque classe, et sa valeur quand il manque.',
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c vue de dessus',
lien: '/docs/software/arduino/explorer/avance/carte/classes',
ancres: ['la-forme-commune', 'quel-composant-pour-quelle-fonction'],
},
{
titre: 'Les pilotes partagés',
texte: "Un réglage que les classes n'offrent pas.",
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c vue de dessus',
lien: '/docs/software/arduino/explorer/avance/carte/pilotes-partages',
ancres: ['aller-plus-loin--les-drivers-partagés'],
},
];

# Un programme pour toutes les cartes

Une V1c n'a pas les mêmes capteurs qu'une V1a ou une V1b. Un programme n'a pas à s'en occuper : il demande une température, et la classe `SteamiTemperature` choisit le capteur présent sur la carte.

Ce programme affiche chaque seconde la température, la pression, l'altitude et la distance, sur les trois cartes :

```cpp file=.external/arduino-steami-sample/examples/carte/toutes-les-cartes/toutes-les-cartes.ino

```

<EssayerExemple id="carte/toutes-les-cartes" source="sample" />

Il ne cherche pas à savoir sur quelle carte il tourne : la première classe démarrée la reconnaît.

Les autres classes s'utilisent de la même façon. Chaque page d'[Explorer la carte](/docs/software/arduino/explorer) commence par le programme de la sienne.

## Savoir sur quelle carte on est

Ce programme écrit la version de la carte dans le moniteur série et sur l'écran, puis dit si elle mesure la distance :

```cpp file=.external/arduino-steami-sample/examples/carte/version/version.ino

```

<EssayerExemple id="carte/version" source="sample" />

![Écran rond de 240 pixels d'une V1c : V1c en titre, « distance : oui » en bas](/img/software/blocs/carte-version-v1c.webp)

`Steami.releaseName()` donne la version en texte, et `Steami.has(SteamiFunction::DISTANCE)` dit si la carte possède la fonction. Le croquis n'écrit qu'une fois : si le moniteur série est ouvert trop tard, appuyer sur Reset.

## Quand une fonction manque

Une V1c n'a pas de capteur de lumière, par exemple. Le programme ne s'arrête pas pour autant :

- `begin()` renvoie `false`, et [un message](/docs/software/arduino/explorer/avance/carte/messages) explique pourquoi ;
- les lectures renvoient une valeur qui signale l'absence : `NAN` pour une température, 0 pour la lumière. Le tableau [Valeur si la fonction manque](./classes.md#quand-une-fonction-manque) les donne toutes.

Tester `begin()` avant d'afficher une mesure évite de prendre cette valeur pour une vraie.

## Aller plus loin

<AccueilCartes cartes={suite} />
