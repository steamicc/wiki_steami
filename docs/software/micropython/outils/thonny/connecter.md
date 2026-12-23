---
title: Connecter la carte à Thonny
sidebar_label: Connecter la carte
sidebar_position: 2
description: Régler Thonny sur MicroPython, reconnaître le port de la carte STeaMi dans la liste et comprendre les autres réglages de l'interpréteur.
---

# Connecter la carte à Thonny

Thonny lance d'abord le code avec le Python de l'ordinateur. Pour qu'il parle à la carte :

1. brancher la carte avec un câble USB qui transporte les données ;
2. fermer tout autre outil qui utilise la carte : cliquer sur **Déconnecter** dans STeaMi Python ou dans le wiki, fermer mpremote et tout moniteur série. Le port série n'accepte qu'un programme à la fois ;
3. ouvrir **Outils › Options…**, onglet **Interpréteur** ;
4. dans la première liste, choisir **MicroPython (générique)** ;
5. dans la liste **Port**, choisir la ligne de la carte (voir [Reconnaître le port de la carte](#reconnaître-le-port-de-la-carte)) ;
6. cliquer sur **OK**.

![L'onglet Interpréteur des options de Thonny : MicroPython (générique) est choisi, et la liste Port ouverte montre quatre lignes STeaMi CMSIS-DAP, de /dev/ttyACM0 à /dev/ttyACM4, une ligne BBC micro:bit CMSIS-DAP sur /dev/ttyACM2, puis des lignes n/a pour les ports /dev/ttyS de l'ordinateur](/img/software/thonny/interpreteur.webp)

Le même onglet s'ouvre aussi par **Exécuter › Configurer l'interpréteur…**. Le réglage est gardé : aux lancements suivants, Thonny se connecte directement à la carte, et la barre d'état affiche **MicroPython (générique) • STeaMi CMSIS-DAP @ /dev/ttyACM0**. Le nom de l'interpréteur, en bas à droite de la fenêtre, ouvre un menu pour passer d'un interpréteur ou d'un port à l'autre, par exemple pour revenir au Python de l'ordinateur.

## Reconnaître le port de la carte

La liste **Port** nomme chaque port par l'appareil et le nom système : la carte STeaMi y apparaît comme **STeaMi CMSIS-DAP @ /dev/ttyACM0**, du nom de son interface USB (voir [Interface USB](../../../reference/daplink/index.md)) :

| Système | Nom du port         |
| ------- | ------------------- |
| Windows | `COM3`, `COM4`…     |
| macOS   | `/dev/cu.usbmodem…` |
| Linux   | `/dev/ttyACM0`…     |

Un micro:bit apparaît comme **BBC micro:bit CMSIS-DAP**, et sous Linux les lignes **n/a @ /dev/ttyS…** sont les ports internes de l'ordinateur, à ignorer. Plusieurs cartes STeaMi portent toutes le même nom : seul le nom du port les distingue. Pour retrouver la sienne, regarder la liste, débrancher la carte, rouvrir la liste : la ligne disparue est la sienne. Le choix **< Essayer de détecter le port automatiquement >** convient quand une seule carte MicroPython est branchée.

## Les autres réglages

Les cases sous la liste se laissent cochées :

| Case                                                  | Effet                                                                                                                            |
| ----------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Interrompre l'exécution du programme dès la connexion | à la connexion, Thonny arrête le programme qui tourne sur la carte (`main.py`, par exemple) pour lui parler                      |
| Synchroniser l'horloge en temps réel d'outil          | Thonny met l'horloge de la carte à l'heure de l'ordinateur                                                                       |
| Utiliser l'heure locale pour l'horloge en temps réel  | l'heure réglée est celle du fuseau de l'ordinateur, pas l'heure universelle                                                      |
| redémarrer l'interpréteur avant exécuter le script    | à chaque **F5**, la carte repart d'une mémoire vide : les variables et les modules d'un essai précédent ne gênent pas le suivant |

## Voir aussi

- [Premiers pas](./premiers-pas.md) : un premier programme sur la carte
- [Dépannage](./depannage.md) : carte introuvable ou occupée
