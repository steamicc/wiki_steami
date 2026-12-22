---
title: Dépannage de Thonny
sidebar_label: Dépannage
sidebar_position: 3
description: Résoudre les problèmes de Thonny avec la carte STeaMi en MicroPython. Carte introuvable ou occupée, droits sous Linux, carte qui ne répond pas, module introuvable, mémoire pleine.
---

<!-- cspell:ignore dialout uucp exclusively usermod Errno ttyACM jacdac -->

import TOCInline from '@theme/TOCInline';

# Dépannage de Thonny

Les messages de Thonny sont en anglais, même avec l'interface en français. Chercher le début du message dans cette page.

Quand la carte ne répond pas, suivre d'abord ce schéma ; les sections suivantes détaillent chaque cas :

[![Quatre questions dans l'ordre. La carte est-elle dans la liste Port des options ? Non : changer de câble, un lecteur STEAMI doit apparaître, puis rouvrir les options. Le message contient-il Permission denied ? Oui : sous Linux, s'ajouter au groupe dialout et rouvrir la session. Le message contient-il Could not exclusively lock port ? Oui : un autre outil tient la carte, le fermer ou le déconnecter. Le message contient-il No such file or directory ? Oui : le port a changé, choisir le nouveau dans les options. Sinon, cliquer sur Arrêter, appuyer sur Reset et recommencer, puis installer MicroPython s'il manque.](/img/diagrams/thonny-carte.svg)](pathname:///img/diagrams/thonny-carte.svg)

<TOCInline toc={toc} maxHeadingLevel={2} />

## La carte n'apparaît pas dans la liste des ports

La liste **Port** de **Outils › Options › Interpréteur** ne montre que les ports série présents. Si la carte n'y est pas :

- le câble ne transporte peut-être que le courant : en essayer un autre, qui transporte les données ;
- la carte est peut-être en mode de mise à jour de son interface (volume **MAINTENANCE** au lieu de **STeaMi**) : ce mode n'a pas de port série (voir [Mettre à jour DAPLink](../../../preparer/mettre-a-jour-daplink.md)) ;
- un autre outil a peut-être planté en gardant le port : débrancher et rebrancher la carte.

Fermer puis rouvrir la fenêtre des options rafraîchit la liste.

## Unable to connect to … No such file or directory

```text
Unable to connect to /dev/ttyACM0: [Errno 2] could not open port /dev/ttyACM0: [Errno 2] No such file or directory: '/dev/ttyACM0'
Process ended with exit code 1.
```

Le port réglé n'existe pas : la carte est débranchée, ou elle a reçu un autre nom de port (`/dev/ttyACM1`, un autre `COM`), par exemple après avoir été rebranchée pendant qu'un programme gardait l'ancien port. Brancher la carte, choisir son port dans **Outils › Options › Interpréteur**, puis cliquer sur **Arrêter** pour reconnecter.

## Couldn't find the device automatically

```text
Couldn't find the device automatically.
Check the connection (making sure the device is not in bootloader mode) or choose
"Configure interpreter" in the interpreter menu (bottom-right corner of the window)
to select specific port or another interpreter.
```

Le port est réglé sur **< Essayer de détecter le port automatiquement >**, et Thonny n'a trouvé aucun port, ou en a trouvé plusieurs (il les nomme alors sous `Likely candidates are`). Choisir le port de la carte dans la liste (voir [Connecter la carte](./index.md#connecter-la-carte)).

## Permission denied

Sous Linux :

```text
Unable to connect to /dev/ttyACM0: [Errno 13] could not open port /dev/ttyACM0: [Errno 13] Permission denied: '/dev/ttyACM0'

Try adding yourself to the 'dialout' group:
> sudo usermod -a -G dialout <username>
(NB! You may need to reboot your system after this!)
```

L'utilisateur n'a pas le droit d'ouvrir le port série. Ajouter l'utilisateur au groupe que nomme le message (`dialout`, ou `uucp` sous Arch Linux), une seule fois, puis rouvrir la session :

```bash
sudo usermod -aG dialout $USER
```

Voir [Linux : accès à la carte](../../../preparer/linux-udev.md#le-port-série).

## Le port est occupé par un autre programme

Sous Linux, avec mpremote ouvert dans un terminal :

```text
Unable to connect to /dev/ttyACM0: [Errno 11] Could not exclusively lock port /dev/ttyACM0: [Errno 11] Resource temporarily unavailable

If you have serial connection to the device from another program, then disconnect it there first.

Process ended with exit code 1.
```

Le port série n'accepte qu'un programme à la fois. Un autre outil le garde ouvert :

- l'éditeur STeaMi Python ou une page du wiki : cliquer sur **Déconnecter** ;
- mpremote : quitter sa console (Ctrl-]) ou attendre la fin de la commande ;
- un moniteur série (Arduino, PlatformIO, `screen`, PuTTY) : le fermer ;
- une seconde fenêtre de Thonny : la fermer.

Puis cliquer sur **Arrêter** dans Thonny pour reconnecter.

Dans l'autre sens, Thonny garde le port tant qu'il est ouvert et réglé sur la carte. Pour utiliser un autre outil, choisir **Exécuter › Déconnecter**, ou fermer Thonny.

## Device is busy or does not respond

```text
Device is busy or does not respond. Your options:

  - wait until it completes current work;
  - use Ctrl+C to interrupt current work;
  - reset the device and try again;
  - check connection properties;
  - make sure the device has suitable MicroPython / CircuitPython / firmware;
  - make sure the device is not in bootloader mode.
```

Thonny a ouvert le port, mais MicroPython ne lui répond pas. Dans l'ordre :

1. cliquer sur **Arrêter** (Ctrl+F2) : Thonny interrompt le programme et redémarre MicroPython ;
2. appuyer sur le bouton **Reset** de la carte, puis de nouveau sur **Arrêter** ;
3. vérifier que la carte a MicroPython : une carte qui a reçu un programme Arduino, MakeCode ou un autre firmware ne répond pas. Dans ce cas, [installer MicroPython](../../demarrer/installation.md) ;
4. un programme qui intercepte toutes les exceptions (`except:` sans type, dans une boucle) ignore aussi l'interruption. Le corriger pour laisser passer `KeyboardInterrupt` :

```python
while True:
    try:
        mesurer()
    except OSError:
        pass
```

## No module named 'steami'

```text
ModuleNotFoundError: No module named 'steami'
```

Le message commence par `ModuleNotFoundError` : le programme a été lancé par le **Python de l'ordinateur**, pas par la carte. La barre d'état, en bas à droite, ne dit pas **MicroPython (générique)**. Cliquer dessus et choisir la carte (voir [Connecter la carte](./index.md#connecter-la-carte)).

## ImportError: no module named …

```text
ImportError: no module named 'mesure'
```

Sur la carte, un module n'existe ni dans le firmware ni dans `/flash`. **F5** n'envoie que l'onglet ouvert : les autres modules du projet doivent être enregistrés sur la carte (voir [Un projet en plusieurs fichiers](/docs/software/micropython/outils/thonny/fichiers/projet)). Pour `jacdac`, ou sur une V1a ou une V1b pour `apds9960`, `wsen_hids` et `wsen_pads`, installer la bibliothèque (voir [Installer une bibliothèque](/docs/software/micropython/outils/thonny/fichiers/bibliotheque)) ; elle disparaît à chaque installation du firmware.

Pour un module d'aide d'un exemple du wiki (`show_lines`, `servo`, `calibration`, `mesh`…), téléverser les modules de son dossier (voir [Un exemple avec des modules d'aide](/docs/software/micropython/outils/thonny/fichiers/exemple#un-exemple-avec-des-modules-daide)).

Un nom de pilote mal écrit donne le même message : les noms des modules sont en minuscules (`ism330dl`, `steami`).

## the driver … is not on this board (E21)

Sur une V1a ou une V1b, le pilote d'un capteur propre à ces cartes n'est pas installé : `apds9960` (lumière, couleur, gestes), `wsen_hids` (humidité) ou `wsen_pads` (pression). Le programme continue, mais ces mesures valent `nan`. Installer les pilotes (voir [Les pilotes des V1a et V1b](/docs/software/micropython/outils/thonny/fichiers/bibliotheque#les-pilotes-des-v1a-et-v1b)), puis relancer.

## Un nom inconnu du firmware

```text
ImportError: can't import name …
AttributeError: … has no attribute …
```

Le programme utilise une classe ou une fonction que le firmware de la carte ne connaît pas encore : il a été écrit pour un firmware plus récent. L'en-tête des exemples de micropython-steami-sample donne la version minimale (`Firmware STeaMi MicroPython v… ou plus récent`). Lire la version installée dans la console :

```text
>>> from steami.version import VERSION
>>> VERSION
```

Si elle est plus ancienne, télécharger les fichiers de la carte sur l'ordinateur, puis [mettre à jour le firmware](../../demarrer/installation.md). Un nom mal écrit dans le programme donne le même message : vérifier aussi l'orthographe et les majuscules.

## MemoryError

```text
MemoryError: memory allocation failed, allocating 4096 bytes
```

La mémoire vive de la carte est pleine : trop de données gardées dans des listes, ou trop de modules `.py` copiés sur la carte (voir [Essayer une version modifiée d'un pilote](/docs/software/micropython/outils/thonny/fichiers/pilote) et [Mémoire](../../explorer/avance/memoire.md)). Cliquer sur **Arrêter** pour repartir d'une mémoire vide, puis alléger le programme.

## Le programme ne s'affiche pas dans la console

- La console montre `>>>` mais rien d'autre après **F5** : vérifier que l'onglet lancé est le bon ; Thonny lance l'onglet affiché.
- Un `main.py` installé sur la carte tourne, mais la console ne montre rien : Thonny l'a arrêté à la connexion (case **Interrompre l'exécution du programme dès la connexion**). Pour le voir tourner, appuyer sur **Ctrl+D** dans la console : MicroPython redémarre et lance `main.py`.
- Les accents s'affichent mal : enregistrer le fichier en UTF-8, ce que Thonny fait par défaut.

## Voir aussi

- [Dépannage](../../../preparer/depannage.md) : les problèmes de la carte, quel que soit l'outil
- [Linux : accès à la carte](../../../preparer/linux-udev.md)
- [Installer MicroPython](../../demarrer/installation.md)
- [Mémoire](../../explorer/avance/memoire.md) : quand la mémoire de la carte est pleine
