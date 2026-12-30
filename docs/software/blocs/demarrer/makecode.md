---
title: Premier essai avec MakeCode
sidebar_position: 3
description: Assembler un premier programme sur makecode.steami.cc, l'essayer dans le simulateur, puis l'envoyer à la carte STeaMi.
---

# Premier essai avec MakeCode

Ce premier programme affiche la température sur l'écran de la carte, une fois par seconde : le même que dans le [premier essai avec Vittascience](./premier-essai.md), avec l'autre éditeur de blocs.

## Ce qu'il faut

- un ordinateur et la page [makecode.steami.cc](https://makecode.steami.cc/), sans installation ni compte ;
- pour la suite, une carte STeaMi et un câble USB qui transporte les données. Le début se fait sans carte.

## 1. Créer un projet

Sur la page d'accueil, cliquer sur **Nouveau projet** et lui donner un nom.

![La page d'accueil de MakeCode STeaMi : la bannière, puis Mes projets avec le bouton Nouveau projet, et le début des premiers programmes](/img/software/makecode/accueil.webp)

Plus bas, la même page propose des exemples tout prêts, rangés comme ceux de ce wiki.

## 2. Assembler le programme

Les blocs se prennent dans les catégories, au milieu, et se glissent dans **répéter indéfiniment**.

![L'éditeur : à gauche la carte simulée affiche Bonjour et 22 °C, au milieu les catégories de blocs, à droite le programme, en bas le bouton Télécharger](/img/software/makecode/editeur.webp)

- **effacer l'écran**, **afficher le titre** et **afficher la valeur** (Écran) : le dessin à refaire à chaque tour ;
- **température (°C)** (Capteurs), dans **arrondir … à 1 décimales** (Maths) ;
- **envoyer le texte** (Données) : écrit la mesure dans la console ;
- **pause 1000 ms** (Boucles) : attend une seconde.

La carte simulée, à gauche, lance le programme toute seule à chaque changement. Déplacer le curseur du thermomètre : la valeur change à l'écran.

## 3. Envoyer le programme à la carte

:::warning MicroPython est remplacé
MakeCode écrit son programme à la place de MicroPython et efface les fichiers enregistrés sur la carte. Pour revenir en arrière, voir [plus bas](#revenir-micropython).
:::

Avec **Chrome** ou **Edge** :

1. Brancher la carte.
2. Ouvrir le menu **…**, à droite de **Télécharger**, et choisir **Connecter l'appareil**. Suivre les étapes et choisir la carte STeaMi dans la fenêtre du navigateur.
3. Cliquer sur **Télécharger** : le programme part sur la carte et démarre.

![Le menu à droite du bouton Télécharger : Connecter l'appareil, Choisir le matériel, Télécharger en tant que fichier, Aide](/img/software/makecode/menu-telecharger.webp)

Avec un autre navigateur, choisir **Télécharger en tant que fichier** dans ce menu, puis copier le fichier `.hex` sur le lecteur **STEAMI**. La carte redémarre avec le programme.

Le programme reste sur la carte et repart à chaque mise sous tension.

## Revenir à MicroPython {#revenir-micropython}

Rien à faire à l'avance : au prochain téléversement, [Vittascience](./installation.md) propose d'installer MicroPython. Le bouton **Essayer sur la carte** des pages du wiki le propose aussi.

## En cas de problème

- **La carte n'apparaît pas** : vérifier le câble, puis fermer les autres pages et logiciels qui utilisent la carte. Sous Linux, voir [Linux : accès à la carte](../../preparer/linux-udev.md).
- **Autre chose** : la page [Dépannage](../../preparer/depannage.md) est classée par symptôme.

## La suite

- [Fiches Let's STEAM du Wiki@LAB](https://wiki.labaixbidouille.com/projets/lets-steam) : quinze fiches d'activités pour la classe, de la première LED à la collecte de données.
- [Premiers programmes](../apprendre/premiers-programmes/index.md) : choisir **MakeCode** au-dessus d'un programme pour voir ses blocs dans cet éditeur.
- [Utiliser MakeCode](../outils/makecode/index.md) : le JavaScript, l'enregistrement et les exemples du wiki.
