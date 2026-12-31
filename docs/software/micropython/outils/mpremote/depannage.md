---
title: Dépannage de mpremote
sidebar_label: Dépannage
sidebar_position: 7
description: Les messages d'erreur de mpremote avec la carte STeaMi, leur cause et la solution - carte introuvable ou occupée, raw REPL, module introuvable, fichier absent, mémoire.
---

<!-- cspell:ignore uucp devs jacdac pipx ensurepath -->

import TOCInline from '@theme/TOCInline';

# Dépannage de mpremote

Chaque section part du message affiché dans le terminal. Les messages de mpremote commencent par `mpremote:` ; les autres viennent de MicroPython, sur la carte.

Quand la carte ne répond pas du tout, suivre d'abord ce schéma :

[![mpremote connect list affiche-t-il une ligne STeaMi CMSIS-DAP ? Non : vérifier le câble, qui doit transporter les données, puis, sous Linux, les droits sur le port série. Oui : un autre outil tient-il la carte ? Oui : fermer Thonny, déconnecter STeaMi Python ou le wiki. Non : appuyer sur Reset et relancer la commande ; si MicroPython ne répond toujours pas, l'installer.](/img/diagrams/mpremote-pas-de-reponse.svg)](pathname:///img/diagrams/mpremote-pas-de-reponse.svg)

<TOCInline toc={toc} maxHeadingLevel={2} />

## `mpremote: no device found`

```text
mpremote: no device found
```

mpremote n'a trouvé **aucun port série USB qu'il puisse ouvrir**. Vérifier, dans l'ordre :

1. **Le câble.** Certains câbles USB ne transportent que le courant : la carte s'allume, mais l'ordinateur ne la voit pas. Essayer un câble qui sert à transférer des fichiers. La carte branchée fait aussi apparaître un lecteur **STEAMI** : s'il n'apparaît pas, le problème vient du câble ou de la prise.
2. **Le port est-il occupé ?** Sans `connect`, mpremote passe sous silence les ports qu'il ne peut pas ouvrir. Une carte tenue par un autre programme donne donc ce message, et non `failed to access`. Voir [la section suivante](#mpremote-failed-to-access--it-may-be-in-use-by-another-program).
3. **Sous Linux, les droits.** Sans accès au port série, mpremote le passe aussi sous silence. Ajouter l'utilisateur au groupe `dialout` (ou `uucp` sous Arch Linux), puis rouvrir la session (voir [Linux : accès à la carte](../../../preparer/linux-udev.md#le-port-série)).

`mpremote connect list` montre si le port existe : une ligne `0d28:0204 Arm STeaMi CMSIS-DAP` est une carte STeaMi (voir [Connecter la carte](./connecter.md)).

## `mpremote: failed to access … (it may be in use by another program)`

```text
mpremote: failed to access /dev/ttyACM0 (it may be in use by another program)
```

Le port existe, mais mpremote ne peut pas l'ouvrir. Un seul programme à la fois peut tenir le port série de la carte :

- **l'éditeur STeaMi Python ou le wiki** : cliquer sur **Déconnecter**, ou fermer l'onglet ;
- **Thonny** : le fermer, ou choisir un autre interpréteur dans **Exécuter › Configurer l'interpréteur** ;
- **un moniteur série** (Arduino IDE, PlatformIO, `screen`, PuTTY) : le fermer ;
- **un autre mpremote** encore ouvert, dans un autre terminal, une console `mpremote repl` par exemple : le quitter avec Ctrl-].

Sous Linux, un programme qui ouvre le port sans le réserver, comme certains moniteurs série, n'empêche pas mpremote de l'ouvrir : aucun message ne s'affiche, mais les deux programmes se partagent alors ce que la carte envoie, et les commandes peuvent échouer de façon imprévisible. Fermer tout autre programme qui utilise la carte avant de lancer mpremote.

Sous Linux, le même message s'affiche quand l'utilisateur n'a pas les droits sur un port nommé explicitement (`mpremote connect /dev/ttyACM0 …`) : voir le groupe `dialout` [ci-dessus](#mpremote-no-device-found).

Sous Windows, vérifier aussi le numéro du port dans le Gestionnaire de périphériques, rubrique **Ports (COM et LPT)** : un numéro faux donne ce message.

## mpremote parle à une autre carte

Avec plusieurs cartes branchées, `mpremote` sans `connect` prend le premier port qu'il peut ouvrir. Si la carte voulue est occupée, il passe à la suivante **sans prévenir** : les fichiers listés ou copiés ne sont pas ceux attendus. Avec plusieurs cartes, toujours nommer la carte, par son port ou son numéro de série (voir [Plusieurs cartes branchées](./connecter.md#plusieurs-cartes-branchées)) :

```bash
mpremote connect list
mpremote connect id:08390001066eff565165485067121221a5a5a5a597969908 ls
```

## `mpremote: could not enter raw repl`

```text
mpremote: could not enter raw repl
```

Avant chaque commande, mpremote interrompt la carte comme avec Ctrl-C et attend que MicroPython réponde. Ce message dit que **MicroPython n'a pas répondu**. Trois causes :

1. **La carte n'est pas sous MicroPython.** Après un croquis Arduino ou un firmware de test, rien ne répond sur le port série en MicroPython. Le vérifier en ouvrant le lecteur **STEAMI** : sans MicroPython, [l'installer](../../demarrer/installation.md).
2. **Le programme de la carte ignore Ctrl-C.** Un `main.py` qui attrape toutes les exceptions (`except:` sans nom, ou `except KeyboardInterrupt`) ne se laisse pas interrompre. Appuyer sur le bouton **Reset** de la carte et relancer la commande dans la seconde, pendant que le programme démarre ; sinon, installer MicroPython de nouveau, ce qui efface `main.py` (voir [Sauvegarder les fichiers de la carte](/docs/software/micropython/outils/mpremote/fichiers/sauvegarder)).
3. **Un autre programme écrit sur le port en même temps.** Fermer les autres outils, comme pour `failed to access`.

Pour éviter le cas 2, un programme qui doit tourner sans fin laisse passer `KeyboardInterrupt` :

```python
while True:
    try:
        mesurer()
    except OSError as erreur:  # seulement les erreurs attendues
        print("Capteur absent :", erreur)
```

## `device disconnected`

```text
device disconnected
```

La liaison a été coupée pendant une commande : câble débranché ou faux contact, ou carte redémarrée par l'installation d'un firmware sur le lecteur **STEAMI**. Rebrancher et relancer la commande. Si une copie était en cours, vérifier le fichier copié avec `mpremote ls`.

## `ImportError: no module named '…'`

```text
Traceback (most recent call last):
  File "<stdin>", line 3, in <module>
ImportError: no module named 'mesure'
```

Le programme importe un module que la carte ne trouve pas.

- **Un fichier du projet** lancé avec `run` : `run` n'envoie que le fichier nommé, pas ses voisins. Lancer avec `mpremote soft-reset mount . run main.py`, ou copier le module sur la carte (voir [Un projet en plusieurs fichiers](/docs/software/micropython/outils/mpremote/fichiers/projet)).
- **Un module d'aide d'un exemple du wiki** (`show_lines`, `servo`, `calibration`, `mesh`…) : récupérer le dossier complet de l'exemple et le monter (voir [Un exemple avec des modules d'aide](/docs/software/micropython/outils/mpremote/fichiers/exemple#un-exemple-avec-des-modules-daide)).
- **Un module de la carte**, `steami` par exemple : le firmware n'est pas celui de la STeaMi, ou il est trop ancien (voir [Un nom inconnu du firmware](#un-nom-inconnu-du-firmware)).
- **`apds9960`**, **`wsen_hids`** ou **`wsen_pads`**, sur une V1a ou une V1b : ces pilotes ne sont pas dans le firmware et s'installent à part (voir [Installer une bibliothèque](/docs/software/micropython/outils/mpremote/fichiers/bibliotheque)).

## Une modification reste sans effet

Le programme se comporte comme avant la modification d'un fichier, ou `import main` ne lance rien : la carte a gardé le module déjà importé. Commencer la commande par `soft-reset`, par exemple `mpremote soft-reset mount . run main.py`, ou appuyer sur Ctrl-D dans la console (voir [Repartir d'un état propre](./commandes.md#repartir-dun-état-propre)).

## `the driver … is not on this board` (E21)

Sur une V1a ou une V1b, le pilote d'un capteur propre à ces cartes n'est pas installé : `apds9960` (lumière, couleur, gestes), `wsen_hids` (humidité) ou `wsen_pads` (pression). Le programme continue, mais ces mesures valent `nan`. Installer les pilotes (voir [Les pilotes des V1a et V1b](/docs/software/micropython/outils/mpremote/fichiers/bibliotheque#les-pilotes-des-v1a-et-v1b)), puis relancer.

## Un nom inconnu du firmware

```text
ImportError: can't import name …
AttributeError: … has no attribute …
```

Le programme utilise une classe ou une fonction que le firmware de la carte ne connaît pas encore : il a été écrit pour un firmware plus récent. L'en-tête des exemples de micropython-steami-sample donne la version minimale (`Firmware STeaMi MicroPython v… ou plus récent`). Lire la version installée :

```bash
mpremote exec "from steami.version import VERSION; print(VERSION)"
```

Si elle est plus ancienne, [mettre à jour le firmware](../../demarrer/installation.md), après avoir [sauvegardé les fichiers de la carte](/docs/software/micropython/outils/mpremote/fichiers/sauvegarder). Un nom mal écrit dans le programme donne le même message : vérifier aussi l'orthographe et les majuscules.

## `No such file or directory`

```text
mpremote: cat: absent.py: No such file or directory.
mpremote: cp: No such file or directory: No such file or directory.
```

Le fichier n'existe pas à l'endroit indiqué. Le plus souvent, il manque ou il y a en trop le deux-points du chemin : `main.py` désigne l'ordinateur, `:main.py` la carte. `mpremote ls` montre les fichiers de la carte, `ls` (ou `dir` sous Windows) ceux du dossier courant de l'ordinateur.

## `MemoryError`

```text
MemoryError: memory allocation failed, allocating 2048 bytes
```

La mémoire vive de la carte est pleine. Un programme `.py` lancé ou monté depuis l'ordinateur est compilé dans cette mémoire, avec ses modules : plusieurs gros modules en `.py` peuvent suffire à la remplir. Voir [Mémoire](../../explorer/avance/memoire.md) pour la mesurer et l'économiser.

## `mpremote` : commande introuvable

Le terminal ne trouve pas la commande juste après l'installation :

- fermer et rouvrir le terminal, pour qu'il relise la liste des dossiers de commandes ;
- avec `pip install --user` sous Linux ou macOS, vérifier que `~/.local/bin` est dans la variable `PATH` (`pipx ensurepath` l'y ajoute) ;
- sous Windows, ou en dernier recours, lancer mpremote par Python : `python -m mpremote ls`.

## `edit: $EDITOR not set`

`mpremote edit` ouvre le fichier dans l'éditeur désigné par la variable d'environnement `EDITOR`. La définir pour la commande, par exemple :

```bash
EDITOR=nano mpremote edit :main.py
```

## Rien ne s'affiche

Une commande `run` ou `repl` qui reste muette :

- le programme n'écrit rien, ou attend : un `sleep()` long, une boucle sans `print()` ;
- `repl` n'affiche l'invite `>>>` que quand aucun programme ne tourne : appuyer sur Ctrl-C pour interrompre le programme en cours, ou sur Entrée pour que l'invite revienne.

## Voir aussi

- [Dépannage](../../../preparer/depannage.md) : les problèmes de la carte, quel que soit l'outil
- [Premier essai : dépannage](../essayer-sur-la-carte.md#dépannage), pour le bouton **Essayer sur la carte**
- [Linux : accès à la carte](../../../preparer/linux-udev.md)
- [Installer MicroPython](../../demarrer/installation.md)
