---
title: Premier essai pas à pas
sidebar_label: Premier essai pas à pas
sidebar_position: 2
description: Envoyer un premier programme Arduino du wiki sur la carte STeaMi, depuis le navigateur, et lire ce qu'il affiche.
---

# Premier essai pas à pas

Ce guide montre, écran par écran, comment envoyer un premier programme sur la carte et lire ce qu'il affiche. Le programme mesure la température, l'humidité et la pression une fois par seconde. Il est déjà écrit et déjà compilé, sur une page du wiki, et un bouton l'envoie sur la carte. En Arduino, un programme s'appelle aussi un **croquis**.

**Durée** : cinq minutes.

## Ce qu'il faut

- une carte STeaMi ;
- un câble USB qui transporte les données (certains câbles ne servent qu'à la charge) ;
- un ordinateur avec **Chrome** ou **Edge**. Avec un autre navigateur, voir [Sans Chrome ni Edge](../outils/essayer-sur-la-carte.md#sans-chrome-ni-edge).

Rien à installer sur l'ordinateur, sauf sous Linux : une règle `udev` donne au navigateur l'accès à la carte (voir [Linux : accès à la carte](../../preparer/linux-udev.md)).

## 1. Brancher la carte

Brancher le câble USB sur le connecteur de la carte, en haut de la partie ronde sur la photo, puis sur l'ordinateur. La carte s'allume, et un lecteur nommé **STEAMI** apparaît sur l'ordinateur : il n'y a pas besoin de l'ouvrir.

![Carte STeaMi V1c vue de dessus, partie ronde en haut et connecteur doré en bas, branchée en USB : le câble arrive en haut de la partie ronde ; à droite de l'écran, le petit capteur de température BME280 (U14) est entouré](/img/software/carte-v1c-branchee.jpg)

Le capteur de température de la V1c, le BME280 (repère U14 du schéma), est le petit boîtier carré métallique à droite de l'écran, entre les repères U12 et U15. Il mesure aussi l'humidité et la pression. Sur une V1a ou une V1b, ces mesures viennent d'autres composants (WSEN-HIDS et WSEN-PADS), et le programme marche de la même façon.

## 2. Lancer l'essai

Ouvrir la page [Mesurer la température, l'humidité et la pression](../explorer/environnement/mesurer.md). Au-dessus du code du premier croquis, l'encadré montre le bouton **Essayer sur la carte** et l'état de la carte, « Carte : déconnectée ».

![Encadré du croquis de la température : bouton orange « Essayer sur la carte » et état « Carte : déconnectée » au-dessus du code](/img/software/arduino/essayer-exemple-01-connecter.webp)

Cliquer sur **Essayer sur la carte**. La première fois, le navigateur ouvre une fenêtre qui liste les cartes branchées. Cliquer sur **STeaMi CMSIS-DAP**, puis sur **Connexion**.

![Fenêtre du navigateur « wiki.steami.cc souhaite se connecter » : la liste contient STeaMi CMSIS-DAP, avec les boutons Annuler et Connexion](/img/software/arduino/essayer-exemple-02-choix-carte.webp)

La carte n'est choisie qu'une fois : les essais suivants se passent de cette fenêtre. L'état passe à « Carte : connexion… », puis à « Carte : connectée ».

## 3. Téléversement de l'exemple

Téléverser, c'est envoyer le programme sur la carte. L'envoi démarre aussitôt et dure moins de dix secondes. Le message « Téléversement en cours… » s'affiche, avec une barre de progression. Pendant ce temps, ne pas débrancher la carte.

![Encadré du croquis de la température pendant l'envoi : boutons Essayer sur la carte et Déconnecter grisés, état « Carte : téléversement », barre de progression à 42 % et message « Téléversement en cours… » au-dessus du code](/img/software/arduino/essayer-exemple-03-televersement.webp)

L'exemple remplace le programme qui était sur la carte, MicroPython compris : pour revenir à MicroPython, réinstaller son firmware (voir [Installation du firmware MicroPython](/docs/software/micropython/demarrer/installation)).

## 4. Lire la console

Quand « Programme téléversé. » apparaît, l'exemple tourne sur la carte. L'état devient « Carte : programme en cours » et la console s'ouvre sous le code. Cliquer sur **Voir la console** pour y accéder depuis les commandes. Elle affiche ce que le programme écrit : ici, une ligne de mesures chaque seconde.

![Encadré du croquis de la température après le téléversement : boutons Essayer sur la carte, Déconnecter et lien « Voir la console », état « Carte : programme en cours », voyant « Réception série : données reçues », message « Programme téléversé. », puis le code et la console avec des lignes « Température : 25.46 °C  Humidité : 26.11 %  Pression : 1016.19 hPa  Altitude : -23.79 m »](/img/software/arduino/essayer-exemple-04-console.webp)

La console défile toute seule pour montrer les dernières lignes. Pour relire les précédentes, il suffit de la faire remonter : elle reste alors en place, et reprend le défilement une fois redescendue tout en bas.

L'écran de la carte ne change pas : ce croquis ne s'en sert pas, et il garde l'image laissée par le programme précédent.

## 5. Essayer un autre exemple

Les autres exemples de la page s'envoient de la même façon, avec leur bouton **Essayer sur la carte**. Le nouveau programme remplace le précédent.

Le bouton **Déconnecter** libère la carte, pour que l'[Arduino IDE](../outils/arduino-ide.md) ou un [Codespace](../outils/codespace/index.md) puisse s'en servir.

## La suite

La carte vient d'exécuter un premier programme. Il reste à en écrire un.

- [Premiers programmes](../apprendre/premiers-programmes/index.md) : la LED, les boutons, le son et l'écran, un programme court à la fois.

<a id="en-cas-derreur"></a>Si quelque chose n'a pas marché, voir le [dépannage du bouton](../outils/essayer-sur-la-carte.md#dépannage).

<a id="sans-chrome-ni-edge"></a>La page [Le bouton Essayer sur la carte](../outils/essayer-sur-la-carte.md) explique tout ce qu'il fait.

## Voir aussi

- La même page [en MicroPython](../../micropython/demarrer/premier-essai.md) et [en blocs](../../blocs/demarrer/premier-essai.md).
- [Installation](./installation.md) : installer l'Arduino IDE et la bibliothèque, pour écrire ses propres programmes.
