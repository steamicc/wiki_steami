---
title: Calibrations des capteurs
sidebar_position: 4
description: 'Comprendre comment la carte corrige ses capteurs avec les calibrations enregistrées.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore laccéléromètre lancement -->

export const cartes = [
{
titre: 'Calibrer un capteur',
texte: 'La démarche, capteur par capteur, avec ses programmes.',
image: '/img/software/micropython/projets/spirit-level.webp',
alt: 'Écran rond : la bulle au centre du repère',
lien: '/docs/software/micropython/parcours/calibrer',
ancres: ['calibrer-la-température', 'calibrer-laccéléromètre', 'calibrer-la-boussole', 'calibrer-le-microphone'],
},
{
titre: "Calibrer les cartes d'une classe",
texte: 'Une carte après l’autre, avec les mêmes outils.',
image: '/img/software/vignette-preparer.webp',
alt: "L'état d'une carte prête : DAPLink, pile radio, MicroPython",
lien: '/docs/software/preparer/calibrer-cartes',
},
{
titre: 'Les outils et leurs messages',
texte: "Ce que vérifie chaque outil, et que faire s'il refuse d'écrire.",
image: '/img/software/vignette-udev.webp',
alt: 'Un terminal',
lien: '/docs/software/micropython/reference/exemples/steami-config',
ancres: ['ce-que-vérifient-les-outils-de-calibration', 'programmes-à-éviter-sur-une-carte-calibrée', 'effacer-la-zone-de-configuration'],
},
];

# Calibrations des capteurs

![Un personnage pose un poids sur une balance penchée ; un autre tient un niveau à bulle](/img/software/explorer/fichiers-calibrations-banniere.webp)

Un capteur n'est jamais parfaitement juste. La carte garde donc, dans sa [zone de configuration](./configuration.md), une correction pour plusieurs capteurs, et l'applique d'elle-même à chaque programme.

## Une calibration appliquée sans rien faire

Ce programme fait une mesure avec trois classes, puis affiche l'état des capteurs. Il ne modifie rien sur la carte.

```python file=.external/micropython-steami-sample/examples/stockage/calibration-appliquee/main.py

```

**Dossier** : <LienSample id="stockage/calibration-appliquee" />.

### Essayer

[![Un capteur mesure 24,8 °C. Avec une calibration enregistrée de −0,5 °C, le programme reçoit 24,3 °C ; sans calibration, il reçoit 24,8 °C](/img/diagrams/fichiers-calibrations.svg)](pathname:///img/diagrams/fichiers-calibrations.svg)

1. Poser la carte à plat et lancer le programme : la console écrit la température, l'accélération et le champ magnétique, puis une ligne par composant de la carte.
2. Chercher `, calibrated` à la fin des lignes. La ligne `ISM330DL` concerne l'accélération et la ligne `LIS2MDL` le champ magnétique. Pour la température, c'est `BME280` sur une V1c. Sans ce mot, aucune calibration n'est appliquée à ce capteur, et sa mesure est donnée telle quelle.
3. Ne pas s'inquiéter des lignes `not tried` : le programme ne s'est pas servi de ces composants.
4. Lancer ensuite [show_config.py](../../reference/exemples/steami-config/lecture.md#show_config), qui ne modifie rien non plus : il affiche les corrections enregistrées, par exemple `bme280 gain=1.0000 offset=-0.50 C`.

### Comment ça marche

`Steami.print_info()` ajoute `, calibrated` à la ligne d'un capteur corrigé, par exemple `BME280 0x76 OK, calibrated`. Le microphone n'a pas de ligne, car il n'est pas sur le bus I²C : `Steami.calibrated("IMP34DT05")` dit s'il est corrigé.

Chaque classe de `steami` lit la calibration une seule fois, à son démarrage (`begin()` ou première mesure). Sans calibration enregistrée, les mesures ne changent pas.

:::note Un pilote créé dans le programme n'est pas corrigé

`BME280(I2C("I2CINT"))` donne la mesure brute. Pour une mesure corrigée, garder les classes de `steami`, ou prendre le pilote partagé, `Steami.bme280()`, après `Steami.calibrate(Chip.BME280)`.

:::

## Ce que la carte enregistre

| Clé  | Contenu                                                                        | Capteur                                         | Mesures corrigées par `steami`                                      |
| ---- | ------------------------------------------------------------------------------ | ----------------------------------------------- | ------------------------------------------------------------------- |
| `tc` | gain `g` et décalage `o` de la température, par capteur (`bme`, `hid`, `pad`…) | BME280, WSEN-HIDS, WSEN-PADS, LIS2MDL, ISM330DL | `Temperature`                                                       |
| `ca` | décalages `ox`, `oy`, `oz` de l'accéléromètre, en g                            | ISM330DL                                        | `Accelerometer`                                                     |
| `cm` | décalages `hx`, `hy`, `hz` et échelles `sx`, `sy`, `sz` du magnétomètre        | LIS2MDL                                         | `Magnetometer` (décalages seuls), `Compass` (décalages et échelles) |
| `mi` | décalage `o` du niveau sonore, en dB                                           | IMP34DT05                                       | `Microphone`                                                        |

La température corrigée vaut `mesure × gain + décalage`.

Aucune classe n'applique les décalages de température du LIS2MDL (`mag`) et de l'ISM330DL (`ism`). Ils servent aux programmes qui lisent cette température avec le pilote, puis appellent `config.apply_temperature_calibration(driver)`.

Une correction faite avec `Temperature.set_offset()` ou `Microphone.set_offset()` est différente : elle ne vaut que pour le programme en cours, et rien n'est enregistré.

## Enregistrer ou effacer une calibration

<AccueilCartes cartes={cartes} />

Avant de lancer un outil qui écrit, noter ce qu'affiche [show_config.py](../../reference/exemples/steami-config/lecture.md#show_config) : ces valeurs permettent de tout remettre en place.
