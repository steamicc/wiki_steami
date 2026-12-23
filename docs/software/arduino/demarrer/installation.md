---
title: Installation
sidebar_position: 1
description: Installer l'Arduino IDE, la carte STeaMi et la bibliothèque STeaMi, puis vérifier avec un exemple que tout marche.
---

# Installation

Pour écrire ses propres programmes en Arduino, il faut trois choses sur l'ordinateur : un logiciel, l'**Arduino IDE** ; la définition de la carte STeaMi ; la bibliothèque **STeaMi**, qui sait parler à l'écran et aux capteurs. L'installation se fait une seule fois. Le téléchargement peut être long.

Pour envoyer d'abord un programme du wiki sans rien installer, commencer par le [Premier essai pas à pas](./premier-essai.md).

## Prérequis

- une carte STeaMi et un câble USB qui transporte les données (certains câbles ne servent qu'à la charge) ;
- un ordinateur où l'installation de logiciels est permise. Sinon, le [Codespace](../outils/codespace/index.md) marche dans un navigateur, sans rien installer.

## 1. Installer l'Arduino IDE et la carte STeaMi

1. Installer l'[Arduino IDE 2](https://www.arduino.cc/en/software).
2. Ajouter l'adresse du paquet STM32 dans les préférences.
3. Installer le paquet **STM32 MCU based boards** avec le gestionnaire de cartes : il contient la carte STeaMi.
4. Brancher la carte et choisir **STeaMi Board** dans la liste des cartes.

La page [Installer l'Arduino IDE](../outils/arduino-ide.md) montre chaque étape en images, avec l'adresse à copier.

![Sélecteur de carte de la barre d'outils, déplié : il propose « STeaMi Board » sur le port /dev/ttyACM0](/img/software/arduino/arduino-ide-03-choix-carte.webp)

## 2. Installer la bibliothèque STeaMi {#installer-la-bibliothèque-steami}

Une **bibliothèque** est un ensemble de programmes déjà écrits. Celle de la carte s'appelle **STeaMi**.

1. Ouvrir le **gestionnaire de bibliothèques** : icône de livres dans la barre latérale, ou **Outils → Gérer les bibliothèques**.
2. Rechercher **STeaMi** et cliquer sur **Installer**.
3. L'IDE propose d'installer aussi la bibliothèque **STM32duinoBLE**, utilisée par les exemples Bluetooth : choisir **Tout installer**.

Les mises à jour se font de la même façon : le gestionnaire de bibliothèques signale quand une nouvelle version est disponible.

## 3. Vérifier avec un exemple

La bibliothèque contient des exemples prêts à envoyer. Le plus simple commande la LED.

1. Ouvrir **Fichier → Exemples → STeaMi → STEAMI_BOARD → Led**. STeaMi est dans le bas du menu, sous « Exemples des librairies personnalisées ».
2. Cliquer sur **Téléverser**, la flèche vers la droite. L'IDE traduit le programme pour la carte, puis l'envoie. La première fois est la plus longue.
3. Regarder la carte : la LED s'allume en rouge, en vert, puis en bleu, et le bleu clignote. L'installation est terminée.

![Menu Fichier → Exemples de l'Arduino IDE : sous « Exemples des librairies personnalisées », le sous-menu STeaMi liste les composants, d'APDS9960 à WSEN-PADS, et LIS2MDL ses exemples BasicReader, DoorSensor, FieldMap, LowPowerOneShot, MagnetCompass, MagneticCalibration et TiltCompensatedHeading](/img/software/arduino/bibliotheques-03-exemples.webp)

Si le téléversement échoue, voir le [dépannage de l'Arduino IDE](../outils/arduino-ide.md#dépannage).

## La suite

- [Premier essai pas à pas](./premier-essai.md) : lire les mesures de la carte dans la console, depuis le wiki.
- [Premiers programmes](../apprendre/premiers-programmes/index.md) : écrire les siens, en commençant par la LED.

<a id="installation-sans-accès-à-internet"></a><a id="si-les-drivers-avaient-été-copiés-à-la-main"></a><a id="programmes-écrits-avec-les-anciens-noms"></a>Une salle sans Internet, un ancien programme qui ne compile plus : voir [La bibliothèque STeaMi](../reference/bibliotheque.md).

<a id="les-drivers-des-composants"></a>L'en-tête à inclure pour chaque composant est expliqué dans [Pilotes bas niveau](../reference/pilotes.md#les-drivers-des-composants).

<a id="le-bus-ic-interne"></a>Pour brancher un pilote sur le bus des capteurs, voir [Bus interne](../explorer/broches/i2c/index.md#bus-interne-i2c1).

## Voir aussi

- La même page [en MicroPython](../../micropython/demarrer/installation.md) et [en blocs](../../blocs/demarrer/installation.md).
- [Dépannage](../../preparer/depannage.md) : les problèmes courants de branchement, de connexion et de mise à jour, classés par symptôme.
