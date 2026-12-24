---
title: Premiers pas avec Thonny
sidebar_label: Premiers pas
sidebar_position: 4
description: Un premier programme MicroPython sur la carte STeaMi avec Thonny, pas à pas, de la console à un programme qui démarre seul, en passant par une mesure des capteurs et une courbe.
---

<!-- cspell:ignore Grapheur enregister prin pyboard -->

import TOCInline from '@theme/TOCInline';

# Premiers pas avec Thonny

Ce parcours prend un quart d'heure. Il fait faire, dans l'ordre, ce qui sert tous les jours avec [Thonny](./index.md) : parler à la carte, lancer le programme de l'éditeur, puis l'enregistrer sur la carte pour qu'il démarre seul.

<TOCInline toc={toc} maxHeadingLevel={2} />

## Ce qu'il faut

- Une carte STeaMi sous **MicroPython**. Une carte neuve l'est déjà ; sinon, voir [Installer MicroPython](../../demarrer/installation.md).
- Un câble USB qui transporte les données : micro-USB pour une V1a ou une V1b, USB-C pour une V1c (voir [Révisions](../../../../hardware/revisions.md#identifier-sa-version)).
- Thonny installé, et sous Linux l'accès au port série : voir [Installer Thonny](./installation.md).
- Thonny réglé sur la carte (voir [Connecter la carte](./connecter.md)) : la barre d'état, en bas à droite, affiche **MicroPython (générique)** et la console se termine par `>>>`.

## 1. Parler à la carte dans sa console

La console, en bas de la fenêtre, est celle de MicroPython sur la carte. Cliquer après `>>>`, taper une instruction, puis **Entrée** : la carte l'exécute et affiche la réponse.

```text
>>> 2 + 3
5
>>> t = 21
>>> t * 2
42
```

Une variable reste en mémoire jusqu'au prochain redémarrage de MicroPython. Lire la température de la carte :

```text
>>> from steami import Temperature
>>> capteur = Temperature()
>>> capteur.begin()
True
>>> capteur.read()
```

```text
[STeaMi] Board V1c (detected: BME280 at 0x76, no revision in the board config)
True
22.85
```

La première ligne vient du paquet `steami`, qui dit quelle carte il a reconnue (voir [Reconnaître la carte](/docs/software/micropython/explorer/avance/carte/detectee)). `begin()` renvoie `True` quand le capteur répond, `read()` la température en °C.

![La console de Thonny après la lecture du capteur : la ligne [STeaMi] Board V1c, puis True après capteur.begin(), puis 22.85 après capteur.read()](/img/software/thonny/console-temperature.webp)

La flèche **haut** rappelle les instructions précédentes. La touche **Tab** complète un nom : `capteur.re` puis **Tab** donne `capteur.read`.

La console convient pour essayer une instruction. Pour plusieurs lignes, écrire un programme dans l'éditeur.

## 2. Lancer un premier programme

Dans l'éditeur, en haut, écrire :

```python title="bonjour.py"
import sys
print("Bonjour depuis", sys.platform)
print("2 + 3 =", 2 + 3)
```

Appuyer sur **F5**, ou cliquer sur le bouton vert **Exécuter le script courant**. La console affiche le résultat :

```text
>>> %Run -c $EDITOR_CONTENT

MPY: sync filesystems
MPY: soft reboot
Bonjour depuis pyboard
2 + 3 = 5
>>>
```

`sys.platform` vaut `pyboard` sur toutes les cartes du portage STM32 de MicroPython, dont la STeaMi.

![bonjour.py dans l'éditeur de Thonny ; la console montre %Run -c $EDITOR_CONTENT, le redémarrage de MicroPython, puis Bonjour depuis pyboard et 2 + 3 = 5](/img/software/thonny/premier-programme.webp)

`%Run -c $EDITOR_CONTENT` dit ce que fait Thonny : il redémarre MicroPython, puis lui envoie le **contenu de l'éditeur**, qui s'exécute dans la mémoire vive de la carte. Rien n'est enregistré sur la carte : après une coupure de courant, le programme a disparu. Pour qu'il reste, voir l'[étape 6](#6-installer-le-programme-pour-quil-démarre-seul).

Le programme n'a pas besoin d'être enregistré pour être lancé. Pour le garder, **Ctrl+S** demande où l'enregistrer (voir l'[étape 6](#6-installer-le-programme-pour-quil-démarre-seul)).

Une erreur s'affiche dans la console, avec le numéro de la ligne fautive. Remplacer `print` par `prin` à la ligne 3 et relancer :

```text
Traceback (most recent call last):
  File "<stdin>", line 3, in <module>
NameError: name 'prin' isn't defined
```

`line 3` est la ligne fautive dans l'éditeur.

## 3. Mesurer la température, l'humidité et la pression

Le programme suivant est celui du [premier essai](../../demarrer/premier-essai.md) : il lit les capteurs de la carte chaque seconde, avec la [couche `steami`](../../explorer/environnement/index.md). Le copier dans un nouvel onglet (**Fichier › Nouveau**, Ctrl+N), puis **F5** :

```python file=.external/micropython-steami-sample/examples/environnement/meteo/main.py title="main.py"

```

Ce programme ne s'arrête jamais (`while True`). Pour l'arrêter :

- cliquer sur **Arrêter** (le panneau rouge de la barre d'outils) ou **Ctrl+F2** : MicroPython redémarre, la console revient à `>>>` ;
- ou **Ctrl+C** dans la console : le programme s'arrête sur une `KeyboardInterrupt`, et ses variables restent consultables dans la console.

Thonny arrête aussi le programme qui tourne avant d'en lancer un autre par **F5**.

## 4. Tracer une courbe

Le **Grapheur** de Thonny trace les nombres que le programme affiche, une courbe par nombre de la ligne. Ouvrir **Affichage › Grapheur**, puis lancer ce programme :

```python title="courbe.py"
from time import sleep

from steami import Humidity, Temperature

temperature = Temperature()
humidite = Humidity()
temperature.begin()
humidite.begin()

while True:
    print("température", temperature.read(), "humidité", humidite.read())
    sleep(0.5)
```

![Le Grapheur de Thonny ouvert à droite de la console : la console affiche des lignes température et humidité, et le Grapheur trace deux courbes, la température vers 23 et l'humidité vers 35](/img/software/thonny/grapheur.webp)

Le Grapheur prend le texte placé devant chaque nombre comme légende. Souffler sur la carte : les deux courbes montent. Il trace toutes les courbes sur la même échelle : avec l'exemple météo, la pression (autour de 1000 hPa) aplatit la température (20 °C) et l'humidité. Afficher séparément les grandeurs d'ordres très différents, ou les tracer une par une.

![Le Grapheur pendant l'exemple météo : la pression, autour de 990, et l'altitude, autour de 200, écrasent la température et l'humidité, tracées presque à plat près de zéro](/img/software/thonny/grapheur-meteo.webp)

Le Grapheur commence à tracer dès que deux lignes de suite ont la même forme, et chacune de ses colonnes correspond à une ligne de la console. Arrêter le programme fige la courbe ; remonter dans la console fait défiler la courbe en arrière.

## 5. Arrêter, interrompre, redémarrer

| Action                       | Ce qui se passe                                                                                |
| ---------------------------- | ---------------------------------------------------------------------------------------------- |
| **Arrêter** ou Ctrl+F2       | le programme s'arrête, MicroPython redémarre avec une mémoire vide ; `main.py` n'est pas lancé |
| Ctrl+C                       | le programme s'arrête ; les variables restent, à lire dans la console                          |
| Ctrl+D, à l'invite `>>>`     | MicroPython redémarre et lance `boot.py` puis `main.py`, comme à la mise sous tension          |
| bouton **Reset** de la carte | la carte redémarre et lance `main.py`                                                          |
| **Exécuter › Déconnecter**   | Thonny libère le port ; le programme en cours continue sur la carte                            |

## 6. Installer le programme pour qu'il démarre seul

Au démarrage, la carte lance le fichier `main.py` qu'elle contient. Pour installer l'exemple Météo de l'étape 3 :

1. dans son onglet, **Fichier › Enregistrer sous…** (Ctrl+Maj+S) ;
2. Thonny demande **Où enregister ?** : cliquer sur **appareil MicroPython** ;
3. dans la fenêtre des fichiers de la carte, taper le nom `main.py`, puis **OK**.

![La question de Thonny à l'enregistrement : deux boutons, Cet ordinateur et appareil MicroPython](/img/software/thonny/enregistrer-ou.webp)

![La fenêtre d'enregistrement sur la carte : le dossier /flash de l'appareil MicroPython, avec lib et boot.py, et un champ Nom de fichier](/img/software/thonny/enregistrer-carte.webp)

L'onglet s'appelle maintenant `[ main.py ]` : les crochets désignent un fichier de la carte. **Ctrl+S** l'enregistre de nouveau sur la carte après une modification.

Appuyer sur le bouton **Reset** de la carte, ou sur **Ctrl+D** dans la console : les mesures défilent sans **F5**. Elles défilent aussi carte débranchée de l'ordinateur, sur batterie ou sur un chargeur USB, mais sans console pour les afficher : pour une carte autonome, afficher les mesures sur l'écran (voir [Écran](../../explorer/ecran/index.md)).

Pour retirer le programme, dans le panneau **Fichiers**, partie **appareil MicroPython**, clic droit sur `main.py`, puis **Supprimer**. À la connexion, Thonny arrête le programme qui tourne : il n'est jamais nécessaire de supprimer `main.py` pour reprendre la main sur la carte.

## Ce qu'il faut retenir

| Pour…                                   | Faire                                                       |
| --------------------------------------- | ----------------------------------------------------------- |
| essayer une instruction                 | la taper dans la console, après `>>>`                       |
| lancer le programme de l'éditeur        | **F5** ; rien n'est enregistré sur la carte                 |
| arrêter un programme                    | **Arrêter** (Ctrl+F2) ou Ctrl+C                             |
| voir des mesures en courbe              | **Affichage › Grapheur**, puis **F5**                       |
| installer un programme qui démarre seul | l'enregistrer sur l'**appareil MicroPython** sous `main.py` |
| libérer la carte pour un autre outil    | **Exécuter › Déconnecter**, ou fermer Thonny                |

## Étapes suivantes

- [Fichiers et bibliothèques](./fichiers/index.md) : un projet en plusieurs fichiers, la bibliothèque Jacdac, un pilote modifié ;
- [Exemples MicroPython](../../reference/exemples/index.md) : un programme par composant, à copier dans Thonny ;
- [Lancer un exemple du wiki](/docs/software/micropython/outils/thonny/fichiers/exemple) : un exemple avec ses modules d'aide, un exemple Jacdac, un firmware trop ancien ;
- [Dépannage](./depannage.md) si la carte ne répond pas.
