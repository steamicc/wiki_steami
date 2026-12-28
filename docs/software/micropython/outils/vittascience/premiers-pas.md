---
title: Premiers pas avec Vittascience
sidebar_label: Premiers pas
sidebar_position: 1
description: Un premier programme MicroPython avec Vittascience en mode code, pas à pas, dans le simulateur puis sur la carte STeaMi, une mesure des capteurs, une courbe, et un programme qui démarre seul.
---

<!-- cspell:ignore prin -->

import TOCInline from '@theme/TOCInline';

# Premiers pas avec Vittascience

Ce parcours prend un quart d'heure. Il fait faire, dans l'ordre, ce qui sert tous les jours avec [Vittascience](./index.md) en mode code : essayer un programme dans le simulateur, puis le téléverser sur la carte, où il démarre seul.

<TOCInline toc={toc} maxHeadingLevel={2} />

## Ce qu'il faut

- Un ordinateur avec **Chrome** ou **Edge**, connecté à internet. Avec un autre navigateur, les étapes 1, 3 et 4 se font dans le simulateur.
- Une carte STeaMi et un câble USB qui transporte les données : micro-USB pour une V1a ou une V1b, USB-C pour une V1c (voir [Révisions](../../../../hardware/revisions.md#identifier-sa-version)). La carte ne sert qu'à partir de l'étape 2.
- Sous Linux, l'accès à la carte : voir [Linux : accès à la carte](../../../preparer/linux-udev.md).

## 1. Lancer un premier programme

Ce programme compte jusqu'à 4 :

```python run title="main.py"
from time import sleep

for i in range(5):
    print("Bonjour", i)
    sleep(0.5)

print("Fini")
```

1. Au-dessus du programme, après « Ouvrir dans », cliquer sur **Vittascience**. Le site montre les blocs et le texte côte à côte.
2. Cliquer sur **Mode code**, `</>` en haut à droite, pour garder le texte seul.
3. Cliquer sur **Démarrer le simulateur**, le triangle en haut à droite. Les lignes s'affichent une à une dans la console, sous le programme :

```text
Lancement de la simulation
Bonjour 0
Bonjour 1
Bonjour 2
Bonjour 3
Bonjour 4
Fini
```

Le programme a tourné sur la carte dessinée à droite, dans la page. Une erreur s'affiche sous cette carte, avec le numéro de la ligne. Remplacer `print` par `prin` à la ligne 4, puis relancer le simulateur :

![Le programme avec prin à la ligne 4 : le simulateur est arrêté et affiche, sous la carte grisée, NameError: name 'prin' is not defined on line 4](/img/software/vittascience/erreur.webp)

Corriger avant de continuer.

## 2. Lancer le programme sur la carte

Brancher la carte, fermer Thonny et mpremote s'ils sont ouverts, puis cliquer sur **Téléverser**. Choisir **STeaMi CMSIS-DAP** dans la fenêtre du navigateur. Si la carte n'a pas MicroPython, ou une version ancienne, le site propose de l'installer ; l'installation efface les fichiers de la carte (voir [Installation](../../../blocs/demarrer/installation.md)).

La console affiche « Programme python envoyé avec succès dans la carte ! », puis les lignes du programme.

**Le programme est enregistré sur la carte** : Vittascience l'écrit dans `main.py`, à la place du précédent. Pour essayer un programme sans remplacer celui de la carte, utiliser le simulateur, ou **Essayer** dans [STeaMi Python](../steami-python/index.md).

Pour parler à la carte dans sa console, cliquer sur **REPL**, en bas à droite : le programme s'arrête et l'invite `>>>` s'affiche. Écrire une instruction dans la zone de message, par exemple `print(2 + 3)`, puis l'envoyer avec la flèche.

## 3. Mesurer la température, l'humidité et la pression

Le programme suivant est celui du [premier essai](../../demarrer/premier-essai.md) : il lit les capteurs de la carte chaque seconde, avec la [couche `steami`](../../explorer/environnement/index.md). L'ouvrir dans Vittascience, puis démarrer le simulateur ou cliquer sur **Téléverser** :

```python file=.external/micropython-steami-sample/examples/environnement/meteo/main.py title="main.py"

```

Dans le simulateur, un curseur par capteur, sous la carte, change les mesures. Ce programme ne s'arrête jamais (`while True`) : **Pause** l'interrompt dans le simulateur. Sur la carte, un nouveau téléversement ou le bouton **REPL** l'arrête.

## 4. Tracer une courbe

Le bouton **Graphique**, à droite de la console, trace les nombres que le programme affiche sous une forme convenue : `@Graph:`, puis un nom, deux-points, la valeur et une barre `|`.

```python run title="main.py"
from time import sleep

from steami import Humidity, Temperature

temperature = Temperature()
humidite = Humidity()
temperature.begin()
humidite.begin()

while True:
    t = temperature.read()
    h = humidite.read()
    print("@Graph:temperature:" + str(t) + "|humidite:" + str(h) + "|")
    sleep(0.5)
```

Ouvrir le programme, démarrer le simulateur, puis cliquer sur **Graphique**. Déplacer le curseur **Température** : sa courbe suit.

![Le graphique du simulateur : l'humidité reste à 50, la température passe de 20 à 50 puis redescend vers 22 quand son curseur bouge](/img/software/vittascience/graphique.webp)

Les valeurs d'une même ligne donnent chacune leur courbe. Dans des `print()` séparés, elles se mélangeraient en une seule. **Exporter**, sous la console, enregistre les valeurs dans un fichier.

## 5. Installer le programme pour qu'il démarre seul

Il n'y a rien de plus à faire : le programme téléversé est dans le `main.py` de la carte, qui le lance à chaque démarrage. Appuyer sur le bouton **Reset** de la carte pour le vérifier. Il tourne aussi carte débranchée de l'ordinateur, sur batterie ou sur un chargeur USB, mais sans console pour afficher ses mesures : pour une carte autonome, les afficher sur l'écran (voir [Écran](../../explorer/ecran/index.md)).

Pour que la carte ne lance plus rien au démarrage, cliquer sur **Fichiers**, sous la console, sélectionner `main.py`, puis cliquer sur **Supprimer**.

Le programme n'est gardé que dans la page et sur la carte. **Recharger ou fermer la page le perd** : l'enregistrer avant avec la disquette (voir [Enregistrer et rouvrir un projet](./fichiers/index.md#enregistrer-et-rouvrir-un-projet)).

## Ce qu'il faut retenir

| Pour…                                    | Faire                                                                |
| ---------------------------------------- | -------------------------------------------------------------------- |
| essayer sans carte                       | **Démarrer le simulateur**                                           |
| essayer une instruction                  | **REPL**, puis l'écrire dans la zone de message ; carte seulement    |
| installer un programme, qui démarre seul | **Téléverser** ; il remplace le `main.py` de la carte                |
| arrêter un programme                     | **Pause** dans le simulateur, **REPL** sur la carte                  |
| voir des mesures en courbe               | les afficher sous la forme `@Graph:nom:valeur\|`, puis **Graphique** |
| garder le programme                      | **Enregistrer le projet**, la disquette                              |
| libérer la carte pour un autre outil     | flèche à droite de **Téléverser**, puis **Déconnecter**              |

## Étapes suivantes

- [Fichiers et bibliothèques](./fichiers/index.md) : rouvrir un projet, copier des modules et des données sur la carte ;
- [Blocs, mixte et code](../../../blocs/outils/vittascience/modes.md) : passer d'une forme à l'autre ;
- [Exemples MicroPython](../../reference/exemples/index.md) : un programme par composant, à ouvrir dans Vittascience ;
- [Dépannage](./depannage.md) si la carte ou le simulateur ne répond pas.
