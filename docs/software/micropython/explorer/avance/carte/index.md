---
title: Reconnaître la carte
sidebar_position: 0.5
description: 'Savoir quelle version de la carte exécute le programme.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Afficher la carte détectée',
texte: 'La release et les composants trouvés.',
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c vue de dessus',
lien: '/docs/software/micropython/explorer/avance/carte/detectee',
ancres: ['afficher-la-carte-détectée'],
},
{
titre: 'Un programme pour toutes les cartes',
texte: 'Le même programme sur V1a, V1b et V1c.',
image: '/img/software/blocs/carte-version-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : V1c en titre, « distance : oui » en bas",
lien: '/docs/software/micropython/explorer/avance/carte/toutes-les-cartes',
ancres: ['un-programme-pour-toutes-les-cartes'],
},
{
titre: 'Toutes les classes',
texte: 'Le composant de chaque classe, et sa valeur quand il manque.',
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c vue de dessus',
lien: '/docs/software/micropython/explorer/avance/carte/classes',
},
{
titre: 'Forcer la release',
texte: 'Imposer la release quand la détection se trompe.',
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c vue de dessus',
lien: '/docs/software/micropython/explorer/avance/carte/forcer',
ancres: ['forcer-la-release'],
},
{
titre: 'Les pilotes partagés',
texte: "Un réglage que les classes n'offrent pas.",
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c vue de dessus',
lien: '/docs/software/micropython/explorer/avance/carte/pilotes-partages',
},
{
titre: 'Utiliser ses propres pilotes',
texte: "Créer soi-même le pilote d'un composant, sur le bus de la carte.",
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c vue de dessus',
lien: '/docs/software/micropython/explorer/avance/carte/pilotes',
ancres: ['utiliser-ses-propres-drivers'],
},
{
titre: 'Les messages',
texte: 'Ce que veulent dire les codes, de E01 à E31, et que faire.',
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c vue de dessus',
lien: '/docs/software/micropython/explorer/avance/carte/messages',
ancres: ['les-messages'],
},
];

<!-- cspell:ignore colour dbfs readinto -->

# Reconnaître la carte

Les releases V1a, V1b et V1c de la STeaMi n'ont pas les mêmes capteurs d'environnement ni le même écran (voir [Révisions de la carte](/docs/hardware/revisions)). Le paquet `steami`, inclus dans le firmware MicroPython de la carte, fournit l'objet `Steami`, qui :

- reconnaît la release de la carte sur laquelle tourne le programme ;
- crée une seule fois, à la première demande, le pilote des capteurs de la carte, de la jauge de batterie et de l'extenseur du D-PAD (voir [les pilotes partagés](/docs/software/micropython/explorer/avance/carte/pilotes-partages)), sur le bus I²C interne, et le partage avec tout le programme ;
- signale les problèmes par de courts messages codés, comme `E01`.

Des classes par fonction s'appuient sur cet objet : `Temperature`, par exemple, lit la température avec le capteur de la carte, quelle que soit sa release. Il y en a pour les capteurs, le mouvement, la boussole, la lumière, le microphone, les boutons et l'écran (`Screen`). Un même programme peut ainsi tourner sur toutes les cartes. Les pages [Explorer la carte](/docs/software/micropython/explorer) et [Écran](/docs/software/micropython/explorer/ecran) donnent le programme de chaque classe ; cette page et ses sous-pages décrivent ce qu'elles ont en commun.

Les noms s'importent un par un, par exemple `from steami import Function, Steami` : `from steami import *` n'importe rien.

<AccueilCartes cartes={cartes} />

## Comment la carte est reconnue

`Steami.begin()` cherche la release une seule fois, dans cet ordre :

1. **Une release forcée** par le programme (voir [Forcer la release](/docs/software/micropython/explorer/avance/carte/forcer)).
2. **Le code de révision** écrit dans la zone de configuration du DAPLink, par exemple `131` pour une V1c de série (voir [Identifier sa version](/docs/hardware/revisions#identifier-sa-version)). Il n'est lu que si le firmware DAPLink de la carte possède une zone de configuration.
3. **Les capteurs présents** sur le bus I²C interne : le BME280 désigne une V1c ; le WSEN-HIDS, le WSEN-PADS ou l'APDS-9960 désignent une V1a ou une V1b.

Les capteurs ne permettent pas de distinguer une V1a d'une V1b : la release s'affiche alors `V1a/V1b`. Pour ce que fait la bibliothèque, ces deux releases sont identiques.

Un programme n'a pas besoin d'appeler `Steami.begin()` : la première classe démarrée, ou le premier appel à une méthode de `Steami` qui en a besoin, comme `Steami.release_name()` ou `Steami.has()`, reconnaît la carte. Elle écrit alors une ligne dans la console, par exemple `[STeaMi] Board V1c (…)`. La fin de cette ligne indique la source de la réponse, que `Steami.origin()` donne aussi :

| Fin de la ligne                              | `Steami.origin()` | Source                                       |
| -------------------------------------------- | ----------------- | -------------------------------------------- |
| `(forced by Steami.begin())`                 | `"forced"`        | release forcée par le programme              |
| `(read from the board config, revision 131)` | `"config"`        | code de révision de la zone de configuration |
| `(detected: BME280 at 0x76)`                 | `"probe"`         | capteur trouvé sur le bus I²C interne        |
| `(nothing detected)`                         | `"none"`          | release inconnue (message `E01`)             |

Quand la zone de configuration se lit mais ne contient pas de code de révision, `(detected: …)` et `(nothing detected)` se terminent par `, no revision in the board config`, par exemple `(detected: BME280 at 0x76, no revision in the board config)`. Sans cette mention, la bibliothèque n'a lu aucune zone de configuration : le firmware DAPLink n'en a pas (le [mettre à jour](/docs/software/preparer/mettre-a-jour-daplink#mise-à-jour-du-firmware)), le pont DAPLink ne répond pas, ou la zone est illisible. Une fois le code [écrit dans la zone](/docs/software/micropython/explorer/avance/carte/messages#corriger-le-code-de-révision), la carte est reconnue sans interroger ses capteurs.

Un code de révision d'indice 0 ajoute `, prototype` : `(read from the board config, revision 130, prototype)`. `Steami.revision()` donne le code lu dans la zone de configuration, ou `None` s'il n'y en a pas, et `Steami.is_prototype()` vaut `True` pour un prototype.

## Calibrations

La zone de configuration du DAPLink peut contenir une calibration de la température pour chaque capteur (clé `tc`), une de l'accéléromètre (`ca`), une du magnétomètre (`cm`) et une du microphone (`mi`). Ce sont les mêmes clés que celles de la bibliothèque Arduino : une calibration faite avec l'une sert à l'autre. Le tableau des clés et les liens vers les outils qui les enregistrent sont dans [Calibrations des capteurs](/docs/software/micropython/explorer/fichiers/calibrations).

Les classes par fonction appliquent ces calibrations automatiquement, une fois par composant, à leur démarrage (`begin()` ou première mesure), même quand la release est forcée : le programme n'a rien à faire. `Steami.print_info()` ajoute alors `, calibrated` à la ligne du composant, par exemple `BME280 0x76 OK, calibrated`. Sans zone de configuration, ou sans calibration pour ce composant, les mesures ne changent pas. Le programme de [Capteurs : Calibration](/docs/software/micropython/reference/capteurs#calibration) indique quelles calibrations la carte a reçues.

`Steami.calibrate(Chip.BME280)` applique la calibration d'un composant sans passer par une classe (`Chip.ISM330DL` pour `ca`, `Chip.LIS2MDL` pour `cm`), et `Steami.calibrated(Chip.BME280)` indique si elle a été appliquée. Un pilote créé dans le programme, comme `BME280(Steami.i2c())`, ne reçoit pas cette calibration : pour des mesures calibrées, utiliser une classe par fonction, ou le pilote partagé (`Steami.bme280()`) après `Steami.calibrate(Chip.BME280)` (voir [Une calibration appliquée sans rien faire](/docs/software/micropython/explorer/fichiers/calibrations#une-calibration-appliquée-sans-rien-faire)).

Une calibration s'écrit dans la zone de configuration avec le module `steami_config`, comme le code de révision (voir [Corriger le code de révision](/docs/software/micropython/explorer/avance/carte/messages#corriger-le-code-de-révision)). Pour la boussole, `calibrate(12, save=True)` de `Compass` ou de `Magnetometer` mesure la calibration, puis l'écrit sous la clé `cm` en gardant les autres réglages de la zone (voir [Enregistrer la calibration](/docs/software/micropython/explorer/mouvement/boussole/a-plat#enregistrer-la-calibration)).

## Étapes suivantes

- [Explorer la carte](/docs/software/micropython/explorer) : un programme minimal pour chaque fonction, avec sa classe puis avec le pilote du composant.
- [Écran](/docs/software/micropython/explorer/ecran) : dessiner sur l'écran rond, avec `Screen` et ses widgets.
- [Conventions de l'API](/docs/software/micropython/reference/conventions) : ce que les pilotes ont en commun.
- Le [README du paquet `steami`](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/steami/README.md), dans le dépôt micropython-steami-lib, liste toutes les méthodes de `Steami` et des classes par fonction.

## Voir aussi

- La même page [en Arduino](/docs/software/arduino/explorer/avance/carte) et [en blocs](/docs/software/blocs/explorer/avance/carte).
