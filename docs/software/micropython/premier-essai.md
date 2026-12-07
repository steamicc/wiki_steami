---
title: Premier essai pas à pas
sidebar_label: Premier essai pas à pas
sidebar_position: 2
---

import TOCInline from '@theme/TOCInline';

# Premier essai pas à pas

Ce guide montre, écran par écran, comment lancer un programme MicroPython du wiki sur la carte, depuis le navigateur, et lire ce qu'il affiche. Il prend pour exemple le premier programme de la page [Température, humidité, pression](./capteurs/environnement) : la carte y mesure la température, l'humidité et la pression une fois par seconde. C'est le même exemple que le premier essai [en Arduino](../arduino/premier-essai) et [en blocs](../blocs/premier-essai). Le même parcours vaut pour tous les programmes qui ont le bouton **Essayer sur la carte**, dont les exemples de la bibliothèque présentés dans [Exemples à essayer](./exemples/). Compter cinq minutes, une de plus si MicroPython doit être installé.

La page [Essayer le code sur la carte](./essayer) détaille chaque étape et les cas particuliers.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

:::note

Le bouton d'installation affiche la version de MicroPython retenue par le wiki au moment de la lecture (ici `v0.63.11` sur les captures).

:::

## Ce qu'il faut

- une carte STeaMi ;
- un câble USB qui transporte les données (certains câbles ne servent qu'à la charge) ;
- un ordinateur avec **Chrome** ou **Edge**. Avec un autre navigateur, le bouton est remplacé par un renvoi vers [Thonny](./outils/thonny) et [mpremote](./outils/mpremote).

Rien à installer sur l'ordinateur, sauf sous Linux : une règle `udev` donne au navigateur l'accès à la carte (voir [Linux : accès à la carte](../linux-udev)). Fermer Thonny et `mpremote` s'ils sont ouverts : ils occupent la carte.

## 1. Brancher la carte

Brancher le câble USB sur le connecteur de la carte, en haut de la partie ronde sur la photo, puis sur l'ordinateur. La carte s'allume, et un lecteur nommé **STEAMI** apparaît sur l'ordinateur : il n'y a pas besoin de l'ouvrir.

![Carte STeaMi V1c vue de dessus, partie ronde en haut et connecteur doré en bas, branchée en USB : le câble arrive en haut de la partie ronde ; à droite de l'écran, le petit capteur de température BME280 (U14) est entouré](/img/software/carte-v1c-branchee.jpg)

Le capteur de température de la V1c, le BME280 (repère U14 du schéma), est le petit boîtier carré métallique à droite de l'écran, entre les repères U12 et U15. Il mesure aussi l'humidité et la pression. Sur une V1a ou une V1b, ces mesures viennent d'autres composants (WSEN-HIDS et WSEN-PADS), et le programme marche de la même façon.

## 2. Lancer l'essai

Ouvrir la page [Température, humidité, pression](./capteurs/environnement). Le premier programme est celui de la section **Mesurer la température, l'humidité et la pression**. Au-dessus du code, l'encadré montre le bouton **Essayer sur la carte** et l'état de la carte, « Carte : déconnectée ».

![Encadré du programme de la température : bouton orange « Essayer sur la carte » et état « Carte : déconnectée » au-dessus du code](/img/software/micropython/essayer-micropython-01-bouton.png)

Cliquer sur **Essayer sur la carte**. La première fois, le navigateur ouvre une fenêtre qui liste les cartes branchées. Cliquer sur **STeaMi CMSIS-DAP**, puis sur **Connexion**.

![Fenêtre du navigateur « … souhaite se connecter » (ici pendant un essai en local) : la liste contient STeaMi CMSIS-DAP, avec les boutons Annuler et Connexion](/img/software/micropython/essayer-micropython-02-choix-carte.png)

La carte n'est choisie qu'une fois. Ensuite, même après un rechargement de la page, la carte déjà autorisée est reprise sans cette fenêtre, tant qu'elle est la seule STeaMi autorisée qui est branchée.

L'état passe à « Carte : connexion… », puis à « Carte : connectée ». Le wiki vérifie alors la carte : son interface USB (le DAPLink), puis sa version de MicroPython.

## 3. Installer MicroPython, si la carte le demande

Une carte qui a déjà la bonne version de MicroPython passe directement à l'étape 4. Sinon (carte neuve, programme Arduino, version plus ancienne), un encart propose d'installer MicroPython.

![Encadré d'installation au-dessus du code : « Cette carte ne semble pas avoir MicroPython. Installer MicroPython v0.63.11 pour essayer cet exemple. », la durée, l'avertissement sur l'effacement des fichiers de la carte, puis les boutons « Installer MicroPython v0.63.11 » et « Annuler »](/img/software/micropython/essayer-micropython-03-installer.png)

:::warning

L'installation efface les fichiers enregistrés sur la carte, `main.py` compris. Les copier avant sur l'ordinateur, avec [Thonny](./outils/thonny#gérer-les-fichiers) ou [mpremote](./outils/mpremote#copier-des-fichiers-sur-la-carte).

:::

Rien n'est installé sans un clic sur **Installer MicroPython**. Si MicroPython est déjà installé sur la carte mais qu'un autre outil la tient, ne pas installer : fermer l'outil, ou appuyer sur **Reset**, puis réessayer.

Après le clic, une barre de progression suit l'envoi du firmware. L'installation prend moins d'une minute (37 secondes sur une V1c). Pendant ce temps, ne pas débrancher la carte ni fermer la page.

![Encadré pendant l'installation : état « Carte : installation », barre de progression à 35 % et message « Installation de MicroPython (moins d'une minute) : ne pas débrancher la carte ni fermer la page… » au-dessus du code](/img/software/micropython/essayer-micropython-04-installation.png)

À la fin, la carte redémarre et le programme est lancé.

## 4. Lire la console

Quand le programme tourne, l'état devient « Carte : programme en cours » et la console s'ouvre sous le code. Cliquer sur **Voir la console** pour y accéder depuis les commandes. Elle affiche ce que le programme écrit avec `print()` : d'abord le composant de chaque mesure, `BME280` trois fois sur une V1c, puis une ligne de mesures chaque seconde.

![Encadré pendant l'exécution : boutons « Essayer sur la carte », « Arrêter », « Déconnecter » et lien « Voir la console », état « Carte : programme en cours », message « Programme en cours. », le code, puis la console avec trois lignes « Composant : BME280 » et des lignes « 25.4 °C  26 %  1016.2 hPa  -24 m »](/img/software/micropython/essayer-micropython-05-console.png)

La console défile toute seule pour montrer les dernières lignes. Pour relire les précédentes, la faire remonter : elle reste alors en place, et reprend le défilement une fois redescendue tout en bas.

Le programme tourne dans la mémoire vive de la carte, sans être enregistré : le `main.py` de la carte n'est pas touché.

## 5. Arrêter le programme

Ce programme ne s'arrête pas seul. Cliquer sur **Arrêter** : le message devient « Programme arrêté. » et la console garde ce qu'elle a reçu.

![Encadré après un clic sur Arrêter : lien « Voir la console », état « Carte : connectée », message « Programme arrêté. », le code, puis la console avec les dernières mesures](/img/software/micropython/essayer-micropython-06-arret.png)

Lancer un autre programme de la page arrête aussi celui qui tourne. Le bouton **Déconnecter** libère la carte, pour que Thonny, `mpremote` ou un Codespace puisse s'en servir.

## Programmes qui modifient la carte

Quelques exemples modifient la carte de façon durable, par exemple en écrivant dans sa zone de configuration (voir [Exemples qui modifient la carte](./exemples/#exemples-qui-modifient-la-carte)). Pour eux, le clic ouvre d'abord un encart qui dit ce qui sera modifié. Le programme n'est lancé qu'après **Lancer quand même**. **Annuler** l'abandonne sans rien envoyer à la carte.

![Encadré avec encart de confirmation au-dessus du code (ici sur un programme d'essai) : « Ce programme modifie la carte de façon durable. », ce qui sera modifié, puis les boutons « Lancer quand même » et « Annuler »](/img/software/micropython/essayer-micropython-07-confirmation.png)

## Quand le programme s'arrête sur une erreur

Une erreur Python arrête le programme. Le message « Le programme s'est arrêté sur une erreur : lire le message dans la console. » s'affiche, et la console montre le message d'erreur (_traceback_) en rouge, sous les lignes écrites par le programme avant l'erreur.

![Encadré d'un programme d'essai qui lit valeurs[10] dans une liste de trois éléments : message d'erreur au-dessus du code, puis sous le code la console affiche « avant l'erreur », suivie en rouge de « Traceback (most recent call last): », la ligne qui donne le numéro de ligne 3, et « IndexError: list index out of range »](/img/software/micropython/essayer-micropython-08-erreur.png)

La ligne `File "<stdin>", line 3` donne le numéro de la ligne du programme où l'erreur s'est produite.

## En cas de problème

- **La fenêtre de connexion ne liste pas la carte** : vérifier le câble (un câble de charge seule ne suffit pas), puis rebrancher la carte.
- **« Accès à la carte refusé par le système »** : sous Linux, ajouter la règle `udev` ; sinon, fermer l'autre onglet ou le Codespace qui tient la carte. Voir [Accès à la carte refusé](./essayer#accès-à-la-carte-refusé).
- **« La carte ne répond pas »** : fermer Thonny ou `mpremote`, ou appuyer sur le bouton **Reset** de la carte, puis réessayer.
- **Un encart propose de mettre à jour le DAPLink** : suivre les étapes affichées, ou cliquer sur **Plus tard**. Voir [Mise à jour du DAPLink](./essayer#mise-à-jour-du-daplink).

Les autres cas sont décrits dans [Essayer le code sur la carte](./essayer#dépannage).

## Sans Chrome ni Edge

Firefox et Safari ne savent pas parler à la carte par USB. Le bouton **Essayer sur la carte** est alors remplacé par un renvoi vers [Thonny](./outils/thonny) et [mpremote](./outils/mpremote), qui envoient le programme à la carte depuis l'ordinateur. Voir [Sans Chrome ni Edge](./essayer#sans-chrome-ni-edge).

## Voir aussi

- La même page [en Arduino](../arduino/premier-essai) et [en blocs](../blocs/premier-essai).
