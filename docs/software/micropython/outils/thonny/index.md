---
title: Thonny
sidebar_position: 2
description: Programmer la carte STeaMi en MicroPython avec Thonny, un éditeur Python installé sur l'ordinateur. Installation, réglage de l'interpréteur MicroPython, choix du port et tour de la fenêtre.
---

<!-- cspell:ignore pipx uucp Grapheur enregister -->

import TOCInline from '@theme/TOCInline';

# Thonny

[Thonny](https://thonny.org/) est un éditeur Python pour débuter, installé sur l'ordinateur. Réglé sur MicroPython, il montre dans une seule fenêtre le code, la console de la carte et ses fichiers : la touche **F5** lance sur la carte le programme de l'éditeur, et le panneau **Fichiers** copie des fichiers dans un sens ou dans l'autre.

Les pages de cette catégorie :

1. [Premiers pas](./premiers-pas.md) : la console, un premier programme, une mesure des capteurs, une courbe, puis un programme qui démarre seul ;
2. [Fichiers et bibliothèques](./fichiers/index.md) : lancer n'importe quel exemple du wiki, copier des fichiers, organiser un projet en plusieurs fichiers, installer une bibliothèque, modifier un pilote ;
3. [Dépannage](./depannage.md) : carte introuvable ou occupée, programme qui ne rend pas la main, module introuvable.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Quand choisir Thonny

| Outil                                      | Pour qui, pour quoi                                                                                                                                     |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [STeaMi Python](../steami-python/index.md) | débuter, en classe, essayer sans carte : rien à installer, simulateur, exemples, courbes ; Chrome ou Edge pour parler à la carte                        |
| **Thonny**                                 | un éditeur installé sur l'ordinateur, qui marche hors ligne et avec tout navigateur, la console et les fichiers de la carte à côté du code              |
| [mpremote](../mpremote/index.md)           | travailler dans son propre éditeur de code (VS Code, Vim…) et lancer d'une commande dans un terminal ; automatiser                                      |
| [Vittascience](../vittascience/index.md)   | passer des blocs au texte et inversement : le même programme dans les deux formes, rien à installer, simulateur ; Chrome ou Edge pour parler à la carte |

Thonny convient quand STeaMi Python n'est pas utilisable : navigateur sans WebUSB (Firefox, Safari), salle sans accès à Internet, ou besoin de voir et de copier les fichiers de la carte. Il convient aussi pour passer ensuite à Python sur l'ordinateur : c'est le même éditeur, réglé sur un autre interpréteur.

## Installer Thonny

Le site [thonny.org](https://thonny.org/) propose un installateur pour **Windows** et pour **macOS**. Il installe Thonny avec son propre Python : rien d'autre à installer.

Sous **Linux**, deux possibilités :

- le paquet de la distribution (`sudo apt install thonny` sous Debian et Ubuntu), simple mais parfois ancien ;
- la dernière version, avec [pipx](https://pipx.pypa.io/), qui demande Python 3 et Tk (paquet `python3-tk` sous Debian et Ubuntu) :

```bash
pipx install thonny
```

Le port série de la carte appartient au groupe `dialout` (Debian, Ubuntu, Fedora) ou `uucp` (Arch Linux). Ajouter l'utilisateur à ce groupe, une seule fois, puis rouvrir la session (voir [Linux : accès à la carte](../../../preparer/linux-udev.md#le-port-série)) :

```bash
sudo usermod -aG dialout $USER
```

Sans cela, Thonny ne peut pas ouvrir le port (voir [Dépannage](./depannage.md#permission-denied)).

Thonny ne demande rien d'autre : le firmware MicroPython de la carte contient déjà les pilotes des composants et le paquet `steami`. Si la carte n'a pas encore MicroPython, l'installer d'abord (voir [Installer MicroPython](../../demarrer/installation.md)).

## Premier lancement

Au premier lancement, Thonny demande la langue et le réglage de départ. Choisir **Français** et le réglage **Standard**, puis cliquer sur **Let's go!**.

![La fenêtre du premier lancement de Thonny : une liste Language réglée sur Français, une liste Initial settings réglée sur Standard et un bouton Let's go!](/img/software/thonny/premier-lancement.webp)

La langue se change ensuite dans **Outils › Options › Général** ; Thonny doit être redémarré pour l'appliquer.

## Connecter la carte

Thonny lance d'abord le code avec le Python de l'ordinateur. Pour qu'il parle à la carte :

1. brancher la carte avec un câble USB qui transporte les données ;
2. fermer tout autre outil qui utilise la carte : cliquer sur **Déconnecter** dans STeaMi Python ou dans le wiki, fermer mpremote et tout moniteur série. Le port série n'accepte qu'un programme à la fois ;
3. ouvrir **Outils › Options…**, onglet **Interpréteur** ;
4. dans la première liste, choisir **MicroPython (générique)** ;
5. dans la liste **Port**, choisir la ligne de la carte (voir ci-dessous) ;
6. cliquer sur **OK**.

![L'onglet Interpréteur des options de Thonny : MicroPython (générique) est choisi, et la liste Port ouverte montre quatre lignes STeaMi CMSIS-DAP, de /dev/ttyACM0 à /dev/ttyACM4, une ligne BBC micro:bit CMSIS-DAP sur /dev/ttyACM2, puis des lignes n/a pour les ports /dev/ttyS de l'ordinateur](/img/software/thonny/interpreteur.webp)

La liste **Port** nomme chaque port par l'appareil et le nom système : la carte STeaMi y apparaît comme **STeaMi CMSIS-DAP @ /dev/ttyACM0**, du nom de son interface USB (voir [Interface USB](../../../reference/daplink/index.md)) :

| Système | Nom du port         |
| ------- | ------------------- |
| Windows | `COM3`, `COM4`…     |
| macOS   | `/dev/cu.usbmodem…` |
| Linux   | `/dev/ttyACM0`…     |

Un micro:bit apparaît comme **BBC micro:bit CMSIS-DAP**, et sous Linux les lignes **n/a @ /dev/ttyS…** sont les ports internes de l'ordinateur, à ignorer. Plusieurs cartes STeaMi portent toutes le même nom : seul le nom du port les distingue. Pour retrouver la sienne, regarder la liste, débrancher la carte, rouvrir la liste : la ligne disparue est la sienne. Le choix **< Essayer de détecter le port automatiquement >** convient quand une seule carte MicroPython est branchée.

Les cases sous la liste se laissent cochées :

| Case                                                  | Effet                                                                                                                            |
| ----------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Interrompre l'exécution du programme dès la connexion | à la connexion, Thonny arrête le programme qui tourne sur la carte (`main.py`, par exemple) pour lui parler                      |
| Synchroniser l'horloge en temps réel d'outil          | Thonny met l'horloge de la carte à l'heure de l'ordinateur                                                                       |
| Utiliser l'heure locale pour l'horloge en temps réel  | l'heure réglée est celle du fuseau de l'ordinateur, pas l'heure universelle                                                      |
| redémarrer l'interpréteur avant exécuter le script    | à chaque **F5**, la carte repart d'une mémoire vide : les variables et les modules d'un essai précédent ne gênent pas le suivant |

Le même onglet s'ouvre aussi par **Exécuter › Configurer l'interpréteur…**. Le réglage est gardé : aux lancements suivants, Thonny se connecte directement à la carte, et la barre d'état affiche **MicroPython (générique) • STeaMi CMSIS-DAP @ /dev/ttyACM0**. Le nom de l'interpréteur, en bas à droite de la fenêtre, ouvre un menu pour passer d'un interpréteur ou d'un port à l'autre, par exemple pour revenir au Python de l'ordinateur.

## La fenêtre de Thonny

![La fenêtre de Thonny connectée à la carte : à gauche le panneau Fichiers, avec en haut le dossier de l'ordinateur et en bas l'appareil MicroPython, /flash, qui contient lib et boot.py ; au centre l'éditeur avec bonjour.py ; en bas la console, qui affiche la version de MicroPython et l'invite ; en bas à droite, la barre d'état MicroPython (générique) et le port de la carte](/img/software/thonny/fenetre.webp)

| Zone                           | Rôle                                                                                                      |
| ------------------------------ | --------------------------------------------------------------------------------------------------------- |
| barre d'outils                 | nouveau, ouvrir, enregistrer ; **Exécuter le script courant** (F5) ; **Arrêter/redémarrer** (Ctrl+F2)     |
| éditeur (au centre)            | le code, un onglet par fichier ; un fichier de la carte porte son nom entre crochets, `[ main.py ]`       |
| **Console** (en bas)           | la console MicroPython de la carte : ce que le programme affiche, et des instructions à taper après `>>>` |
| **Fichiers** (à gauche)        | en haut les fichiers de l'ordinateur, en bas ceux de la carte (**appareil MicroPython**)                  |
| barre d'état (en bas à droite) | l'interpréteur et le port utilisés ; un clic pour en changer                                              |

Le panneau **Fichiers** s'ouvre par **Affichage › Fichiers**. Le menu **Affichage** ouvre aussi le **Grapheur**, qui trace les nombres que le programme affiche (voir [Tracer une courbe](./premiers-pas.md#4-tracer-une-courbe)).

Le menu **Exécuter** regroupe les commandes qui agissent sur la carte :

![Le menu Exécuter de Thonny : Configurer l'interpréteur, Exécuter le script courant (F5), des commandes de débogage grisées avec MicroPython, puis Arrêter/redémarrer l'interpréteur (Ctrl+F2), Interrompre l'exécution (Ctrl+C), Envoyer le symbole EOF / Redémarrer (Ctrl+D) et Déconnecter](/img/software/thonny/menu-executer.webp)

| Commande                            | Raccourci | Effet sur la carte                                                                             |
| ----------------------------------- | --------- | ---------------------------------------------------------------------------------------------- |
| Exécuter le script courant          | F5        | redémarre MicroPython, puis lance le code de l'éditeur, sans l'enregistrer sur la carte        |
| Arrêter/redémarrer l'interpréteur   | Ctrl+F2   | arrête le programme et redémarre MicroPython ; la console revient à `>>>`                      |
| Interrompre l'exécution             | Ctrl+C    | arrête le programme, comme Ctrl-C dans une console ; les variables restent                     |
| Envoyer le symbole EOF / Redémarrer | Ctrl+D    | à l'invite `>>>`, redémarre MicroPython, qui lance `boot.py` puis `main.py` comme au démarrage |
| Déconnecter                         |           | libère le port série, pour STeaMi Python, mpremote ou un autre outil                           |

Thonny ne propose pas son débogueur pas à pas avec MicroPython : les commandes **Déboguer** restent réservées au Python de l'ordinateur.

## Voir aussi

- [Premiers pas](./premiers-pas.md), pour commencer
- [STeaMi Python](../steami-python/index.md), [mpremote](../mpremote/index.md) et [Vittascience](../vittascience/index.md), les autres façons de programmer la carte en MicroPython
- [Documentation de Thonny](https://github.com/thonny/thonny/wiki), en anglais
- La fiche [Découverte de Thonny](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/t03-decouverte-thonny) du wiki du Lab Aix Bidouille
