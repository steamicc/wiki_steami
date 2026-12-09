---
title: Activités
sidebar_position: 10
description: Des activités en blocs pour la carte STeaMi, à faire en classe.
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Calibrer les capteurs',
texte: 'Comparer la mesure à une référence, en déduire une correction et la vérifier, pour l’accéléromètre, la température, la boussole et le microphone.',
image: '/img/software/blocs/boussole-cap-v1c.png',
alt: 'Boussole affichée sur l’écran rond de la carte STeaMi',
lien: '/docs/software/blocs/activites/calibration',
},
{
titre: 'Bluetooth entre cartes',
texte: 'Faire communiquer plusieurs cartes, d’une balise lue sur un téléphone à une chaîne capteur, relais et actionneur, et mesurer ce que la radio consomme.',
image: '/img/software/micropython/activites/ble-steami-adv-v1c.png',
alt: 'Écran rond d’une carte STeaMi qui annonce son nom et sa distance en Bluetooth',
lien: '/docs/software/blocs/activites/bluetooth',
},
];

# Activités en blocs

Les activités de cette section se programment en blocs sur [vittascience.steami.cc](https://vittascience.steami.cc/steami/). Chaque page montre les blocs à assembler et, en dessous, le MicroPython qu'ils produisent. La même activité existe [en MicroPython](../../micropython/activites/) et [en Arduino](../../arduino/activites/), avec des programmes plus complets.

## Les activités

<AccueilCartes cartes={cartes} />
