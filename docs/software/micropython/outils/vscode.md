---
title: Écrire son programme dans VS Code
sidebar_label: VS Code
sidebar_position: 3.5
description: Préparer Visual Studio Code pour écrire un programme MicroPython de la carte STeaMi avec la complétion, l'aide sur chaque fonction et le signalement des erreurs, puis le lancer avec mpremote.
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore Pylance aioble jacdac cleer -->

# Écrire son programme dans VS Code

[Visual Studio Code](https://code.visualstudio.com/) (VS Code) est un éditeur de code gratuit. Une fois préparé, il connaît les modules de la carte STeaMi : il propose les noms pendant la frappe, montre les paramètres d'une fonction et signale un nom oublié. Le programme se lance ensuite sur la carte avec [mpremote](./mpremote/index.md).

![Dans VS Code, après « screen.t », une liste propose text, text_height, text_width, title et triangle](/img/software/vscode-micropython/02-completion.webp)

La carte n'est nécessaire qu'à la dernière étape. Pour débuter sans rien installer, choisir plutôt [STeaMi Python](./steami-python/index.md), qui propose aussi les noms pendant la frappe, dans le navigateur.

<TOCInline toc={toc} maxHeadingLevel={2} />

## Ce qu'il faut

- [Visual Studio Code](https://code.visualstudio.com/), avec l'extension **Python** de Microsoft : l'installer depuis l'onglet **Extensions**. Elle apporte aussi **Pylance**, qui fournit la complétion.
- [Python 3](https://www.python.org/downloads/) et sa commande `pip`.
- mpremote, pour lancer le programme : voir [Installer mpremote](./mpremote/installation.md).

## 1. Préparer le dossier du projet

1. Créer un dossier, par exemple `mesure`, et l'ouvrir dans VS Code avec **Fichier → Ouvrir le dossier**.
2. Créer dans ce dossier un fichier `main.py` avec ce programme, qui affiche la température sur l'écran :

```python title="main.py" run
from time import sleep_ms

from steami import Screen, Temperature

screen = Screen()
thermometer = Temperature()

while True:
    screen.clear()
    screen.value(thermometer.read(), label="Temp", unit="C")
    screen.show()
    sleep_ms(1000)
```

VS Code souligne `steami` : ce module est sur la carte, pas sur l'ordinateur. L'étape suivante le lui fait connaître.

## 2. Installer la description des modules

Le paquet [micropython-steami-stubs](https://pypi.org/project/micropython-steami-stubs/) décrit les modules de la carte : `steami`, `jacdac`, les pilotes des capteurs, et ceux de MicroPython comme `machine`. Il ne contient aucun programme : seul l'éditeur le lit.

Ouvrir un terminal dans VS Code (**Terminal → Nouveau terminal**) et lancer :

```bash
pip install --target typings micropython-steami-stubs
```

![La fenêtre de VS Code : le dossier typings est apparu à côté de main.py, et le terminal se termine par Successfully installed](/img/software/vscode-micropython/01-installer.webp)

Le dossier `typings` apparaît dans le projet. VS Code le lit sans autre réglage, à condition de garder ce nom.

:::note[Pourquoi pas un simple `pip install` ?]

Des modules comme `time` et `gc` existent aussi dans le Python de l'ordinateur, sans les fonctions propres à MicroPython. Avec un `pip install` ordinaire, VS Code lirait ceux de l'ordinateur et signalerait `sleep_ms` comme inconnu. Le dossier `typings` passe avant eux.

:::

## 3. Retirer l'avertissement restant

Les modules restent soulignés en jaune : VS Code connaît leur description, mais ne trouve pas leur code, qui est dans la carte. Pour retirer cet avertissement, créer dans le projet un dossier `.vscode`, et dedans un fichier `settings.json` :

```json title=".vscode/settings.json"
{
  "python.analysis.diagnosticSeverityOverrides": {
    "reportMissingModuleSource": "none"
  }
}
```

Le projet contient maintenant :

```text
mesure/
├── .vscode/
│   └── settings.json
├── typings/
└── main.py
```

Pour un autre projet, copier `.vscode` et `typings` dans son dossier.

## 4. Écrire avec l'aide de l'éditeur

**Compléter un nom.** Sous `screen.clear()`, taper `screen.t` : la liste montre ce que l'écran sait faire. Les flèches choisissent, la touche **Tab** complète. Si la liste ne s'ouvre pas, appuyer sur **Ctrl + Espace**.

**Voir les paramètres.** Après la parenthèse ouvrante, une bulle montre les paramètres et met en gras celui qui est attendu.

![Pendant la frappe de screen.title("STeaMi", une bulle montre les paramètres text et color, et color est en gras](/img/software/vscode-micropython/03-parametres.webp)

**Lire l'aide.** Laisser la souris sur un nom pour voir ses paramètres, leurs valeurs par défaut et une courte description, en anglais.

![La souris sur value : une bulle donne les paramètres val, unit, at, label, color, scale et y_offset, puis une description en anglais](/img/software/vscode-micropython/04-aide.webp)

**Repérer une erreur.** Un nom qui n'existe pas dans le programme est souligné, et le panneau **Affichage → Problèmes** l'explique. Ici, une lettre manque à la fin de la ligne `import` : `Temperature` n'est donc pas défini à la ligne 6.

![La ligne 3 importe « Temperatur » ; à la ligne 6, Temperature est souligné, et le panneau Problèmes indique « Temperature » n'est pas défini](/img/software/vscode-micropython/05-erreur.webp)

Tout n'est pas vérifié : une faute dans le nom d'une méthode, comme `screen.cleer()`, n'est pas soulignée. Elle n'apparaît qu'au lancement sur la carte.

## 5. Lancer le programme sur la carte

Brancher la carte, enregistrer le fichier (**Ctrl + S**), puis dans le terminal de VS Code :

```bash
mpremote run main.py
```

L'écran affiche la température, mise à jour chaque seconde. **Ctrl + C** arrête mpremote. Pour installer le programme sur la carte et le faire démarrer seul, voir [Premiers pas avec mpremote](./mpremote/premiers-pas.md#5-installer-le-programme-pour-quil-démarre-seul).

:::warning[Ne pas utiliser le bouton ▷ de VS Code]

Ce bouton, en haut à droite, lance le programme sur l'ordinateur, pas sur la carte. Il s'arrête dès la première ligne :

```text
ImportError: cannot import name 'sleep_ms' from 'time' (unknown location)
```

:::

Ne copier sur la carte que les fichiers du programme. Le dossier `typings` ne sert qu'à l'éditeur et prendrait de la place pour rien.

## Mettre à jour

La description porte le même numéro de version que le [firmware MicroPython](../demarrer/installation.md) de la carte. Après une mise à jour du firmware, relancer dans le dossier du projet :

```bash
pip install --upgrade --target typings micropython-steami-stubs
```

## Quand quelque chose ne va pas

| Ce qui se passe                              | Que faire                                                                                                                               |
| -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Aucune proposition après le point            | Vérifier que l'extension Python est installée, et que `typings` est dans le dossier ouvert dans VS Code, pas dans un dossier au-dessus. |
| `sleep_ms` ou `mem_free` est signalé inconnu | La description n'est pas dans `typings` : refaire l'étape 2.                                                                            |
| `bluetooth` ou `aioble` est souligné         | La description installée est ancienne : la [mettre à jour](#mettre-à-jour).                                                             |
| La commande `pip` n'est pas trouvée          | Essayer `python -m pip` à la place de `pip`. Sous Debian et Ubuntu, installer d'abord le paquet `python3-pip`.                          |

## Voir aussi

- [Les commandes de mpremote](./mpremote/commandes.md) : la console, les fichiers, le redémarrage
- [Bibliothèque `steami`](../explorer/environnement/index.md) : mesurer avec les capteurs de la carte
- [Éditeurs et outils](./index.md) : comparer avec STeaMi Python, Thonny et Vittascience
