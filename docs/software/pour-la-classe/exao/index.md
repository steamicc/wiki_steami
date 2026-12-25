---
title: Expérimenter avec la carte (ExAO)
sidebar_label: ExAO
sidebar_position: 2
description: 'Des expériences de sciences où la carte STeaMi fait les mesures : temps de réaction, accélération, pendule, éolienne, ensoleillement, position et vitesse, ressort. Matériel, gestes communs et récupération des mesures dans un tableur.'
---

import TOCInline from '@theme/TOCInline';
import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore Jacdac jacdac KittenBot exao fich -->

export const cartes = [
{
titre: 'Temps de réaction',
texte: "Comparer un son et une lumière, puis mesurer l'effet d'une distraction.",
image: '/img/software/fiches/bouton.webp',
alt: 'La carte STeaMi vue de face : la croix directionnelle à gauche, les boutons A et B à droite',
lien: '/docs/software/pour-la-classe/exao/temps-reaction',
},
{
titre: 'Accélération du corps',
texte: 'Suivre un saut, de la poussée à la réception, avec la carte tenue contre soi.',
image: '/img/software/fiches/accelerometre.webp',
alt: "La face arrière de la carte STeaMi, avec l'emplacement de l'accéléromètre",
lien: '/docs/software/pour-la-classe/exao/acceleration-corps',
},
{
titre: "Période d'un pendule",
texte: 'Changer la longueur du fil, puis la masse, et chercher ce qui compte.',
image: '/img/software/communication/jacdac-v1c.webp',
alt: 'Le connecteur Jacdac de la carte STeaMi V1c',
lien: '/docs/software/pour-la-classe/exao/pendule',
},
{
titre: "Vitesse d'une éolienne",
texte: "Compter les tours par minute d'une éolienne ou d'un anémomètre selon le vent.",
image: '/img/software/communication/jacdac-v1c.webp',
alt: 'Le connecteur Jacdac de la carte STeaMi V1c',
lien: '/docs/software/pour-la-classe/exao/eolienne-tours',
},
{
titre: "Puissance d'une éolienne",
texte: 'Faire soulever une masse par le vent et calculer la puissance utile.',
image: '/img/software/communication/jacdac-v1c.webp',
alt: 'Le connecteur Jacdac de la carte STeaMi V1c',
lien: '/docs/software/pour-la-classe/exao/eolienne-levage',
},
{
titre: 'Ensoleillement',
texte: 'Enregistrer la lumière reçue près d’une fenêtre, du matin au soir.',
image: '/img/software/communication/jacdac-v1c.webp',
alt: 'Le connecteur Jacdac de la carte STeaMi V1c',
lien: '/docs/software/pour-la-classe/exao/ensoleillement',
},
{
titre: 'Position et temps',
texte: "Suivre un chariot ou une balle, et lire sa vitesse sur un graphique.",
image: '/img/software/blocs/distance-mesure-v1c.webp',
alt: "L'écran rond affiche une distance en millimètres",
lien: '/docs/software/pour-la-classe/exao/position-temps',
},
{
titre: "Oscillations d'un ressort",
texte: "Mesurer la période d'une masse suspendue et en déduire la raideur du ressort.",
image: '/img/hardware/sur-la-carte/vl53l1x-v1c.webp',
alt: 'Le capteur de distance, entouré sur la face avant de la carte STeaMi V1c',
lien: '/docs/software/pour-la-classe/exao/ressort',
},
];

# Expérimenter avec la carte (ExAO)

L'**ExAO**, ou expérimentation assistée par ordinateur, confie la mesure à un capteur relié à un petit ordinateur : les élèves ont plus de temps pour régler l'expérience et discuter les résultats. Ici, la carte STeaMi mesure, affiche la valeur et la range dans un fichier, qui s'ouvre ensuite dans un tableur.

Chaque page prépare une séance : le montage, le programme, le protocole, puis l'exploitation des mesures.

<!-- EN ATTENTE : remplacer les images des cartes par les photos des montages. -->

<AccueilCartes cartes={cartes} />

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Ce qu'il faut

Pour toutes les activités :

- une carte STeaMi par groupe et un câble USB qui transporte les données ;
- un ordinateur avec Chrome ou Edge, et un tableur.

Certaines activités se font avec la carte seule. Les autres ajoutent un **module Jacdac** : un petit capteur qui se branche par un câble, sans soudure ni plaque d'essai. Ceux de ces pages viennent du kit Jacdac A de KittenBot.

| Activité                                         | Module Jacdac | Fichier de mesures |
| ------------------------------------------------ | ------------- | ------------------ |
| [Temps de réaction](./temps-reaction.md)         | aucun         | `REACTION.CSV`     |
| [Accélération du corps](./acceleration-corps.md) | aucun         | `ACCEL.CSV`        |
| [Période d'un pendule](./pendule.md)             | Magnet Sensor | `PENDULE.CSV`      |
| [Vitesse d'une éolienne](./eolienne-tours.md)    | Magnet Sensor | `EOLIENNE.CSV`     |
| [Puissance d'une éolienne](./eolienne-levage.md) | Magnet Sensor | `LEVAGE.CSV`       |
| [Ensoleillement](./ensoleillement.md)            | Light Sensor  | `SOLEIL.CSV`       |
| [Position et temps](./position-temps.md)         | aucun         | `POSITION.CSV`     |
| [Oscillations d'un ressort](./ressort.md)        | aucun         | `RESSORT.CSV`      |

Le reste du matériel (fil, masse, aimant, ventilateur) est indiqué sur chaque page.

**Le firmware MicroPython de la carte** doit être à jour : avec une version trop ancienne, effacer les mesures peut empêcher les capteurs de répondre. Avant la séance, lancer une fois un programme avec **Essayer sur la carte**, depuis ce wiki, sur chaque carte : si la mise à jour est nécessaire, un encart propose de l'installer. Elle efface les programmes enregistrés sur la carte. Sans ce bouton, suivre [Installation du firmware MicroPython](../../micropython/demarrer/installation.md#méthode-2--glisser-déposer).

**Le programme** est déjà écrit, en MicroPython, une version du langage Python pour les petites cartes. Le bouton **Essayer sur la carte**, au-dessus du code, l'envoie à la carte depuis le navigateur ; le [premier essai pas à pas](../../micropython/demarrer/premier-essai.md) montre comment s'en servir. Il prévient que le programme écrit sur la carte : cliquer sur **Lancer quand même**.

**La bibliothèque `jacdac`**, dont les modules ont besoin, est installée par ce même bouton la première fois, avec une connexion à Internet. Les autres façons de l'installer sont dans [Installer la bibliothèque](../../micropython/parcours/jacdac/index.md#installer).

<!-- EN ATTENTE : vérifier que les programmes ExAO tournent dans le simulateur de STeaMi Python avant d'annoncer qu'on peut y préparer la séance. -->

## Les gestes communs

- **Bouton A** : démarrer. Selon l'activité, un autre appui met la mesure en pause, arrête la série ou ne fait rien ; la page de l'activité le précise.
- **Bouton B, tenu pendant le démarrage** : effacer le fichier de mesures. Tenir B, démarrer le programme, et ne lâcher qu'au message « Effacement ».

Pour démarrer le programme en tenant B :

- **depuis la page du wiki** : cliquer sur **Essayer sur la carte**, tenir **B**, puis cliquer sur **Lancer quand même**. La première fois, lancer d'abord le programme sans tenir B : le navigateur peut demander de choisir la carte ou d'installer MicroPython ;
- **depuis l'éditeur STeaMi Python**, si un réglage du programme a été changé : tenir **B**, puis cliquer sur **Essayer**, avec **Carte** choisi à côté. Le bouton de la page du wiki relancerait le programme d'origine, sans le changement ;
- **si le programme est enregistré sur la carte** : tenir **B** et appuyer brièvement sur le bouton **Reset**, au dos de la carte. Un tel programme démarre aussi tout seul dès que la carte est alimentée.

L'écran affiche la dernière valeur avec son unité. Il signale aussi les problèmes de fichier :

| À l'écran                        | Ce que cela veut dire                                  | Que faire                                                  |
| -------------------------------- | ------------------------------------------------------ | ---------------------------------------------------------- |
| « Autre fichier »                | La carte contient les mesures d'une autre activité     | **B** les efface ; **A** continue sans rien enregistrer    |
| « Fichier plein »                | Il ne reste plus de place pour de nouvelles mesures    | Copier le fichier, puis l'effacer avec **B** au démarrage  |
| « Pas de disque »                | La carte n'arrive pas à écrire dans le fichier         | Débrancher la carte (et sa batterie), rebrancher, relancer |
| « sans fichier », « sans fich. » | Les mesures s'affichent, mais ne sont pas enregistrées | Noter les valeurs à la main, ou relancer le programme      |

## Récupérer les mesures {#recuperer-les-mesures}

1. Attendre la fin de la mesure et de l'enregistrement.
2. Débrancher le câble USB, **et la batterie** si la carte en a une. Le bouton Reset ne suffit pas.
3. Rebrancher la carte et ouvrir le lecteur **STEAMI**.
4. Copier le fichier `.CSV` sur l'ordinateur et lui donner un nom clair, par exemple celui du groupe.
5. Pour continuer, relancer le programme. Lancé avec **Essayer sur la carte**, il n'est pas enregistré et disparaît au débranchement. Un programme enregistré avec **Envoyer**, dans l'éditeur en ligne [STeaMi Python](../../micropython/outils/steami-python/carte.md#envoyer-sur-la-carte), redémarre seul.
6. Si les mesures copiées ne servent plus sur la carte, les effacer en tenant **B** à ce démarrage (voir [Les gestes communs](#les-gestes-communs)).

:::warning Un seul fichier sur la carte

La carte ne garde qu'un fichier de mesures à la fois, commun à tous les programmes. Copier les mesures à conserver **avant** de changer d'activité ou de prêter la carte à un autre groupe. Supprimer le fichier sur le lecteur **STEAMI** l'efface aussi de la carte.

:::

### Un fichier de 8 000 octets au plus

Un octet correspond à peu près à un caractère : 8 000 octets font quelques centaines de lignes. Plus le fichier grossit, plus la carte met de temps à y écrire. Les programmes de ces activités s'arrêtent donc d'écrire à cette taille. Chaque page indique ce que le fichier peut contenir.

Les mesures s'ajoutent à la suite, même après un redémarrage : une ligne vide sépare alors les anciennes des nouvelles.

### Ouvrir le fichier dans un tableur

Le fichier est un simple texte, au format **CSV**. La première ligne donne le nom et l'unité de chaque colonne. Les colonnes sont séparées par des **points-virgules**, et les nombres à virgule sont écrits avec un **point** : `23.4` pour 23,4.

Un tableur réglé en français attend une virgule, et peut prendre `23.4` pour du texte. Deux solutions :

- **avec LibreOffice Calc** : dans la fenêtre qui s'ouvre avec le fichier, choisir la langue **Anglais (USA)** et cocher le séparateur **Point-virgule** ;
- **avec un autre tableur** : ouvrir d'abord la copie dans un éditeur de texte (Bloc-notes, par exemple), remplacer tous les points par des virgules, enregistrer, puis l'ouvrir dans le tableur.

Pour tracer une grandeur en fonction du temps, choisir un graphique en **nuage de points** : il respecte l'écart réel entre les mesures.

## Voir aussi

- [Collecter des données](../../micropython/apprendre/mesurer/collecter-donnees.md) : un premier relevé de température, avec l'explication du programme.
- [Modules Jacdac](../../micropython/parcours/jacdac/index.md) : brancher les modules et comprendre leurs messages.
- [Pour la classe](../index.md) : les autres activités, et la préparation des cartes avant la séance.

_Sauf « Position et temps » et « Oscillations d'un ressort », ces activités sont adaptées des fiches [The Dexter Lab](https://wiki.labaixbidouille.com/ressources/thedexterlab) (Erasmus+) du Wiki@LAB, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr). Chaque page adaptée renvoie à sa fiche d'origine._
