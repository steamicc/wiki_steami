---
title: Premier essai pas à pas
sidebar_position: 2
description: Assembler un premier programme en blocs, le téléverser sur la carte STeaMi et lire la console.
---

# Premier essai pas à pas

Ce premier programme affiche la température sur l'écran de la carte et l'écrit dans la console, une fois par seconde. Le premier essai [en MicroPython](../../micropython/demarrer/premier-essai.md) et [en Arduino](../../arduino/demarrer/premier-essai.md) mesure lui aussi la température, avec le même capteur.

Cette page se sert de Vittascience. L'autre éditeur de blocs a la sienne : [Premier essai avec MakeCode](./makecode.md).

## Ce qu'il faut

- une carte STeaMi ;
- un câble USB qui transporte les données (certains câbles ne servent qu'à la charge) ;
- un ordinateur avec **Chrome** ou **Edge**, et la page [vittascience.steami.cc](https://vittascience.steami.cc/steami/). Avec un autre navigateur, voir [Sans Chrome ni Edge](#sans-chrome-ni-edge).

Rien à installer sur l'ordinateur, sauf sous Linux : une règle `udev` donne au navigateur l'accès à la carte (voir [Linux : accès à la carte](../../preparer/linux-udev.md)). Fermer Thonny et `mpremote` s'ils sont ouverts : ils occupent la carte.

## 1. Brancher la carte

Brancher le câble USB sur le connecteur de la carte, en haut de la partie ronde sur la photo, puis sur l'ordinateur. La carte s'allume, et un lecteur nommé **STEAMI** apparaît sur l'ordinateur : il n'y a pas besoin de l'ouvrir.

![Carte STeaMi V1c vue de dessus, partie ronde en haut et connecteur doré en bas, branchée en USB : le câble arrive en haut de la partie ronde ; à droite de l'écran, le petit capteur de température BME280 (U14) est entouré](/img/software/carte-v1c-branchee.jpg)

Le capteur de température de la V1c, le BME280 (repère U14 du schéma), est le petit boîtier carré métallique à droite de l'écran, entre les repères U12 et U15. Il mesure aussi l'humidité et la pression. Sur une V1a ou une V1b, ces mesures viennent d'autres composants (WSEN-HIDS et WSEN-PADS), et le programme marche de la même façon.

## 2. Assembler le programme

L'espace de travail contient déjà deux blocs verts : **Au démarrage**, exécuté une fois, et **Répéter indéfiniment**, exécuté en boucle. Les blocs se prennent dans la boîte à outils, à gauche, et se glissent dans ces deux blocs.

![L'espace de travail du site : la boîte à outils à gauche avec ses catégories, le programme au centre, la console en bas](/img/software/blocs/ui-espace.webp)

Le programme, bloc par bloc :

<Blocs sample="carte/premier-programme" alt="Programme en blocs : répéter indéfiniment effacer l'écran, afficher le titre Bonjour, afficher la valeur arrondie de la température avec 1 décimale en °C, actualiser l'écran, écrire la température dans la console, attendre 1 seconde" />

- **[Écran] effacer l'écran** (Affichage › STeaMi) : repart d'un écran noir à chaque tour, sinon les chiffres se superposent ;
- **[Écran] afficher le titre** et **[Écran] afficher la valeur** (Affichage › STeaMi) : le titre en haut, la valeur au centre avec son unité ;
- **[BME280] température** (Capteurs › STeaMi : le bloc **[BME280] humidité**, avec **température** choisi dans son menu) et **arrondir … avec 1 décimale(s)** (Math › Arrondis) ;
- **[Écran] actualiser l'écran** : montre ce qui vient d'être dessiné ;
- **écrire dans la console** (Communication › Connexion série) ;
- **attendre 1 seconde(s)** (Entrées/Sorties › Temps).

## 3. Téléverser

Cliquer sur **Téléverser**, en haut. La première fois, le navigateur ouvre une fenêtre qui liste les ports série. Cliquer sur **STeaMi CMSIS-DAP**, puis sur **Connexion**.

![Fenêtre du navigateur « vittascience.steami.cc tente de se connecter à un port de série » : la liste contient STeaMi CMSIS-DAP (ttyACM0, ici sous Linux), avec les boutons Annuler et Connexion](/img/software/blocs/choix-port.webp)

Si la carte n'a pas encore MicroPython, ou une version ancienne, le site propose de l'installer : voir [Installation](./installation.md).

La console affiche « Programme python envoyé avec succès dans la carte ! », puis l'écran de la carte montre la température :

![Écran rond de 240 pixels d'une V1c : Bonjour en haut, 26.4 °C au centre](/img/software/blocs/premier-programme-v1c.webp)

## 4. Lire la console

La console, sous l'espace de travail, montre ce que le programme écrit :

```text
25.23
25.23
25.22
```

Le programme envoyé à la carte est du MicroPython, visible dans l'onglet MicroPython ci-dessus. Les boutons de mode, en haut à droite, affichent ce texte à côté des blocs : voir [Utiliser Vittascience](../outils/vittascience/modes.md).

## 5. Arrêter le programme

Le site enregistre le programme dans la carte, dans le fichier `main.py`. Il continue donc après la fermeture de la page, et reprend à chaque mise sous tension. Pour l'arrêter, téléverser un autre programme, par exemple les deux blocs verts laissés vides.

## Quand le programme s'arrête sur une erreur

Une erreur arrête le programme et la console l'explique en anglais, sur quelques lignes qui finissent par le nom de l'erreur, par exemple :

```text
Traceback (most recent call last):
  File "<stdin>", line 4, in <module>
ImportError: no module named 'stm32_ble_uart'
```

La ligne indiquée est celle du code MicroPython, visible en mode code.

## En cas de problème

- **Le navigateur ne propose aucun appareil** : vérifier le câble (certains ne font que charger) et le navigateur (Chrome ou Edge). Sous Linux, voir [Linux : règles udev](../../preparer/linux-udev.md).
- **La console dit que la carte ne répond pas** : un autre logiciel (Thonny, mpremote, un autre onglet) utilise peut-être déjà la carte. Le fermer, appuyer sur le bouton Reset de la carte et recommencer.
- **Rien ne change sur l'écran** : vérifier que le programme contient **actualiser l'écran** après les blocs qui dessinent.

## Sans Chrome ni Edge

Firefox et Safari ne savent pas parler à la carte par USB : le site ne peut pas téléverser le programme. Le mode code (voir [Utiliser Vittascience](../outils/vittascience/modes.md)) montre le MicroPython produit par les blocs : le copier, puis l'envoyer à la carte avec [Thonny](../../micropython/outils/thonny/index.md) ou [mpremote](../../micropython/outils/mpremote/index.md).

## La suite

Le premier programme tourne. La suite apprend à commander la carte, un composant à la fois.

- [Premiers programmes](../apprendre/premiers-programmes/index.md) : la LED, les boutons, le son et l'écran, un programme court à la fois.

## Voir aussi

- La même page [en MicroPython](../../micropython/demarrer/premier-essai.md) et [en Arduino](../../arduino/demarrer/premier-essai.md).
- [Écran](../explorer/ecran/index.md) : tous les blocs d'affichage.
