---
title: Premiers pas avec mpremote
sidebar_label: Premiers pas
slug: /software/getting-started
sidebar_position: 1
jumelle: aucune
description: En dix minutes avec mpremote, taper une commande dans la console de la carte STeaMi, lancer un premier programme, mesurer la température, puis installer le programme pour qu'il démarre seul.
---

<!-- cspell:ignore usbmodem pyboard -->

import TOCInline from '@theme/TOCInline';

# Premiers pas avec mpremote

Cette page fait faire, dans l'ordre, ce qui sert tous les jours avec [mpremote](./index.md) : parler à la carte, lancer un programme de l'ordinateur, puis l'installer sur la carte pour qu'il démarre seul. Compter une dizaine de minutes.

[![Écrire le programme sur l'ordinateur, l'essayer avec mpremote run, corriger et recommencer autant de fois que nécessaire : rien n'est écrit sur la carte. Quand il est prêt, mpremote cp main.py :main.py puis mpremote reset l'installent : la carte le lance seule à chaque démarrage, même débranchée de l'ordinateur.](/img/diagrams/mpremote-essayer-installer.svg)](pathname:///img/diagrams/mpremote-essayer-installer.svg)

<TOCInline toc={toc} maxHeadingLevel={2} />

## Ce qu'il faut

- Une carte STeaMi sous **MicroPython**. Une carte neuve l'est déjà ; sinon, voir [Installer MicroPython](../../demarrer/installation.md).
- Un câble USB qui transporte les données : micro-USB pour une V1a ou une V1b, USB-C pour une V1c (voir [Révisions](../../../../hardware/revisions.md#identifier-sa-version)).
- mpremote installé, et sous Linux l'accès au port série : voir [Installer mpremote](./index.md#installer-mpremote).
- Un terminal ouvert dans un dossier de travail vide, par exemple `steami`. Les fichiers de cette page y seront créés.

## 1. Vérifier que la carte répond

Brancher la carte, puis demander à MicroPython un calcul :

```bash
mpremote eval "2 + 3"
```

```text
5
```

`eval` envoie l'expression à la carte, qui la calcule et renvoie le résultat. Si un message `mpremote: no device found` ou `failed to access` s'affiche à la place, voir [Dépannage](./depannage.md).

## 2. Parler à la carte dans sa console

`mpremote` sans commande ouvre la **console** de la carte, aussi appelée REPL : MicroPython y exécute chaque ligne dès qu'on appuie sur Entrée.

```bash
mpremote
```

```text
Connected to MicroPython at /dev/ttyACM0
Use Ctrl-] or Ctrl-x to exit this shell
```

Appuyer sur **Entrée** : l'invite `>>>` s'affiche. Le nom du port dépend de l'ordinateur (voir [Connecter la carte](./index.md#connecter-la-carte)).

Taper ensuite quelques lignes :

```text
>>> 2 ** 10
1024
>>> from steami import Temperature
>>> t = Temperature()
>>> t.read()
[STeaMi] Board V1c (read from the board config, revision 131)
23.47
```

La ligne `[STeaMi]` s'affiche à la première mesure : la carte dit quelle version elle est (voir [Reconnaître la carte](/docs/software/micropython/explorer/avance/carte/detectee)). Sa fin change d'une carte à l'autre. La température lue dépend de la pièce et de la carte. Les flèches haut et bas rappellent les lignes déjà tapées ; la touche Tab complète un nom.

Pour quitter la console, appuyer sur **Ctrl-]** (Ctrl et la touche du crochet fermant) ou sur **Ctrl-X**. Le programme mpremote se termine, la carte reste branchée, et l'invite du terminal revient sur la même ligne que `>>>`.

![La session complète dans un terminal : mpremote, une ligne vide après Entrée, le calcul qui donne 1024, la lecture de la température qui affiche la ligne Board V1c puis 24.59, et l'invite du terminal une fois la console quittée](/img/software/mpremote/console.webp)

## 3. Lancer un premier programme

Dans le dossier de travail, créer avec un éditeur de texte le fichier `bonjour.py` :

```python title="bonjour.py"
import sys

print("Bonjour depuis", sys.platform)
print("2 + 3 =", 2 + 3)
```

Puis le lancer sur la carte :

```bash
mpremote run bonjour.py
```

```text
Bonjour depuis pyboard
2 + 3 = 5
```

`sys.platform` vaut `pyboard` sur toutes les cartes du portage STM32 de MicroPython, dont la STeaMi.

`run` envoie le fichier à la carte, qui l'exécute aussitôt dans sa mémoire vive, et affiche ce que le programme écrit. **Rien n'est enregistré sur la carte** : pour essayer une modification, enregistrer le fichier et relancer la même commande.

## 4. Mesurer la température, l'humidité et la pression

Le programme suivant est celui du [premier essai](../../demarrer/premier-essai.md). Il utilise la [couche `steami`](../../explorer/environnement/index.md), qui choisit le capteur de la carte : le BME280 sur une V1c, le WSEN-HIDS et le WSEN-PADS sur une V1a ou une V1b. L'enregistrer dans le dossier de travail sous le nom `main.py` :

```python title="main.py" file=.external/micropython-steami-sample/examples/environnement/meteo/main.py

```

Le lancer :

```bash
mpremote run main.py
```

```text
[STeaMi] Board V1c (detected: BME280 at 0x76, no revision in the board config)
Composant : BME280
Composant : BME280
Composant : BME280
22.1 °C  37 %  989.4 hPa  201 m
22.1 °C  37 %  989.4 hPa  201 m
22.1 °C  36 %  989.3 hPa  201 m
```

La première ligne vient du paquet `steami`, qui dit quelle carte il a reconnue (voir [Reconnaître la carte](/docs/software/micropython/explorer/avance/carte/detectee)).

Le programme affiche le composant de chaque mesure, puis une ligne par seconde, sans fin. **Ctrl-C** arrête mpremote ; la prochaine commande mpremote arrêtera aussi le programme sur la carte (voir [Arrêter un programme](./commandes.md#arrêter-un-programme)).

![Dans un terminal, mpremote run bonjour.py affiche Bonjour depuis pyboard et 2 + 3 = 5, puis mpremote run main.py affiche les composants et une ligne de mesures par seconde, jusqu'à Ctrl-C](/img/software/mpremote/run.webp)

## 5. Installer le programme pour qu'il démarre seul

Au démarrage, MicroPython exécute le fichier `main.py` enregistré sur la carte. Copier le programme sur la carte sous ce nom, puis redémarrer la carte :

```bash
mpremote cp main.py :main.py
mpremote reset
```

Le deux-points désigne la carte : `:main.py` est le fichier `main.py` de la carte, dans son système de fichiers `/flash`. La carte redémarre et lance le programme, même débranchée de l'ordinateur, sur batterie. Pour voir ce qu'il affiche, ouvrir la console :

```bash
mpremote repl
```

`repl` n'interrompt pas le programme : les lignes de mesure défilent. La première peut être coupée, car le programme écrivait déjà avant l'ouverture de la console. Ctrl-C arrête le programme : MicroPython affiche `KeyboardInterrupt`, sa version, puis l'invite `>>>`. Ctrl-] quitte la console.

![Dans un terminal : mpremote cp main.py :main.py, mpremote reset, puis mpremote repl, où les mesures du programme installé défilent ; Ctrl-C affiche Traceback, KeyboardInterrupt et la version de MicroPython, avant de quitter la console](/img/software/mpremote/installer.webp)

Pour que la carte ne lance plus rien au démarrage, supprimer le fichier :

```bash
mpremote rm :main.py
```

## Ce qu'il faut retenir

| Pour…                                    | Taper                          |
| ---------------------------------------- | ------------------------------ |
| ouvrir la console de la carte            | `mpremote`                     |
| lancer un fichier sans l'installer       | `mpremote run bonjour.py`      |
| installer un programme qui démarre seul  | `mpremote cp main.py :main.py` |
| redémarrer la carte                      | `mpremote reset`               |
| voir ce qu'affiche le programme installé | `mpremote repl`                |
| ne plus rien lancer au démarrage         | `mpremote rm :main.py`         |

## Étapes suivantes

- [Les commandes](./commandes.md) : lister, lire, copier et supprimer les fichiers de la carte, enchaîner plusieurs commandes
- [Fichiers et bibliothèques](./fichiers/index.md) : un projet en plusieurs fichiers, essayé sans rien copier
- [Lancer un exemple du wiki](/docs/software/micropython/outils/mpremote/fichiers/exemple) : un exemple avec ses modules d'aide, un exemple Jacdac, un firmware trop ancien
- [Explorer la carte](../../explorer/index.md) : des programmes pour chaque capteur de la carte, à lancer de la même façon
- [Dépannage](./depannage.md) si la carte ne répond pas
