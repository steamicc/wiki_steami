---
title: Radio et Bluetooth
sidebar_position: 4
description: "Faire communiquer la carte STeaMi simulée avec une autre carte, un thermomètre Bluetooth, un téléphone ou une extension, dans l'éditeur STeaMi Python."
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore lappareil -->

export const cartes = [
{
titre: "Deux cartes",
texte: "Échanger des messages avec une carte radio virtuelle, ou entre deux onglets de l'éditeur.",
image: '/img/software/steami-python/simulateur-carte-radio.webp',
alt: "L'onglet Voisins avec une carte radio et trois messages échangés",
lien: '/docs/software/micropython/outils/steami-python/simulateur/radio-bluetooth/deux-cartes',
ancres: ["faire-communiquer-deux-cartes", "avec-une-carte-radio", "avec-un-deuxième-onglet"],
},
{
titre: "Thermomètre Bluetooth",
texte: "Écouter un thermomètre Xiaomi virtuel et régler sa température.",
image: '/img/software/steami-python/vignette-simulateur-thermometre.webp',
alt: "L'onglet Voisins avec un thermomètre Xiaomi : son nom et ses curseurs Température, Humidité et Pile",
lien: '/docs/software/micropython/outils/steami-python/simulateur/radio-bluetooth/thermometre',
ancres: ["ajouter-un-thermomètre-bluetooth"],
},
{
titre: "Téléphone",
texte: "Connecter un téléphone virtuel à la carte, lire ses mesures et lui envoyer des textes.",
image: '/img/software/steami-python/vignette-simulateur-telephone.webp',
alt: "Le téléphone virtuel connecté à la carte, avec les textes reçus et le champ Envoyer un texte",
lien: '/docs/software/micropython/outils/steami-python/simulateur/radio-bluetooth/telephone',
ancres: ["connecter-un-téléphone"],
},
{
titre: "Appareil d'un enseignant",
texte: "Ajouter une extension à partir de l'adresse de son dépôt, ou écrire la sienne.",
image: '/img/software/steami-python/simulateur-extension.webp',
alt: "L'onglet Voisins avec le champ Adresse du dépôt de l'extension, rempli",
lien: '/docs/software/micropython/outils/steami-python/simulateur/radio-bluetooth/extension',
ancres: ["ajouter-lappareil-dun-enseignant"],
},
];

# Radio et Bluetooth

Un programme de radio a besoin de quelqu'un à qui parler. Dans le simulateur, l'onglet **Voisins**, sous la carte dessinée, en fournit : une autre carte, un thermomètre, un téléphone, ou l'appareil préparé par un enseignant. Aucune [pile radio](../../../../../preparer/pile-radio/index.md) n'est à installer.

<AccueilCartes cartes={cartes} />

L'onglet **Voisins** apparaît quand le programme utilise la radio ou le Bluetooth. Si le programme utilise aussi un capteur, l'onglet **Capteurs** est ouvert en premier : cliquer sur **Voisins** pour ajouter un appareil.
