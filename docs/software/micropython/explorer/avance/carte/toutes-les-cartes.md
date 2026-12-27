---
title: Un programme pour toutes les cartes
sidebar_position: 2
description: 'Le même programme sur V1a, V1b et V1c.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const suite = [
{
titre: 'Toutes les classes',
texte: 'Le composant de chaque classe, et sa valeur quand il manque.',
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c vue de dessus',
lien: '/docs/software/micropython/explorer/avance/carte/classes',
ancres: ['la-forme-commune', 'quel-composant-pour-quelle-fonction'],
},
{
titre: 'Les pilotes partagés',
texte: "Un réglage que les classes n'offrent pas.",
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c vue de dessus',
lien: '/docs/software/micropython/explorer/avance/carte/pilotes-partages',
ancres: ['aller-plus-loin--les-drivers-partagés'],
},
];

# Un programme pour toutes les cartes

![Trois musiciens jouent la même partition au violon, au tambour et à la flûte](/img/software/explorer/carte-toutes-les-cartes-banniere.webp)

Une V1c n'a pas les mêmes capteurs qu'une V1a ou une V1b. Un programme n'a pas à s'en occuper : il demande une température, et la classe `Temperature` choisit le capteur présent sur la carte.

Ce programme affiche chaque seconde la température, la pression, l'altitude et la distance, sur les trois cartes :

```python file=.external/micropython-steami-sample/examples/carte/toutes-les-cartes/main.py

```

**Dossier** : <LienSample id="carte/toutes-les-cartes" />.

## Essayer

[![Le même programme lit la température avec le BME280 sur une V1c, avec le WSEN-HIDS sur une V1a ou une V1b](/img/diagrams/avance-carte-toutes.svg)](pathname:///img/diagrams/avance-carte-toutes.svg)

1. Lancer le programme : la console écrit `Capteur de température : BME280` sur une V1c, `WSEN-HIDS` sur une V1a ou une V1b.
2. Une ligne s'écrit ensuite chaque seconde, avec les quatre mesures. Poser la carte à plat, écran vers le haut, et approcher une main au-dessus du capteur de distance, juste à droite de l'écran : la distance baisse.
3. Avec une carte d'une autre version, lancer le même programme sans rien changer : les mêmes lignes s'écrivent, seul le nom du capteur de température change.
4. Le programme tourne sans fin : l'arrêter avec Ctrl-C, ou **Arrêter** sur le wiki.

## Comment ça marche

Le programme ne cherche pas à savoir sur quelle carte il tourne : la première classe démarrée la reconnaît.

Les autres classes s'utilisent de la même façon. Chaque page d'[Explorer la carte](/docs/software/micropython/explorer) commence par le programme de la sienne.

## Savoir sur quelle carte on est

Ce programme écrit la version de la carte dans la console et sur l'écran, puis dit si elle mesure la distance :

```python file=.external/micropython-steami-sample/examples/carte/version/main.py

```

**Dossier** : <LienSample id="carte/version" />.

### Essayer la version

1. Lancer le programme : la console écrit la version, `V1c` par exemple, et l'écran la montre en titre, avec « distance : oui ».
2. Remplacer `Function.DISTANCE` par `Function.LIGHT`, et « distance » par « lumière » dans les deux textes, puis relancer. Sur une V1c, l'écran affiche « lumière : non » : elle n'a pas de capteur de lumière.

![Écran rond de 240 pixels d'une V1c : V1c en titre, « distance : oui » en bas](/img/software/blocs/carte-version-v1c.webp)

`Steami.release_name()` donne la version en texte (`"V1c"`, ou `"unknown"` si aucun capteur n'a répondu), et `Steami.has(Function.DISTANCE)` dit si la carte possède la fonction.

## Quand une fonction manque

Une V1c n'a pas de capteur de lumière, par exemple. Le programme ne s'arrête pas pour autant :

- `begin()` renvoie `False`, et [un message](/docs/software/micropython/explorer/avance/carte/messages) explique pourquoi ;
- les lectures renvoient une valeur qui signale l'absence : `nan` pour une température, 0 pour la lumière. Le tableau [Valeur si la fonction manque](./classes.md#quand-une-fonction-manque) les donne toutes.

Tester `begin()` avant d'afficher une mesure évite de prendre cette valeur pour une vraie.

## Aller plus loin

<AccueilCartes cartes={suite} />
