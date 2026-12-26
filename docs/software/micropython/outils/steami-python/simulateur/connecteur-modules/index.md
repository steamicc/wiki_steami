---
title: Connecteur, modules et fichiers
sidebar_position: 3
description: "Brancher un potentiomètre ou une LED sur le connecteur, ajouter des modules Jacdac et garder des mesures dans un fichier, dans le simulateur de l'éditeur STeaMi Python."
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore jacdac -->

export const cartes = [
{
titre: "Connecteur",
texte: "Régler un potentiomètre, fermer un interrupteur et suivre le signal d'une LED.",
image: '/img/software/steami-python/simulateur-broches.webp',
alt: "Le bloc Broches utilisées par ce programme : le curseur Tension de P2, le bouton P1 relié à GND et la ligne de P10",
lien: '/docs/software/micropython/outils/steami-python/simulateur/connecteur-modules/connecteur',
ancres: ["brancher-sur-le-connecteur"],
},
{
titre: "Modules Jacdac",
texte: "Régler, débrancher et rebrancher des modules, commander un servomoteur.",
image: '/img/software/steami-python/simulateur-jacdac.webp',
alt: "Le bloc Modules Jacdac : un curseur à 75 % et un anneau de 8 LED bleues",
lien: '/docs/software/micropython/outils/steami-python/simulateur/connecteur-modules/modules-jacdac',
ancres: ["brancher-des-modules-jacdac"],
},
{
titre: "Fichiers",
texte: "Écrire des mesures dans un fichier et le télécharger pour un tableur.",
image: '/img/software/steami-python/simulateur-stockage.webp',
alt: "L'onglet Stockage, avec le fichier SERRE.CSV et les boutons Télécharger et Effacer",
lien: '/docs/software/micropython/outils/steami-python/simulateur/connecteur-modules/fichiers',
ancres: ["garder-des-mesures-dans-un-fichier"],
},
];

# Connecteur, modules et fichiers

Le simulateur imite aussi ce qui s'ajoute à la carte : ce qui se branche sur le connecteur, les modules Jacdac et le fichier du disque USB. Leurs réglages n'apparaissent, sous la carte dessinée, que si le programme s'en sert.

<AccueilCartes cartes={cartes} />
