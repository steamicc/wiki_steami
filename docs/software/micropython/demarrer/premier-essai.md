---
title: Premier essai pas à pas
sidebar_label: Premier essai pas à pas
sidebar_position: 2
---

import TOCInline from '@theme/TOCInline';

# Premier essai pas à pas

Ce guide montre, écran par écran, comment lancer un programme MicroPython du wiki sur la carte, depuis le navigateur, et lire ce qu'il affiche. Il prend pour exemple le premier programme de la page [Température, humidité, pression](../explorer/environnement.md) : la carte y mesure la température, l'humidité et la pression une fois par seconde. C'est le même exemple que le premier essai [en Arduino](../../arduino/demarrer/premier-essai.md) et [en blocs](../../blocs/demarrer/premier-essai.md). Le même parcours vaut pour tous les programmes qui ont le bouton **Essayer sur la carte**, dont les exemples de la bibliothèque présentés dans [Exemples à essayer](../reference/exemples/index.md). Compter cinq minutes, une de plus si MicroPython doit être installé.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

:::note

Le bouton d'installation affiche la version de MicroPython retenue par le wiki au moment de la lecture (ici `v0.63.11` sur les captures).

:::

## Ce qu'il faut

- une carte STeaMi ;
- un câble USB qui transporte les données (certains câbles ne servent qu'à la charge) ;
- un ordinateur avec **Chrome** ou **Edge**. Avec un autre navigateur, le bouton est remplacé par un renvoi vers [Thonny](../outils/thonny/index.md) et [mpremote](../outils/mpremote/index.md).

Rien à installer sur l'ordinateur, sauf sous Linux : une règle `udev` donne au navigateur l'accès à la carte (voir [Linux : accès à la carte](../../preparer/linux-udev.md)). Fermer Thonny et `mpremote` s'ils sont ouverts : ils occupent la carte.

## 1. Brancher la carte

Brancher le câble USB sur le connecteur de la carte, en haut de la partie ronde sur la photo, puis sur l'ordinateur. La carte s'allume, et un lecteur nommé **STEAMI** apparaît sur l'ordinateur : il n'y a pas besoin de l'ouvrir.

![Carte STeaMi V1c vue de dessus, partie ronde en haut et connecteur doré en bas, branchée en USB : le câble arrive en haut de la partie ronde ; à droite de l'écran, le petit capteur de température BME280 (U14) est entouré](/img/software/carte-v1c-branchee.jpg)

Le capteur de température de la V1c, le BME280 (repère U14 du schéma), est le petit boîtier carré métallique à droite de l'écran, entre les repères U12 et U15. Il mesure aussi l'humidité et la pression. Sur une V1a ou une V1b, ces mesures viennent d'autres composants (WSEN-HIDS et WSEN-PADS), et le programme marche de la même façon.

## 2. Lancer l'essai

Ouvrir la page [Température, humidité, pression](../explorer/environnement.md). Le premier programme est celui de la section **Mesurer la température, l'humidité et la pression**. Au-dessus du code, l'encadré montre le bouton **Essayer sur la carte** et l'état de la carte, « Carte : déconnectée ».

![Encadré du programme de la température : bouton orange « Essayer sur la carte » et état « Carte : déconnectée » au-dessus du code](/img/software/micropython/essayer-micropython-01-bouton.webp)

Cliquer sur **Essayer sur la carte**. La première fois, le navigateur ouvre une fenêtre qui liste les cartes branchées. Cliquer sur **STeaMi CMSIS-DAP**, puis sur **Connexion**.

![Fenêtre du navigateur « wiki.steami.cc souhaite se connecter » : la liste contient STeaMi CMSIS-DAP, avec les boutons Annuler et Connexion](/img/software/micropython/essayer-micropython-02-choix-carte.webp)

La carte n'est choisie qu'une fois. Ensuite, même après un rechargement de la page, la carte déjà autorisée est reprise sans cette fenêtre, tant qu'elle est la seule STeaMi autorisée qui est branchée. Pour essayer une autre carte, débrancher d'abord celle-ci. La connexion redémarre la carte : le programme qu'elle exécutait, par exemple son `main.py`, repart de zéro, puis le wiki l'interrompt.

L'état passe à « Carte : connexion… », puis à « Carte : connectée ». Le wiki vérifie alors la carte : son interface USB (le DAPLink), puis sa version de MicroPython.

## 3. Installer MicroPython, si la carte le demande

Le wiki affiche le code d'une version précise de la bibliothèque MicroPython STeaMi, celle du firmware qu'il propose d'installer. Une carte qui a cette version de MicroPython, ou une plus récente, passe directement à l'étape 4. Sinon (carte neuve, programme Arduino, version plus ancienne), un encart propose d'installer MicroPython.

![Encadré d'installation au-dessus du code : « Cette carte ne semble pas avoir MicroPython. Installer MicroPython v0.63.11 pour essayer cet exemple. », la durée, l'avertissement sur l'effacement des fichiers de la carte, puis les boutons « Installer MicroPython v0.63.11 » et « Annuler »](/img/software/micropython/essayer-micropython-03-installer.webp)

:::warning

L'installation efface les fichiers enregistrés sur la carte, `main.py` compris : avant d'écrire le firmware, elle efface toute la mémoire flash de la carte. Seule la [pile radio Bluetooth](../../preparer/pile-radio.md) reste en place. Copier ces fichiers avant sur l'ordinateur, avec [Thonny](../outils/thonny/fichiers.md#copier-entre-lordinateur-et-la-carte) ou [mpremote](../outils/mpremote/commandes.md#copier).

:::

Rien n'est installé sans un clic sur **Installer MicroPython**. Si MicroPython est déjà installé sur la carte mais qu'un autre outil la tient, ne pas installer : fermer l'outil, ou appuyer sur **Reset**, puis réessayer.

Après le clic, une barre de progression suit l'envoi du firmware. L'installation prend moins d'une minute (37 secondes sur une V1c). Pendant ce temps, ne pas débrancher la carte ni fermer la page, sinon la carte reste sans firmware. Après une installation interrompue, débrancher la carte (et sa batterie, s'il y en a une), la rebrancher, puis relancer l'installation.

![Encadré pendant l'installation : état « Carte : installation », barre de progression à 35 % et message « Installation de MicroPython (moins d'une minute) : ne pas débrancher la carte ni fermer la page… » au-dessus du code](/img/software/micropython/essayer-micropython-04-installation.webp)

À la fin, la carte redémarre et le programme est lancé.

## 4. Lire la console

Quand le programme tourne, l'état devient « Carte : programme en cours » et la console s'ouvre sous le code. Cliquer sur **Voir la console** pour y accéder depuis les commandes. Elle affiche ce que le programme écrit avec `print()` : d'abord le composant de chaque mesure, `BME280` trois fois sur une V1c, puis une ligne de mesures chaque seconde.

![Encadré pendant l'exécution : boutons « Essayer sur la carte », « Arrêter », « Déconnecter » et lien « Voir la console », état « Carte : programme en cours », message « Programme en cours. », le code, puis la console avec trois lignes « Composant : BME280 » et des lignes « 25.4 °C  26 %  1016.2 hPa  -24 m »](/img/software/micropython/essayer-micropython-05-console.webp)

La console défile toute seule pour montrer les dernières lignes. Pour relire les précédentes, la faire remonter : elle reste alors en place, et reprend le défilement une fois redescendue tout en bas.

Le programme tourne dans la mémoire vive de la carte, sans être enregistré : le `main.py` de la carte n'est pas touché (voir [Un programme lancé sans être enregistré](#un-programme-lancé-sans-être-enregistré)).

## 5. Arrêter le programme

Ce programme ne s'arrête pas seul. Cliquer sur **Arrêter** : le message devient « Programme arrêté. » et la console garde ce qu'elle a reçu.

![Encadré après un clic sur Arrêter : lien « Voir la console », état « Carte : connectée », message « Programme arrêté. », le code, puis la console avec les dernières mesures](/img/software/micropython/essayer-micropython-06-arret.webp)

Lancer un autre programme de la page arrête aussi celui qui tourne. Le bouton **Déconnecter** libère la carte, pour que Thonny, `mpremote` ou un Codespace puisse s'en servir.

## Où trouver le bouton

Le bouton apparaît au-dessus des programmes MicroPython complets, qui peuvent tourner seuls :

- les exemples de la bibliothèque [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib) repris dans le wiki, par exemple celui de l'accéléromètre dans [Fichiers et bibliothèques avec mpremote](../outils/mpremote/fichiers.md#essayer-une-version-modifiée-dun-pilote) et tous ceux des pages [Exemples à essayer](../reference/exemples/index.md). Ils reçoivent le bouton automatiquement, sauf ceux qui auraient besoin d'un driver absent du firmware MicroPython : ils ne pourraient pas tourner tels quels ;
- les programmes de [Réaliser un projet](../projets/index.md), qui viennent du dépôt [micropython-steami-sample](https://github.com/steamicc/micropython-steami-sample), avec leurs modules d'aide, sauf la démo à menus, trop grosse ;
- les programmes des modules [Jacdac](../parcours/jacdac/index.md), du même dépôt, avec la bibliothèque `jacdac` que le bouton installe ;
- les programmes écrits directement dans une page et marqués comme exécutables par ses auteurs.

Les extraits de code (quelques lignes qui ne tournent pas seules), les sessions du REPL (lignes qui commencent par `>>>`) et les commandes à taper dans un terminal n'ont pas de bouton.

## Un programme lancé sans être enregistré

Le programme tourne dans la mémoire vive (RAM) de la carte, sans être enregistré : il disparaît quand la carte redémarre. Le `main.py` de la carte et les fichiers qu'elle contient ne sont pas touchés : au prochain démarrage, la carte exécute de nouveau son propre `main.py`.

Certains programmes ont besoin de fichiers annexes, par exemple un module d'aide (`servo.py`, `show_lines.py`…) placé à côté de leur `main.py`. Ces fichiers sont écrits dans un disque en RAM (`/ram`), jamais dans la mémoire flash de la carte : ils disparaissent avec le programme.

Les programmes Jacdac font exception : ils ont besoin de la bibliothèque `jacdac`, absente du firmware. Le bouton l'installe la première fois dans le dossier `/flash/lib` de la carte, où elle reste pour les essais suivants (voir [Installer la bibliothèque](../parcours/jacdac/index.md#installer)).

**Arrêter** interrompt le programme et redémarre MicroPython sans exécuter le `main.py` de la carte : l'essai suivant part de zéro. Le premier programme lancé après une connexion part aussi de zéro, même si la carte exécutait autre chose avant. Si la carte ne répond plus, appuyer sur le bouton **Reset** de la carte, puis réessayer.

Pour qu'un programme reste sur la carte et démarre seul à chaque mise sous tension, l'enregistrer sur la carte sous le nom `main.py`, avec [Thonny](../outils/thonny/index.md) ou [mpremote](../outils/mpremote/commandes.md#copier).

## Programmes qui modifient la carte

Quelques exemples modifient la carte de façon durable, par exemple en écrivant dans sa zone de configuration (voir [Exemples qui modifient la carte](../reference/exemples/index.md#exemples-qui-modifient-la-carte)). Pour eux, le clic ouvre d'abord un encart qui dit ce qui sera modifié. Le programme n'est lancé qu'après **Lancer quand même**. **Annuler** l'abandonne sans rien envoyer à la carte.

![Encadré avec encart de confirmation au-dessus du code (ici sur un programme d'essai) : « Ce programme modifie la carte de façon durable. », ce qui sera modifié, puis les boutons « Lancer quand même » et « Annuler »](/img/software/micropython/essayer-micropython-07-confirmation.webp)

## Quand le programme s'arrête sur une erreur

Une erreur Python arrête le programme. Le message « Le programme s'est arrêté sur une erreur : lire le message dans la console. » s'affiche, et la console montre le message d'erreur (_traceback_) en rouge, sous les lignes écrites par le programme avant l'erreur.

![Encadré d'un programme d'essai qui lit valeurs[10] dans une liste de trois éléments : message d'erreur au-dessus du code, puis sous le code la console affiche « avant l'erreur », suivie en rouge de « Traceback (most recent call last): », la ligne qui donne le numéro de ligne 3, et « IndexError: list index out of range »](/img/software/micropython/essayer-micropython-08-erreur.webp)

La ligne `File "<stdin>", line 3` donne le numéro de la ligne du programme où l'erreur s'est produite.

## Dépannage

### La carte n'apparaît pas dans la fenêtre de connexion

Vérifier que le câble USB transporte les données (certains câbles ne servent qu'à la charge), puis débrancher et rebrancher la carte, au besoin sur un autre port. Le lecteur **STEAMI** doit apparaître sur l'ordinateur.

### Accès à la carte refusé

Le message « Accès à la carte refusé par le système » apparaît après le choix de la carte :

- sous Linux, il manque sans doute la règle `udev` qui donne au navigateur l'accès à l'interface du DAPLink : la procédure est décrite sur la page [Linux : accès à la carte](../../preparer/linux-udev.md) ;
- sinon, un autre onglet ou un autre programme utilise la carte (un autre onglet du wiki, un Codespace) : le fermer, puis réessayer.

### La carte ne répond pas

Si un autre outil utilise déjà la carte (Thonny, `mpremote`) ou si un programme en cours ignore l'interruption (Ctrl-C), MicroPython ne répond pas au wiki. Le wiki redémarre alors la carte une fois (à la connexion, c'est déjà fait) et lui laisse quelques secondes pour démarrer, en renvoyant l'interruption :

- si MicroPython répond, le programme est lancé ;
- si MicroPython démarre sans répondre, le wiki signale que la carte est occupée, sans proposer d'installation ;
- avec un DAPLink trop ancien, ce redémarrage n'est pas possible : l'encart d'installation peut alors apparaître même si MicroPython est installé, et il le rappelle (« Si MicroPython est déjà installé… »).

Quand la carte est signalée occupée, ou quand l'encart d'installation apparaît alors que MicroPython est déjà installé, ne pas installer : fermer l'outil, ou appuyer sur **Reset**, puis réessayer.

### La carte est déjà utilisée par un autre onglet

Une seule page à la fois peut se connecter à la carte. Cliquer sur **Déconnecter** dans l'autre onglet, ou le fermer, puis réessayer.

### La carte a été déconnectée

La carte a été débranchée, ou elle a redémarré sur son lecteur **MAINTENANCE** (mise à jour du DAPLink). La rebrancher si besoin, puis cliquer de nouveau sur **Essayer sur la carte** : si la fenêtre de connexion s'ouvre, choisir la carte une nouvelle fois.

### Mise à jour du DAPLink

Si le DAPLink de la carte (son interface USB) est plus ancien que la version retenue par le wiki, un encart propose de le mettre à jour. Cette mise à jour n'est pas obligatoire : dans cet encart, **Plus tard** le masque jusqu'au rechargement de la page, et le programme est lancé.

Le DAPLink ne peut pas se mettre à jour lui-même : **Mettre à jour…** affiche les étapes à suivre à la main, celles de la page [Interface USB (DAPLink)](../../preparer/mettre-a-jour-daplink.md#mise-à-jour-du-firmware). Dès le débranchement de la carte, la page indique que la carte a été déconnectée : c'est normal, les étapes restent affichées. Une fois la carte revenue, cliquer de nouveau sur **Essayer sur la carte**. Le bouton **Plus tard** sous les étapes les masque jusqu'au rechargement de la page, sans lancer le programme.

### En dernier recours

Si le bouton ne fonctionne toujours pas, lancer le programme avec [Thonny](../outils/thonny/index.md) ou [mpremote](../outils/mpremote/index.md) : ils passent par le port série de la carte, sans WebUSB.

## Sans Chrome ni Edge

Avec un navigateur qui ne sait pas parler à la carte par USB (Firefox, Safari), le bouton **Essayer sur la carte** est remplacé par un renvoi vers [Thonny](../outils/thonny/index.md) et [mpremote](../outils/mpremote/index.md) : copier le programme dans Thonny, ou l'enregistrer dans un fichier et le lancer avec `mpremote run`. Le bouton **Ouvrir dans Vittascience** reste disponible, sauf sous les programmes Jacdac (voir [Ouvrir dans Vittascience](../outils/vittascience/index.md#tester-sur-vittascience)).

Le lien **Ouvrir dans STeaMi Python** ouvre le programme dans un nouvel onglet, dans [cet éditeur en ligne](../outils/steami-python/exemples.md), avec ou sans WebUSB.

## Voir aussi

- La même page [en Arduino](../../arduino/demarrer/premier-essai.md) et [en blocs](../../blocs/demarrer/premier-essai.md).
- [Installation du firmware](./installation.md) : installer MicroPython à la main.
- [Exemples Arduino à essayer](/docs/software/arduino/reference/exemples) : le bouton équivalent pour les programmes Arduino.
