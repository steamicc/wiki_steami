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
lien: '/docs/software/arduino/explorer/avance/carte/detectee',
ancres: ['afficher-la-carte-détectée'],
},
{
titre: 'Un programme pour toutes les cartes',
texte: 'Le même programme sur V1a, V1b et V1c.',
image: '/img/software/blocs/carte-version-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : V1c en titre, « distance : oui » en bas",
lien: '/docs/software/arduino/explorer/avance/carte/toutes-les-cartes',
ancres: ['un-programme-pour-toutes-les-cartes'],
},
{
titre: 'Toutes les classes',
texte: 'Le composant de chaque classe, et sa valeur quand il manque.',
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c vue de dessus',
lien: '/docs/software/arduino/explorer/avance/carte/classes',
},
{
titre: 'Forcer la release',
texte: 'Imposer la release quand la détection se trompe.',
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c vue de dessus',
lien: '/docs/software/arduino/explorer/avance/carte/forcer',
ancres: ['forcer-la-release'],
},
{
titre: 'Les pilotes partagés',
texte: "Un réglage que les classes n'offrent pas.",
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c vue de dessus',
lien: '/docs/software/arduino/explorer/avance/carte/pilotes-partages',
},
{
titre: 'Utiliser ses propres pilotes',
texte: "Créer soi-même le pilote d'un composant, sur le bus de la carte.",
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c vue de dessus',
lien: '/docs/software/arduino/explorer/avance/carte/pilotes',
ancres: ['utiliser-ses-propres-drivers'],
},
{
titre: 'Les messages',
texte: 'Ce que veulent dire les codes, de E01 à E31, et que faire.',
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c vue de dessus',
lien: '/docs/software/arduino/explorer/avance/carte/messages',
ancres: ['les-messages'],
},
];

<!-- cspell:ignore colour dbfs -->

# Reconnaître la carte

Les releases V1a, V1b et V1c de la STeaMi n'ont pas les mêmes capteurs d'environnement ni le même écran (voir [Révisions de la carte](/docs/hardware/revisions)). La bibliothèque STeaMi fournit l'objet `Steami`, qui :

- reconnaît la release de la carte sur laquelle tourne le programme ;
- crée une seule fois, à la première demande, le pilote des capteurs de la carte, de la jauge de batterie et de l'extenseur du D-PAD (voir [les pilotes partagés](/docs/software/arduino/explorer/avance/carte/pilotes-partages)), sur le bus I²C interne, et le partage avec tout le programme ;
- signale les problèmes par de courts messages codés, comme `E01`.

Des classes par fonction s'appuient sur cet objet : `SteamiTemperature`, par exemple, lit la température avec le capteur de la carte, quelle que soit sa release. Il y en a pour les capteurs, le mouvement, la boussole, la lumière, le microphone, les boutons et l'écran (`SteamiDisplay`, et `SteamiScreen` pour mettre en page titres, valeurs et widgets). Un même programme peut ainsi tourner sur toutes les cartes. Les pages [Explorer la carte](/docs/software/arduino/explorer) et [Écran](/docs/software/arduino/explorer/ecran) donnent le programme de chaque classe ; cette page et ses sous-pages décrivent ce qu'elles ont en commun.

Les croquis des sous-pages qui tournent seuls sur la carte sont repris dans le dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), qui les compile pour la STeaMi et les republie sous licence GPL-3.0.

Si la compilation s'arrête sur un en-tête introuvable, par exemple `SteamiBoard.h: No such file or directory`, ou sur une fonction inconnue, la bibliothèque STeaMi installée est trop ancienne : la mettre à jour (voir [Bibliothèques STeaMi](/docs/software/arduino/demarrer/installation)).

<AccueilCartes cartes={cartes} />

## Comment la carte est reconnue

`Steami.begin()` cherche la release une seule fois, dans cet ordre :

1. **Une release forcée** par le programme (voir [Forcer la release](/docs/software/arduino/explorer/avance/carte/forcer)).
2. **Le code de révision** écrit dans la zone de configuration du DAPLink, par exemple `131` pour une V1c de série (voir [Identifier sa version](/docs/hardware/revisions#identifier-sa-version)). Il n'est lu que si le firmware DAPLink de la carte possède une zone de configuration.
3. **Les capteurs présents** sur le bus I²C interne : le BME280 désigne une V1c ; le WSEN-HIDS, le WSEN-PADS ou l'APDS-9960 désignent une V1a ou une V1b.

Les capteurs ne permettent pas de distinguer une V1a d'une V1b : la release s'affiche alors `V1a/V1b`. Pour ce que fait la bibliothèque, ces deux releases sont identiques.

La bibliothèque écrit le résultat dans le moniteur série, sur une ligne comme `[STeaMi] Board V1c (…)`. La fin de cette ligne indique la source de la réponse :

| Fin de la ligne                              | Source                                       |
| -------------------------------------------- | -------------------------------------------- |
| `(forced by Steami.begin())`                 | release forcée dans `setup()`                |
| `(forced by STEAMI_BOARD_V1C)`               | release forcée par un `#define`              |
| `(read from the board config, revision 131)` | code de révision de la zone de configuration |
| `(detected: BME280 at 0x76)`                 | capteur trouvé sur le bus I²C interne        |
| `(nothing detected)`                         | release inconnue (message `E01`)             |

Quand la zone de configuration se lit mais ne contient pas de code de révision, `(detected: …)` et `(nothing detected)` se terminent par `, no revision in the board config`, par exemple `(detected: BME280 at 0x76, no revision in the board config)`. Sans cette mention, la bibliothèque n'a lu aucune zone de configuration : le firmware DAPLink n'en a pas (le [mettre à jour](/docs/software/preparer/mettre-a-jour-daplink#mise-à-jour-du-firmware)), le pont DAPLink ne répond pas, ou la zone est illisible. Une fois le code [écrit dans la zone](/docs/software/arduino/explorer/avance/carte/messages#corriger-le-code-de-révision), la carte est reconnue sans interroger ses capteurs.

Un code de révision d'indice 0 ajoute `, prototype` : `(read from the board config, revision 130, prototype)`.

## Calibrations

La zone de configuration du DAPLink peut contenir une calibration de la température pour chaque capteur (clé `tc`). Ses clés sont les mêmes que celles de la bibliothèque MicroPython [`steami_config`](/docs/software/reference/daplink/api-micropython#steamiconfig) :

| Clé   | Composant |
| ----- | --------- |
| `bme` | BME280    |
| `hid` | WSEN-HIDS |
| `pad` | WSEN-PADS |

Elle peut aussi contenir une calibration de l'accéléromètre, une du magnétomètre et une du microphone :

| Clé  | Contenu                                                                               | Composant (classes)                             |
| ---- | ------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `ca` | décalages `ox`, `oy`, `oz` en g                                                       | ISM330DL (`SteamiAccelerometer`)                |
| `cm` | décalages `hx`, `hy`, `hz` en valeurs brutes du capteur, et échelles `sx`, `sy`, `sz` | LIS2MDL (`SteamiMagnetometer`, `SteamiCompass`) |
| `mi` | décalage `o` du niveau sonore, en dB                                                  | IMP34DT05 (`SteamiMicrophone`)                  |

`SteamiMagnetometer` ne retire que les décalages `hx`, `hy` et `hz` ; `SteamiCompass` utilise aussi les échelles `sx`, `sy` et `sz` pour le cap. L'exemple [calibrate_microphone](/docs/software/arduino/reference/exemples/steami-config/calibrations#calibrate_microphone) mesure celle du microphone d'après un sonomètre.

Les classes par fonction appliquent ces calibrations automatiquement, dans `begin()`, une fois par composant, même quand la release est forcée : le programme n'a rien à faire. `Steami.printInfo()` ajoute alors `, calibrated` à la ligne du composant, par exemple `BME280 0x76 OK, calibrated`. Sans zone de configuration, ou sans calibration pour ce composant, les mesures ne changent pas. Le microphone reçoit la sienne au démarrage de son pilote partagé, par `SteamiMicrophone::begin()` ou `steamiImp34dt05()` ; `printInfo()` n'a pas de ligne pour lui.

`Steami.calibrate(SteamiChip::BME280)` applique la calibration d'un composant sans passer par une classe (`SteamiChip::ISM330DL` pour `ca`, `SteamiChip::LIS2MDL` pour `cm`), et `Steami.calibrated(SteamiChip::BME280)` indique si elle a été appliquée. `Steami.calibrate(SteamiChip::IMP34DT05)`, pour `mi`, renvoie `false` tant que le microphone n'a pas démarré.

Un pilote créé dans le programme, comme `SteamiBME280 bme(Steami.wire());` dans [Explorer la carte](/docs/software/arduino/explorer), ne reçoit pas cette calibration : pour des températures calibrées, utiliser une classe par fonction, ou le pilote partagé (`Steami.bme280()`) après `Steami.calibrate(SteamiChip::BME280)`.

Une calibration s'écrit dans la zone de configuration comme le code de révision (voir [Corriger le code de révision](/docs/software/arduino/explorer/avance/carte/messages#corriger-le-code-de-révision)), avec `config->setTemperatureCalibration(STEAMI_CONFIG_SENSOR_BME280, gain, offset)` avant `config->save()` : la température corrigée vaut `mesure × gain + offset`. Les calibrations `ca`, `cm` et `mi` s'écrivent de même, avec `config->setAccelerometerCalibration(ox, oy, oz)`, `config->setMagnetometerCalibration(hx, hy, hz, sx, sy, sz)` et `config->setMicrophoneCalibration(o)`. Pour la boussole, `calibrate(12, true)` de `SteamiCompass` ou de `SteamiMagnetometer` mesure la calibration, puis l'écrit sous la clé `cm` en gardant les autres réglages de la zone (voir [Enregistrer la calibration](/docs/software/arduino/explorer/mouvement/boussole/a-plat#enregistrer-la-calibration)).

## Étapes suivantes

- [Explorer la carte](/docs/software/arduino/explorer) : un programme minimal pour chaque fonction, avec sa classe puis avec le pilote du composant.
- [Écran](/docs/software/arduino/explorer/ecran) : dessiner sur l'écran rond, avec `SteamiDisplay`, `SteamiScreen` et ses widgets, ou avec le pilote de l'écran.
- [Conventions de l'API](/docs/software/arduino/reference/conventions) : ce que les pilotes ont en commun.
- Le [README de SteamiBoard](https://github.com/steamicc/arduino-steami-lib/blob/main/lib/steami_board/README.md), dans le dépôt arduino-steami-lib, liste toutes les méthodes de `Steami` et des classes par fonction.

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/explorer/avance/carte) et [en blocs](/docs/software/blocs/explorer/avance/carte).
