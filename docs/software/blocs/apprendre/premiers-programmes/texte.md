---
title: Écrire à l'écran
sidebar_position: 4
description: "Un titre, un cœur et une ligne sur l'écran rond."
---

<!-- cspell:ignore Novmicro -->

# Écrire à l'écran

Un réveil donne l'heure, une montre connectée compte les pas, un thermomètre de salon montre la température. Dans chacun, un petit écran rend visible ce que le programme sait.

La STeaMi a le sien : sur la V1c, un écran **rond**, en couleur, large de 240 pixels. Sur les V1a et V1b, il compte 128 pixels de large, en niveaux de gris. Le programme de cette page est le même pour toutes.

**Matériel** : la carte seule, aucun montage. **Durée** : environ 30 minutes.

## Le programme

Un titre en haut, un cœur `<3` au centre et une ligne de tirets en bas.

<Blocs sample="inovmicro/i10-texte-ecran" alt="Programme en blocs Vittascience qui initialise l'écran, efface l'affichage, place le titre Hello World en haut, le symbole <3 au centre et une ligne de tirets en bas, puis actualise l'écran." />

![Écran rond de la STeaMi V1c : Hello World en haut, un cœur écrit avec les caractères inférieur et 3 au centre, une ligne de tirets en bas](/img/software/fiches/i10-texte.webp)

## Comment ça marche

- **[Écran] effacer l'écran** repart d'une image noire.
- **[Écran] afficher le titre** écrit un texte centré en haut.
- **[Écran] afficher le texte … position …** écrit un texte à l'endroit choisi dans le menu : **centre** pour le cœur, **bas** pour les tirets.
- **[Écran] actualiser l'écran** envoie l'image à l'écran.

Il n'y a pas de boucle : le programme dessine une seule fois, puis se termine. L'image reste affichée.

Tout se passe comme derrière un rideau de théâtre. Les blocs qui dessinent préparent le décor dans la mémoire de la carte. **Actualiser l'écran** ouvre le rideau. L'oublier est l'erreur la plus fréquente : le programme tourne sans erreur, mais le dessin n'apparaît pas.

### Où écrire

L'écran est rond, sans coins visibles. Neuf positions nommées évitent les calculs, quelle que soit la taille de l'écran.

Le menu du bloc propose le centre, le haut, le bas, la gauche, la droite et les quatre diagonales.

## À essayer

1. Remplacer « Hello World » par un prénom, et choisir une autre position pour les tirets.
2. Ajouter un second texte, à gauche ou à droite.
3. Retirer le bloc **actualiser l'écran**, relancer, puis le remettre.

**Défi** : faire traverser l'écran de gauche à droite à un petit personnage dessiné avec les caractères `|_`. Il faut une boucle : effacer, écrire un peu plus loin, montrer, attendre.

Le bloc **[Écran] afficher le texte … au pixel x … y …** place un texte avec deux nombres : la distance au bord gauche et la distance au bord haut, en pixels.

La suite : [Afficher la température à l'écran](/docs/software/blocs/apprendre/premiers-programmes/ecran), où le texte change à chaque mesure. La page [Écran](/docs/software/blocs/explorer/ecran) présente les formes, les couleurs et les affichages tout prêts.

## Pour comprendre

- [Pixel art](https://fr.wikipedia.org/wiki/Pixel_art) : dessiner avec des pixels, des premiers jeux vidéo à aujourd'hui.
- [Susan Kare](https://fr.wikipedia.org/wiki/Susan_Kare) : la graphiste qui a dessiné les premières icônes du Macintosh sur du papier quadrillé.
- [Mémoire d'image](https://fr.wikipedia.org/wiki/M%C3%A9moire_d%27image) : là où l'image se prépare avant d'être montrée.

_D'après la fiche [Afficher du texte sur l'écran](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i10-texte-oled) du Wiki@LAB, qui propose aussi un déroulé pour la classe. Projet I-Novmicro #2, adapté de Let's STEAM, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._

**La suite** : [Afficher la température à l'écran](/docs/software/blocs/apprendre/premiers-programmes/ecran)
