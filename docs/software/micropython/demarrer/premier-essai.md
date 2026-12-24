---
title: Premier essai pas à pas
sidebar_label: Premier essai pas à pas
sidebar_position: 2
description: Lancer un premier programme MicroPython du wiki sur la carte STeaMi, depuis le navigateur, et lire ce qu'il affiche.
---

# Premier essai pas à pas

Ce guide montre, écran par écran, comment lancer un premier programme sur la carte et lire ce qu'il affiche. Le programme mesure la température chaque seconde, l'affiche sur l'écran de la carte et l'écrit dans la console. Il est déjà écrit, et un bouton l'envoie sur la carte.

![Écran rond de 240 pixels d'une V1c : Bonjour en haut, 26.4 °C au centre](/img/software/blocs/premier-programme-v1c.webp)

**Durée** : cinq minutes, une de plus si MicroPython doit être installé.

## Ce qu'il faut

- une carte STeaMi ;
- un câble USB qui transporte les données (certains câbles ne servent qu'à la charge) ;
- un ordinateur avec **Chrome** ou **Edge**. Avec un autre navigateur, voir [Sans Chrome ni Edge](../outils/essayer-sur-la-carte.md#sans-chrome-ni-edge).

Rien à installer sur l'ordinateur, sauf sous Linux : une règle `udev` donne au navigateur l'accès à la carte (voir [Linux : accès à la carte](../../preparer/linux-udev.md)). Fermer Thonny et `mpremote` s'ils sont ouverts : ils occupent la carte.

## 1. Brancher la carte

Brancher le câble USB sur le connecteur de la carte, en haut de la partie ronde sur la photo, puis sur l'ordinateur. La carte s'allume, et un lecteur nommé **STEAMI** apparaît sur l'ordinateur : il n'y a pas besoin de l'ouvrir.

![Carte STeaMi V1c vue de dessus, partie ronde en haut et connecteur doré en bas, branchée en USB : le câble arrive en haut de la partie ronde ; à droite de l'écran, le petit capteur de température BME280 (U14) est entouré](/img/software/carte-v1c-branchee.jpg)

Le capteur de température de la V1c, le BME280 (repère U14 du schéma), est le petit boîtier carré métallique à droite de l'écran, entre les repères U12 et U15. Une V1a ou une V1b a un autre capteur, et le programme marche de la même façon.

## 2. Lancer l'essai

Voici le programme :

```python file=.external/micropython-steami-sample/examples/carte/premier-programme/main.py

```

**Dossier** : <LienSample id="carte/premier-programme" />.

Au-dessus du code, cliquer sur **Essayer sur la carte**. La première fois, le navigateur ouvre une fenêtre qui liste les cartes branchées. Cliquer sur **STeaMi CMSIS-DAP**, puis sur **Connexion**.

![Fenêtre du navigateur « wiki.steami.cc souhaite se connecter » : la liste contient STeaMi CMSIS-DAP, avec les boutons Annuler et Connexion](/img/software/micropython/essayer-micropython-02-choix-carte.webp)

La carte n'est choisie qu'une fois : les essais suivants se passent de cette fenêtre.

L'état passe à « Carte : connexion… », puis à « Carte : connectée ». Le wiki vérifie alors que MicroPython est installé sur la carte.

## 3. Installer MicroPython, si la carte le demande

MicroPython est le programme qui permet à la carte de lire du Python. Une carte déjà à jour passe directement à l'étape 4. Sinon (carte neuve, programme Arduino, version plus ancienne), un encart propose d'installer MicroPython. Le numéro de version affiché peut être plus récent que celui de l'image.

![Encadré d'installation au-dessus du code : « Cette carte ne semble pas avoir MicroPython. Installer MicroPython v0.82.4 pour essayer cet exemple. », la durée, l'avertissement sur l'effacement des fichiers de la carte, puis les boutons « Installer MicroPython v0.82.4 » et « Annuler »](/img/software/micropython/essayer-micropython-03-installer.webp)

:::warning

L'installation efface les fichiers enregistrés sur la carte, `main.py` compris. Si la carte contient des programmes à garder, les copier d'abord sur l'ordinateur, avec [STeaMi Python](../outils/steami-python/carte.md#les-fichiers-de-la-carte), [Thonny](../outils/thonny/fichiers/index.md#copier-entre-lordinateur-et-la-carte) ou [mpremote](../outils/mpremote/commandes.md#copier).

:::

Rien n'est installé sans un clic sur **Installer MicroPython**. Si MicroPython est déjà installé sur la carte mais qu'un autre outil la tient, ne pas installer : fermer l'outil, ou appuyer sur **Reset**, puis réessayer.

Après le clic, une barre de progression suit l'envoi. L'installation prend moins d'une minute. Pendant ce temps, ne pas débrancher la carte ni fermer la page, sinon la carte reste sans firmware. Après une installation interrompue, débrancher la carte (et sa batterie, s'il y en a une), la rebrancher, puis relancer l'installation.

![Encadré pendant l'installation : état « Carte : installation », barre de progression à moitié et message « Installation de MicroPython (moins d'une minute) : ne pas débrancher la carte ni fermer la page… » au-dessus du code](/img/software/micropython/essayer-micropython-04-installation.webp)

À la fin, la carte redémarre et le programme est lancé.

## 4. Regarder l'écran, puis la console

Quand le programme tourne, l'écran de la carte montre « Bonjour » et la température. Poser un doigt sur le capteur : la valeur monte.

Sur la page, l'état devient « Carte : programme en cours » et la **console** s'ouvre sous le code. Elle affiche ce que le programme écrit avec `print()` : la carte reconnue, puis la même température, chaque seconde.

![Encadré pendant l'exécution : état « Carte : programme en cours », message « Programme en cours. », le code, puis la console avec des lignes « 23.4 °C » ; dessous, la ligne >>> « Possible une fois le programme arrêté »](/img/software/micropython/essayer-micropython-05-console.webp)

La console défile toute seule pour montrer les dernières lignes. Pour relire les précédentes, la faire remonter : elle reste alors en place, et reprend le défilement une fois redescendue tout en bas.

Le programme n'est pas enregistré sur la carte : il disparaît quand elle redémarre.

## 5. Arrêter le programme

Ce programme ne s'arrête pas seul. Cliquer sur **Arrêter** : le message devient « Programme arrêté. » et la console garde ce qu'elle a reçu. La ligne `>>>`, sous la console, accepte alors des commandes : voir [Taper une commande](../outils/essayer-sur-la-carte.md#taper-une-commande).

![Encadré après un clic sur Arrêter : lien « Voir la console », état « Carte : connectée », message « Programme arrêté. », le code, puis la console avec les dernières mesures](/img/software/micropython/essayer-micropython-06-arret.webp)

Le bouton **Déconnecter** libère la carte, pour qu'un autre outil puisse s'en servir.

## La suite

La carte vient d'exécuter un premier programme. Il reste à le changer, puis à en écrire un.

- Dans ce programme, remplacer « Bonjour » par son prénom : ouvrir le programme avec **Ouvrir dans STeaMi Python**, changer le texte, puis l'essayer (voir [STeaMi Python](../outils/steami-python/index.md)).
- [Premiers programmes](../apprendre/premiers-programmes/index.md) : la LED, les boutons, le son et l'écran, un programme court à la fois.

<a id="dépannage"></a>Si quelque chose n'a pas marché, voir le [dépannage du bouton](../outils/essayer-sur-la-carte.md#dépannage).

<a id="un-programme-lancé-sans-être-enregistré"></a><a id="programmes-qui-modifient-la-carte"></a><a id="quand-le-programme-sarrête-sur-une-erreur"></a><a id="sans-chrome-ni-edge"></a>La page [Le bouton Essayer sur la carte](../outils/essayer-sur-la-carte.md) explique tout ce qu'il fait.

## Voir aussi

- La même page [en Arduino](../../arduino/demarrer/premier-essai.md) et [en blocs](../../blocs/demarrer/premier-essai.md).
- [Installation du firmware](./installation.md) : installer MicroPython à la main.
