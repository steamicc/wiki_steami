---
title: Jacdac
sidebar_position: 2
description: 'Les modules Jacdac de KittenBot et de Forward Education sur la carte STeaMi en Arduino : brancher, inclure la bibliothèque, lister les modules, module absent et alimentation.'
sidebar_label: Modules Jacdac
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import TOCInline from '@theme/TOCInline';
import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Capteur de lumière',
texte: 'Lire la lumière reçue par le module Light Sensor, en pourcentage.',
image: '/img/software/jacdac/modules/light-sensor.webp',
alt: 'Le module Jacdac Light Sensor',
lien: '/docs/software/arduino/parcours/jacdac/lumiere',
},
{
titre: 'Anneau de LED',
texte: "Allumer l'anneau RGB Ring d'une couleur, pixel par pixel, et régler sa luminosité.",
image: '/img/software/jacdac/modules/rgb-ring.webp',
alt: 'Le module Jacdac RGB Ring',
lien: '/docs/software/arduino/parcours/jacdac/anneau',
},
{
titre: 'Boutons',
texte: 'Compter les appuis sur le bouton carré (Keycap Button) et lire la position du bouton rotatif.',
image: '/img/software/jacdac/modules/keycap-button.webp',
alt: 'Le module Jacdac Keycap Button',
lien: '/docs/software/arduino/parcours/jacdac/boutons',
},
{
titre: 'Curseur',
texte: "Lire la position du curseur (Slider) et s'en servir pour régler l'anneau.",
image: '/img/software/jacdac/modules/slider.webp',
alt: 'Le module Jacdac Slider',
lien: '/docs/software/arduino/parcours/jacdac/curseur',
},
{
titre: "Capteur d'aimant",
texte: "Mesurer la force d'un aimant et savoir quand il s'approche (Magnet Sensor).",
image: '/img/software/jacdac/modules/magnet-sensor.webp',
alt: 'Le module Jacdac Magnet Sensor',
lien: '/docs/software/arduino/parcours/jacdac/aimant',
},
{
titre: "Accéléromètre",
texte: "Lire les forces sur trois axes et reconnaître une secousse, une inclinaison ou une chute.",
image: '/img/software/jacdac/modules/accelerometer.webp',
alt: 'Le module Jacdac Accelerometer',
lien: '/docs/software/arduino/parcours/jacdac/accelerometre',
},
{
titre: "Température et humidité",
texte: "Mesurer l'air loin de la carte et de sa chaleur (Env Sensor).",
image: '/img/software/jacdac/modules/env-sensor.webp',
alt: 'Le module Jacdac Env Sensor',
lien: '/docs/software/arduino/parcours/jacdac/environnement',
},
{
titre: "Relais",
texte: "Ouvrir et fermer un contact pour commander un petit appareil (Relay).",
image: '/img/software/jacdac/modules/relay.webp',
alt: 'Le module Jacdac Relay',
lien: '/docs/software/arduino/parcours/jacdac/relais',
},
{
titre: "Vibreur",
texte: "Faire vibrer le module, d'une durée et d'une force choisies (Haptic Output).",
image: '/img/software/jacdac/modules/haptic-output.webp',
alt: 'Le module Jacdac Haptic Output',
lien: '/docs/software/arduino/parcours/jacdac/vibreur',
},
{
titre: "Servomoteurs",
texte: "Placer un ou deux servomoteurs à un angle choisi (Servo).",
image: '/img/software/jacdac/modules/servo.webp',
alt: 'Le module Jacdac Servo',
lien: '/docs/software/arduino/parcours/jacdac/servo',
},
{
titre: "Ruban de LED",
texte: "Allumer un ruban de LED pixel par pixel (RGB Strip).",
image: '/img/software/jacdac/modules/rgb-strip.webp',
alt: 'Le module Jacdac RGB Strip',
lien: '/docs/software/arduino/parcours/jacdac/bande',
},
{
titre: "Alimentation",
texte: "Alimenter les modules gourmands et détecter une surcharge (Power).",
image: '/img/software/jacdac/modules/power.webp',
alt: 'Le module Jacdac Power',
lien: '/docs/software/arduino/parcours/jacdac/power',
},
{
titre: "Humidité du sol",
texte: "Mesurer l'humidité de la terre d'un pot (Moisture Sensor).",
image: '/img/software/jacdac/modules/moisture-sensor.webp',
alt: 'Le module Jacdac Moisture Sensor',
lien: '/docs/software/arduino/parcours/jacdac/humidite-sol',
},
{
titre: "Capteur solaire",
texte: "Lire la lumière reçue et comparer deux directions (Solar Sensor).",
image: '/img/software/jacdac/modules/solar-sensor.webp',
alt: 'Le module Jacdac Solar Sensor',
lien: '/docs/software/arduino/parcours/jacdac/soleil',
},
{
titre: "Capteur de distance",
texte: "Mesurer la distance d'un objet avec des ultrasons (Sonar Sensor).",
image: '/img/software/jacdac/modules/sonar-sensor.webp',
alt: 'Le module Jacdac Sonar Sensor',
lien: '/docs/software/arduino/parcours/jacdac/sonar',
},
{
titre: "Capteur de ligne",
texte: "Repérer une ligne noire sur un fond clair, en trois points (Line Sensor).",
image: '/img/software/jacdac/modules/line-sensor.webp',
alt: 'Le module Jacdac Line Sensor',
lien: '/docs/software/arduino/parcours/jacdac/ligne',
},
{
titre: "Capteur de pH",
texte: "Mesurer si un liquide est acide, neutre ou basique (pH Sensor).",
image: '/img/software/jacdac/modules/ph-sensor.webp',
alt: 'Le module Jacdac pH Sensor',
lien: '/docs/software/arduino/parcours/jacdac/ph',
},
{
titre: 'Plusieurs modules du même type',
texte: "Deux boutons ou deux anneaux : attacher chaque objet au bon module avec choose().",
image: '/img/software/communication/jacdac-v1c.webp',
alt: "Le connecteur Jacdac de la carte STeaMi V1c",
lien: '/docs/software/arduino/parcours/jacdac/plusieurs-modules',
},
{
titre: 'Démos',
texte: "Trente-huit jeux, instruments et lampes avec les modules et l'écran.",
image: '/img/software/jacdac/plug-and-play.webp',
alt: "L'écran liste les modules branchés en vert, à côté de l'anneau de LED allumé",
lien: '/docs/software/arduino/parcours/jacdac/demos',
},
];

<!-- cspell:ignore Jacdac jacdac KittenBot Keycap Keycaps SteamiJacdac -->

# Jacdac

Jacdac est un système de modules qui partagent un même bus : capteurs, boutons, anneau de LED. Chaque module se présente tout seul sur le bus, et la bibliothèque STeaMi le trouve sans réglage : pas de broche à choisir, pas de câblage, pas d'adresse. Le croquis crée un objet par module et lit ou commande le module par ses méthodes.

Cette section couvre les modules de trois kits :

- **kit A** de KittenBot : capteur de lumière, anneau de LED, bouton carré, bouton rotatif, curseur et capteur d'aimant ;
- **kit B** de KittenBot : accéléromètre, capteur de température et d'humidité, relais, vibreur, servomoteurs, ruban de LED et module d'alimentation ;
- **Climate Action Kit** de Forward Education : capteur d'humidité du sol, capteur solaire, capteur de distance, capteur de ligne, bouton rotatif (Dial Button), touche tactile (Touch Sensor) et anneau de LED (LED Lights).

Le [capteur de pH](./ph.md) (pH Sensor) de Forward Education, qui ne fait pas partie de ces kits, est présenté aussi.

Pour les acheter, voir [Où se procurer le matériel](/docs/hardware/ou-se-procurer#modules-jacdac).

Les modules des trois kits ont été essayés avec la carte. Le capteur de pH ne l'a été qu'avec un module simulé par une seconde carte : des réglages peuvent encore changer. Le capteur à ultrasons du kit B (Ultrasonic Sensor) n'est pas présenté : branché sur la carte, il cesse de répondre au bout d'un moment (voir [le kit B](../../../../design/jacdac/kit-b.md)).

:::warning Climate Action Kit : servomoteurs et Breakout Board

La prise des servomoteurs du Climate Action Kit entre dans un connecteur Jacdac, mais ils ne vont que sur la Breakout Board : sur la chaîne Jacdac, ils peuvent s'agiter sans être commandés. Ne pas insérer la carte STeaMi dans le connecteur de la Breakout Board : leurs alimentations se retrouveraient reliées (voir [la Breakout Board](../../../../design/jacdac/kit-climat.md#breakout)).

:::

<TOCInline toc={toc} />

## Premier programme

Ce croquis met l'anneau de LED en bleu, d'autant plus vif que le capteur de lumière reçoit de lumière :

```cpp file=.external/arduino-steami/examples/JACDAC/LightToRing/LightToRing.ino

```

<EssayerExemple id="JACDAC/LightToRing" />

Chaque classe porte le nom de son module, précédé de `Jacdac` : `JacdacLightSensor`, `JacdacRgbRing`… Créer l'objet ne bloque pas le croquis, même si le module n'est pas encore branché.

## Brancher

Le connecteur Jacdac de la carte (J5 et J6, sur la V1c et la V1b) relie les modules au microcontrôleur par une seule ligne de données, plus une alimentation 5 V et la masse. Les modules s'y branchent avec les câbles Jacdac du kit. Le brochage est sur la page [Connecteur Jacdac](/docs/hardware/main-components/connectors/jacdac).

![Le connecteur Jacdac de la carte STeaMi V1c : trois pistes dorées sur le bord gauche de la carte, à côté de l'écran](/img/software/communication/jacdac-v1c.webp)

## La bibliothèque {#installer}

La bibliothèque STeaMi contient déjà les classes Jacdac : une seule ligne à ajouter, `#include <SteamiJacdac.h>`. Les exemples sont dans **Fichier → Exemples → STeaMi → JACDAC** de l'Arduino IDE ; ils écrivent leurs messages en anglais.

Pour l'installer, voir [Installation](../../demarrer/installation.md). Le bouton **Essayer sur la carte** envoie les exemples déjà compilés, sans rien installer.

## Lister les modules

`Jacdac.printDevices(Serial)` affiche une ligne par module branché, son identifiant puis son nom, et renvoie leur nombre. Ce croquis la répète toutes les deux secondes, pour voir les modules apparaître et disparaître quand on les branche et les débranche :

```cpp file=.external/arduino-steami/examples/JACDAC/Devices/Devices.ino

```

<EssayerExemple id="JACDAC/Devices" />

Tous les objets de module ont aussi ces méthodes :

| Méthode         | Rôle                                                                             |
| --------------- | -------------------------------------------------------------------------------- |
| `isConnected()` | `true` si le module répond sur le bus                                            |
| `identify()`    | fait clignoter la LED d'état du module, s'il en a une, pour le repérer           |
| `deviceId()`    | l'identifiant du module, celui qu'affiche `printDevices()` ; vide sans le module |

## Module absent {#module-absent}

Un croquis ne s'arrête jamais parce qu'un module manque ou a été débranché : les lectures renvoient `NAN` (affiché `nan`), les actions ne font rien, et chaque objet écrit une seule ligne dans le moniteur série. Les méthodes qui reçoivent un nombre ignorent un appel avec `NAN` : `ring.fill(0, 0, sensor.lightLevel())` ne fait rien tant que le capteur est débranché.

| Code  | Signification                                                                                                                                                       |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `J01` | Le module n'est pas sur le bus Jacdac. Si le message parle du chargeur, aucun module ne répond : voir [Si tous les modules s'éteignent](./power.md#chaine-eteinte). |
| `J02` | Plusieurs modules de ce type sont branchés ; le message dit lequel est utilisé.                                                                                     |
| `J04` | `choose()` attend un module de son type qu'aucun autre objet ne tient (voir [Plusieurs modules du même type](./plusieurs-modules.md)).                              |
| `J05` | Le module a besoin du [module Power](./power.md), qui n'est pas sur le bus.                                                                                         |
| `J06` | Le module Servo n'a pas la sortie demandée : 1 ou 2.                                                                                                                |

Ces lignes ne s'affichent qu'après `Serial.begin(115200)`. Un objet retrouve son module dès qu'il est rebranché.

Le **voyant du module** aide à trouver la cause. Pendant un croquis Jacdac, un éclat bref deux fois par seconde dit que le module entend la carte. Un clignotement lent dit qu'il ne l'entend pas : vérifier le câble, et que le croquis tourne. Quand un module redémarre de temps en temps, les causes connues sont dans [Modules Jacdac qui redémarrent](../../../../design/jacdac/redemarrages.md), avec un programme MicroPython qui compte les redémarrages.

## Alimentation

Le connecteur fournit le 5 V aux modules, mais peu de courant, à partager entre tous ceux qui sont branchés. **Brancher peu de modules à la fois.** Les chiffres sont dans [Alimentation des modules Jacdac](../../../../design/jacdac/alimentation.md).

Certains boutons carrés (Keycap Button) redémarrent d'eux-mêmes, et des appuis sont alors perdus ou comptés deux fois. Cela dépend de l'exemplaire : essayer un autre bouton, ou [trier les boutons](../../../../design/jacdac/redemarrages.md#trier) avant un atelier. Un Rotary Button ou un Slider peut aussi redémarrer, plus rarement (voir [les mesures](../../../../design/jacdac/redemarrages.md#muette)).

La bibliothèque démarre l'anneau de LED vers 10 % de luminosité et plafonne son courant. Les servomoteurs, relais, rubans de LED ou plusieurs anneaux demandent une alimentation à part, comme le [module Power](./power.md) du kit B.

## Les pages

<AccueilCartes cartes={cartes} />

_Photos des modules : [catalogue Jacdac](https://github.com/microsoft/jacdac/tree/main/devices) (Microsoft et contributeurs), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.fr), redimensionnées._

## Voir aussi

- [Tableau de bord Jacdac](/docs/software/preparer/tableau-de-bord-jacdac) : les modules branchés et leurs valeurs en direct, sur l'ordinateur.
- [Voir ses modules sur l'écran](../../../blocs/parcours/jacdac/index.md) : un programme tout prêt, sans rien écrire, pour découvrir ou vérifier un module.
- [Connecteur Jacdac](/docs/hardware/main-components/connectors/jacdac) : position sur la carte et brochage.
- [Liaisons série (UART)](../../explorer/broches/uart.md) : la ligne Jacdac sans le protocole, avec un croquis d'écho.
- La [bibliothèque Jacdac](https://github.com/steamicc/arduino-steami-lib/tree/main/lib/jacdac) dans arduino-steami-lib.
