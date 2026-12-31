---
title: Les commandes de mpremote
sidebar_label: Les commandes
sidebar_position: 4
description: Les commandes de mpremote pour la carte STeaMi, avec ce qu'elles affichent et ce qu'elles laissent sur la carte - console, lancer un programme, fichiers de la carte, commandes enchaînées.
---

<!-- cspell:ignore devs sha256sum rmdir umount -->

import TOCInline from '@theme/TOCInline';

# Les commandes de mpremote

Une commande mpremote s'écrit `mpremote` suivi d'une ou plusieurs commandes, avec leurs arguments. Les sorties de cette page ont été relevées sur une STeaMi V1c sous MicroPython ; sur une autre carte, les noms de fichiers et les tailles changent.

<TOCInline toc={toc} maxHeadingLevel={2} />

## Tout en un tableau

| Commande                        | Ce qu'elle fait                                                 | La carte garde-t-elle quelque chose ? |
| ------------------------------- | --------------------------------------------------------------- | ------------------------------------- |
| `mpremote` ou `mpremote repl`   | ouvre la console de la carte                                    | non                                   |
| `mpremote run fichier.py`       | lance un fichier de l'ordinateur                                | non                                   |
| `mpremote exec "code"`          | exécute une ou plusieurs instructions                           | non                                   |
| `mpremote eval "expression"`    | affiche la valeur d'une expression                              | non                                   |
| `mpremote mount .`              | fait voir un dossier de l'ordinateur à la carte                 | non                                   |
| `mpremote ls`, `tree`, `df`     | liste les fichiers, l'arborescence, la place libre              | non                                   |
| `mpremote cat :fichier`         | affiche un fichier de la carte                                  | non                                   |
| `mpremote cp a :b`              | copie un fichier vers la carte (ou depuis la carte : `cp :b a`) | **oui**                               |
| `mpremote rm :fichier`          | supprime un fichier de la carte                                 | **oui** (le fichier disparaît)        |
| `mpremote mkdir`, `rmdir`       | crée ou supprime un dossier sur la carte                        | **oui**                               |
| `mpremote edit :fichier`        | modifie un fichier de la carte dans l'éditeur de l'ordinateur   | **oui**                               |
| `mpremote soft-reset`           | redémarre MicroPython à chaud                                   | non                                   |
| `mpremote reset`                | redémarre la carte, qui relance `main.py`                       | non                                   |
| `mpremote connect list`, `devs` | liste les ports série                                           | non                                   |

`mpremote help` donne la liste complète, en anglais.

## Fichiers de l'ordinateur, fichiers de la carte

[![run, cp, mount : où va le programme ? run envoie bonjour.py de l'ordinateur dans la mémoire vive de la carte, qui l'exécute sans rien écrire : il disparaît au redémarrage, c'est pour essayer. cp copie main.py dans /flash/main.py : il est gardé et démarre seul, c'est pour installer. mount fait voir le dossier de l'ordinateur (main.py, mesure.py, donnees.csv) à la carte sous le nom /remote tant que mpremote tourne : import y trouve mesure.py et rien n'est copié, c'est pour mettre au point un projet à plusieurs fichiers. Les fichiers de la carte se notent avec deux-points](/img/diagrams/mpremote-run-cp-mount.svg)](pathname:///img/diagrams/mpremote-run-cp-mount.svg)

Dans les commandes de fichiers, **un chemin qui commence par deux-points désigne la carte**, les autres l'ordinateur :

| Écrit      | Désigne                                                 |
| ---------- | ------------------------------------------------------- |
| `main.py`  | le fichier `main.py` du dossier courant de l'ordinateur |
| `:main.py` | le fichier `main.py` de la carte, dans `/flash`         |
| `:lib/`    | le dossier `/flash/lib` de la carte                     |
| `:`        | le dossier courant de la carte, `/flash` au démarrage   |

La carte range ses fichiers dans `/flash`, un espace d'environ 240 Ko de sa mémoire flash (voir [Fichiers de la carte](../../explorer/fichiers/flash.md)).

## La console

```bash
mpremote repl
```

`mpremote` sans commande fait la même chose. La console affiche ce que le programme en cours écrit, sans l'interrompre, puis l'invite `>>>` quand aucun programme ne tourne. Si elle n'apparaît pas, appuyer sur Entrée.

| Touche              | Effet                                                                                      |
| ------------------- | ------------------------------------------------------------------------------------------ |
| Entrée              | exécute la ligne                                                                           |
| Tab                 | complète un nom : après `import steami`, `steami.Temp` puis Tab donne `steami.Temperature` |
| Flèches haut et bas | rappellent les lignes déjà tapées                                                          |
| Ctrl-C              | interrompt le programme en cours                                                           |
| Ctrl-D              | redémarre MicroPython à chaud (les variables sont effacées)                                |
| Ctrl-E              | mode collage : coller un bloc de plusieurs lignes, puis Ctrl-D pour l'exécuter             |
| Ctrl-] ou Ctrl-X    | quitte la console et mpremote                                                              |

## Lancer du code

### run : lancer un fichier

```bash
mpremote run bonjour.py
```

```text
Bonjour depuis pyboard
2 + 3 = 5
```

C'est la sortie de `bonjour.py`, le programme des [premiers pas](./premiers-pas.md#3-lancer-un-premier-programme).

Le fichier est envoyé à la carte à chaque lancement, puis exécuté dans sa mémoire vive. mpremote attend la fin du programme en affichant ce qu'il écrit. Avec `--no-follow`, mpremote rend la main aussitôt et le programme continue seul sur la carte.

Un programme lancé par `run` n'a accès qu'aux modules de la carte : pour qu'il importe d'autres fichiers de l'ordinateur, voir [mount](#mount--prêter-un-dossier-à-la-carte).

### exec et eval : une ligne de code

```bash
mpremote exec "import os; print(os.uname())"
mpremote eval "1 + 1"
```

```text
(sysname='pyboard', nodename='pyboard', release='1.29.0', version='v0.78.0 on 2026-12-20', machine='STEAM32-WB55 with STM32WB55RGV6')
2
```

`version` donne la version du firmware STeaMi installé, et `release` celle de MicroPython sur laquelle il repose.

`exec` exécute des instructions, séparées par des points-virgules. `eval` affiche la valeur d'une expression : `mpremote eval "x"` équivaut à `mpremote exec "print(x)"`.

### Arrêter un programme

Ctrl-C dans le terminal arrête **mpremote**, pas le programme : après `mpremote run main.py`, le programme continue de tourner sur la carte, et `mpremote repl` montre ses lignes qui défilent encore.

Pour arrêter le programme de la carte, lancer n'importe quelle autre commande mpremote, par exemple :

```bash
mpremote exec "pass"
```

Avant sa première commande, mpremote interrompt le programme en cours (voir [Ce que mpremote fait au programme de la carte](./fonctionnement.md#ce-que-mpremote-fait-au-programme-de-la-carte)).

### Repartir d'un état propre

Entre deux commandes, la carte **garde les variables et les modules déjà importés**. Un module modifié sur l'ordinateur n'est donc pas relu : `import` rend celui qui est en mémoire. Pour repartir de zéro, commencer la commande par `soft-reset` :

```bash
mpremote soft-reset run main.py
```

Les versions de mpremote antérieures à la 1.30 font ce redémarrage d'elles-mêmes ; `soft-reset` y convient aussi.

### Un programme sans fin avec mount

Avec `mount`, Ctrl-C **bloque mpremote** si le programme ne s'est pas terminé, que ce soit après `mount . run main.py` ou `mount . exec "import main"`. mpremote veut démonter le dossier en envoyant une commande à la carte, mais le programme tourne toujours et ne répond pas.

Pour un programme qui tourne sans fin, monter le dossier et ouvrir la console, puis importer le programme :

```bash
mpremote soft-reset mount . repl
```

```text
>>> import main
```

Dans la console, les touches vont à la carte :

| Touche | Effet                                                                                         |
| ------ | --------------------------------------------------------------------------------------------- |
| Ctrl-C | arrête le programme (`KeyboardInterrupt`) et rend l'invite `>>>`                              |
| Ctrl-D | redémarre MicroPython ; mpremote remonte le dossier (`Remount local directory ./ at /remote`) |
| Ctrl-] | quitte mpremote, même pendant que le programme tourne ; le dossier est démonté proprement     |

Pour relancer le programme après une modification : Ctrl-C, Ctrl-D, puis de nouveau `import main` (un second `import` sans redémarrage ne relit pas le fichier).

Si mpremote est déjà bloqué après un Ctrl-C, fermer le terminal, ou appuyer sur le bouton **Reset** de la carte : mpremote s'arrête alors seul au bout d'une dizaine de secondes, sur une erreur `could not enter raw repl`. La commande suivante fonctionne normalement, sans débrancher la carte, et le dossier `/remote` a disparu.

## mount : prêter un dossier à la carte

```bash
mpremote soft-reset mount . run main.py
```

```text
Local directory . is mounted at /remote
[STeaMi] Board V1c (detected: BME280 at 0x76, no revision in the board config)
Composant : BME280
Composant : BME280
Composant : BME280
22.1 °C  37 %  989.4 hPa  201 m
22.1 °C  37 %  989.4 hPa  201 m
22.1 °C  36 %  989.3 hPa  201 m
```

`mount .` fait voir à la carte le dossier courant de l'ordinateur sous le nom `/remote`, et en fait son dossier courant. Tant que mpremote tourne :

- `import mesure` trouve le fichier `mesure.py` de ce dossier ;
- `open("donnees.csv", "w")` écrit dans le dossier de l'ordinateur ;
- rien n'est copié sur la carte.

C'est la façon la plus simple de mettre au point un projet en plusieurs fichiers : modifier un fichier, relancer la commande, sans copie. `soft-reset` fait relire les modules modifiés (voir [Repartir d'un état propre](#repartir-dun-état-propre)). Les fichiers passent par le câble à chaque lecture : un gros fichier se charge plus lentement que depuis `/flash`. Quand mpremote se termine, `/remote` disparaît. Voir [Un projet en plusieurs fichiers](/docs/software/micropython/outils/mpremote/fichiers/projet).

Après `mount`, une console ouverte dans la même commande garde le dossier : `mpremote soft-reset mount . repl`, puis `import mesure` à l'invite. C'est aussi la bonne façon de lancer un programme sans fin (voir [Un programme sans fin avec mount](#un-programme-sans-fin-avec-mount)).

## Les fichiers de la carte

### Lister

```bash
mpremote ls
mpremote ls :lib
mpremote tree
```

```text
ls :
         326 boot.py
           0 lib/
```

```text
tree :
:/flash
├── boot.py
└── lib
    ├── jacdac_accelerometer.mpy
    ├── jacdac_envsensor.mpy
    …
    └── jacdac_ultrasonicsensor.mpy
```

Cette carte a les pilotes des modules Jacdac dans `lib/` (voir [Installer une bibliothèque](/docs/software/micropython/outils/mpremote/fichiers/bibliotheque)) ; la liste de `tree`, un fichier par module, est abrégée ici.

`ls` donne la taille en octets puis le nom ; un nom qui finit par `/` est un dossier. `tree` montre tous les dossiers d'un coup.

### Place libre

```bash
mpremote df
```

```text
filesystem     size     used    avail use% mounted on
<VfsFat>     227840    16896   210944    7 /flash
```

Les tailles sont en octets : ici 210 944 octets libres sur 227 840.

### Lire un fichier

```bash
mpremote cat :main.py
```

Le fichier s'affiche dans le terminal, sans être copié. Pour un fichier de mesures écrit par un programme, `cat` suffit souvent ; pour le garder, le copier vers l'ordinateur.

### Copier

```bash
mpremote cp main.py :main.py
mpremote cp :mesures.csv .
mpremote cp -r projet/ :
```

mpremote rappelle chaque copie, par exemple `cp bonjour.py :bonjour.py`.

La première ligne copie vers la carte, la deuxième depuis la carte vers le dossier courant de l'ordinateur. `-r` copie un dossier et tout ce qu'il contient. Une copie **remplace sans prévenir** un fichier du même nom. Un fichier identique à celui de la carte n'est pas recopié, ce qui accélère la copie d'un dossier dont un seul fichier a changé ; `-f` force la copie.

### Supprimer, créer un dossier

```bash
mpremote rm :bonjour.py
mpremote mkdir :donnees
mpremote rmdir :donnees
mpremote rm -r :donnees
```

`rmdir` ne supprime qu'un dossier vide ; `rm -r` supprime un dossier et son contenu. Rien ne part à la corbeille : un fichier supprimé est perdu.

### Modifier un fichier de la carte

```bash
mpremote edit :main.py
```

mpremote copie le fichier sur l'ordinateur, l'ouvre dans l'éditeur désigné par la variable d'environnement `EDITOR` (par exemple `EDITOR=nano` ; sans elle, mpremote refuse), puis le recopie sur la carte à la fermeture de l'éditeur.

## Enchaîner plusieurs commandes

Plusieurs commandes se suivent sur une même ligne, séparées par `+` quand la précédente pourrait prendre la suivante pour un argument :

```bash
mpremote cp main.py :main.py + reset
mpremote cp bonjour.py :bonjour.py + ls
mpremote a1 run bonjour.py
```

Les commandes enchaînées partagent la même connexion : le programme de la carte n'est interrompu qu'une fois, avant la première. Les variables créées par l'une restent visibles des suivantes :

```bash
mpremote exec "x = 21" eval "x * 2"
```

```text
42
```

Elles restent aussi d'une ligne à l'autre : `mpremote eval "x"` relit ensuite `x`, tant que la carte n'a pas redémarré. Avec une version de mpremote antérieure à la 1.30, ajouter `resume` : `mpremote resume eval "x"`. La cause du dernier redémarrage est gardée de la même façon ; `soft-reset` l'efface (voir [Chien de garde](../../explorer/avance/watchdog.md)).

## Redémarrer

| Commande              | Effet                                                                                 |
| --------------------- | ------------------------------------------------------------------------------------- |
| `mpremote soft-reset` | redémarre MicroPython à chaud : variables et modules effacés, `main.py` non relancé   |
| `mpremote reset`      | redémarre la carte comme le bouton **Reset** : `boot.py` puis `main.py` sont exécutés |

Ni l'un ni l'autre n'efface les fichiers de la carte. La commande `mpremote bootloader` ne sert pas avec la STeaMi : MicroPython s'installe par le lecteur **STEAMI** (voir [Installer MicroPython](../../demarrer/installation.md)).

## Choisir la carte

Les commandes de cette page s'adressent à la première carte trouvée. Pour en viser une autre, placer `connect` en tête (voir [Plusieurs cartes branchées](./connecter.md#plusieurs-cartes-branchées)) :

```bash
mpremote connect list
mpremote connect /dev/ttyACM1 ls
mpremote a1 ls
```

## Voir aussi

- [Fichiers et bibliothèques](./fichiers/index.md) : organiser un projet, installer un programme, modifier un pilote
- [Dépannage](./depannage.md) : les messages d'erreur de mpremote
- [Documentation officielle de mpremote](https://docs.micropython.org/en/latest/reference/mpremote.html), en anglais : toutes les options
