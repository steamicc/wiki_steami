---
title: Comment fonctionne Vittascience
sidebar_position: 7
description: Ce qui se passe entre un clic sur vittascience.steami.cc et la carte STeaMi, des blocs au MicroPython, du câble USB à main.py.
---

import TOCInline from '@theme/TOCInline';

# Comment fonctionne Vittascience

Cette page explique ce qui se passe entre un clic sur [vittascience.steami.cc](https://vittascience.steami.cc/steami/) et la carte : comment les blocs deviennent un programme, comment le navigateur parle à la carte, et ce que la carte garde.

<TOCInline toc={toc} />

## Vue d'ensemble

![Schéma : l'ordinateur, avec le navigateur et le site, est relié par le câble USB au DAPLink de la carte (microcontrôleur STM32F103). Le DAPLink transmet le texte de la console au microcontrôleur principal STM32WB55, qui exécute MicroPython, et y installe le firmware.](/img/software/blocs/fonctionnement.svg)

Trois acteurs travaillent ensemble :

- **le site**, dans le navigateur : il transforme les blocs en MicroPython et dialogue avec la carte ;
- **le DAPLink**, le petit microcontrôleur de la carte relié au câble USB : il fait passer le texte entre l'ordinateur et le microcontrôleur principal, installe le firmware et présente le lecteur **STEAMI** ;
- **le microcontrôleur principal**, le STM32WB55 : il exécute MicroPython et le programme, et lit les capteurs.

## Des blocs au MicroPython

Chaque bloc correspond à une ou deux lignes de MicroPython. Le site assemble ces lignes au fur et à mesure que les blocs sont posés : le mode mixte montre le résultat à côté des blocs (voir [Utiliser Vittascience](./index.md#les-modes-blocs-mixte-et-code)). Le programme envoyé à la carte est ce texte, et non les blocs : la carte ne connaît que MicroPython.

Le code produit utilise la bibliothèque `steami`, déjà présente dans le firmware MicroPython de la carte. **[Écran] afficher le titre** devient `steami_screen.title(...)`, **[BME280] température** devient `steami_temperature.read()`. Le détail est dans [Des blocs au code](../apprendre/des-blocs-au-code.md).

## Du navigateur à la carte

Le navigateur parle à la carte par le câble USB, de deux façons :

- **le port série**, par l'interface Web Serial du navigateur : c'est par lui que passent le programme, la console, le graphique et le panneau des variables. La première fois, le navigateur demande de choisir **STeaMi CMSIS-DAP** (voir [Premier essai](../demarrer/premier-essai.md#3-téléverser)) ;
- **WebUSB** : il sert seulement à installer MicroPython, en envoyant le firmware au DAPLink (voir [Installation](../demarrer/installation.md)).

Firefox et Safari n'ont ni Web Serial ni WebUSB : le site ne fonctionne qu'avec Chrome ou Edge.

Sur la carte, le port série aboutit à la console de MicroPython, le REPL, la même que celle de [Thonny](../../micropython/outils/thonny/index.md) ou de [mpremote](../../micropython/outils/mpremote/index.md). Le site y tape des commandes MicroPython comme le ferait une personne au clavier, et lit les réponses. Un seul outil à la fois peut tenir ce port : Thonny, `mpremote` ou un autre onglet ouvert sur la carte empêchent le site de s'y connecter.

## Ce que fait Téléverser

Un clic sur **Téléverser** enchaîne ces étapes, en quelques secondes :

1. **Se connecter** au port série de la carte, si ce n'est pas déjà fait.
2. **Arrêter le programme en cours**, comme Ctrl+C au clavier.
3. **Vérifier MicroPython** : si la carte ne répond pas comme MicroPython, ou si sa version est plus ancienne que celle que recommande le site, une fenêtre propose de l'installer (voir [Installation](../demarrer/installation.md)).
4. **Repartir d'une mémoire vide** : un redémarrage logiciel efface les variables du programme précédent, sans relancer `main.py`.
5. **Écrire le programme** dans le fichier `main.py` de la carte, morceau par morceau. Les modules dont le programme a besoin et que le firmware n'a pas, comme celui du Bluetooth, sont copiés à côté.
6. **Lancer le programme**. La console affiche « Programme python envoyé avec succès dans la carte ! ».

Comme le programme est dans `main.py`, MicroPython le relance à chaque démarrage de la carte, même loin de l'ordinateur, sur batterie. Il continue après la fermeture de la page. Pour l'arrêter, téléverser un autre programme.

## Pendant que le programme tourne

Le site lit tout ce que la carte écrit sur le port série :

- **la console** affiche le texte tel quel : les blocs **écrire dans la console**, les messages de la bibliothèque et les erreurs ;
- **le graphique** reconnaît les lignes de la forme `@Graph:nom:valeur|`, que produit le bloc **tracer le graphe**, et les dessine en courbes (voir [Communication](../explorer/broches/uart.md#console-série-lpuart1)) ;
- **le son sur l'ordinateur** : les blocs **jouer la note … sur l'ordinateur** écrivent une ligne `@music:…`, et le site joue la note ;
- **le panneau des variables** relance le programme avec un petit lecteur qui envoie, environ une fois par seconde, le nom, la valeur et le type de ses variables globales (voir [Le panneau des variables](./index.md#le-panneau-des-variables)).

Sur la carte, le site n'a pas de débogueur pas à pas : pour suivre un programme, écrire dans la console les valeurs à surveiller, avec **écrire dans la console**, ou ouvrir le panneau des variables. Le simulateur du site, lui, peut exécuter le programme pas à pas, régler sa vitesse et montrer ses variables.

## Installer MicroPython

Le site garde une copie du firmware MicroPython qu'il recommande. Pour l'installer, il l'envoie par WebUSB au DAPLink, qui le copie dans la mémoire du microcontrôleur principal, puis redémarre la carte. C'est la même opération qu'un glisser-déposer du fichier sur le lecteur **STEAMI** (voir [Installation du firmware MicroPython](../../micropython/demarrer/installation.md)). Elle efface les fichiers de la carte, `main.py` compris, mais pas le fichier du disque USB ni la zone de configuration, qui sont dans d'autres mémoires.

## Ce que la carte garde

| Où                              | Quoi                                                                                         | Effacé par                                                                                                                                                  |
| ------------------------------- | -------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Fichiers de la carte (`/flash`) | `main.py`, `boot.py`, les modules copiés avec le programme                                   | l'installation de MicroPython                                                                                                                               |
| Fichier du disque USB           | les lignes des blocs **[Fichier USB]** (voir [Stockage](../explorer/fichiers/disque-usb.md)) | le bloc **[Fichier USB] effacer le fichier**                                                                                                                |
| Zone de configuration           | nom de la carte, calibrations                                                                | seulement ce qui l'écrit : le bloc **[STeaMi] enregistrer le nom**, l'étalonnage de la boussole enregistré sur la carte, ou un outil MicroPython ou Arduino |

Le projet en blocs, lui, n'est que dans la page : la carte ne reçoit que le MicroPython, et un rechargement de la page perd les blocs. Pour les garder, [enregistrer le projet](./index.md#ouvrir-et-enregistrer-un-projet).

## Voir aussi

- [Utiliser Vittascience](./index.md) : console, graphique, variables, REPL et fichiers.
- [Des blocs au code](../apprendre/des-blocs-au-code.md) : lire le MicroPython produit.
- [Prendre en main la STeaMi sur l'éditeur Vittascience](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/t05-vittascience) : fiche pédagogique du Wiki@LAB (projet I-NOVMICRO #2).
