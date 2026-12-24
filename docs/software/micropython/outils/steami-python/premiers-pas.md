---
title: Premiers pas avec STeaMi Python
sidebar_label: Premiers pas
sidebar_position: 1
description: Un premier programme MicroPython avec STeaMi Python, pas à pas, dans le simulateur puis sur la carte STeaMi, une mesure des capteurs, une courbe, et un programme qui démarre seul.
---

<!-- cspell:ignore prin -->

import TOCInline from '@theme/TOCInline';

# Premiers pas avec STeaMi Python

Ce parcours prend un quart d'heure. Il fait faire, dans l'ordre, ce qui sert tous les jours avec [STeaMi Python](./index.md) : essayer un programme dans le simulateur, le lancer sur la carte, puis l'y enregistrer pour qu'il démarre seul.

<TOCInline toc={toc} maxHeadingLevel={2} />

## Ce qu'il faut

- Un ordinateur avec **Chrome** ou **Edge**, connecté à internet. Avec un autre navigateur, l'étape 1 et les étapes 4 et 5 se font dans le simulateur.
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

1. Cliquer sur **Ouvrir dans STeaMi Python**, au-dessus du programme. Il s'ouvre dans un nouveau projet.
2. Dans la barre du haut, vérifier que **Simulateur** est choisi, puis cliquer sur **Essayer**. Le premier lancement peut prendre quelques secondes.
3. Ouvrir l'onglet **Console**, sous le code. Les lignes s'affichent une à une :

```text
Bonjour 0
Bonjour 1
Bonjour 2
Bonjour 3
Bonjour 4
Fini
```

![STeaMi Python après l'essai : le programme au centre, la console en dessous avec les lignes Bonjour 0 à Bonjour 4 puis Fini, et la carte simulée à droite](/img/software/steami-python/premiers-pas-bonjour.webp)

Le programme a tourné sur la carte dessinée à droite, dans la page.

L'éditeur aide à trouver une erreur. Remplacer `print` par `prin` à la ligne 4 : le nom est souligné en orange, et le message « Nom inconnu : prin. Peut-être print ? » s'affiche. Cliquer quand même sur **Essayer** : le programme s'arrête à cette ligne, la console explique l'erreur en français, et le bouton **Voir la ligne 4 de main.py** y mène (voir [Repérer une erreur avant de lancer](./console.md#repérer-une-erreur-avant-de-lancer)).

![La même fenêtre avec prin à la ligne 4 : le mot est marqué en orange dans le code, avec le bouton Nom inconnu ligne 4 ; la console affiche Nom inconnu : prin, Peut-être print ? et le bouton Voir la ligne 4 de main.py](/img/software/steami-python/premiers-pas-erreur.webp)

Corriger avant de continuer.

## 2. Parler à la carte dans sa console

Brancher la carte, fermer Thonny et mpremote s'ils sont ouverts, puis cliquer sur **Carte non connectée**, en haut à droite, et sur **Connecter la carte**. Choisir la carte dans la fenêtre du navigateur (voir [Connecter la carte](./carte.md#connecter-la-carte)).

![Le haut de la page : un clic sur l'état « Carte non connectée » ouvre une boîte avec le bouton Connecter la carte](/img/software/steami-python/connexion.webp)

L'état passe à **Carte connectée**, et le choix **Simulateur / Carte** passe sur **Carte**. La ligne `>>>`, sous la console, est celle de MicroPython sur la carte : elle exécute chaque ligne dès qu'on appuie sur Entrée.

```text
>>> 2 + 3
5
>>> from steami import Temperature
>>> capteur = Temperature()
>>> capteur.begin()
True
>>> capteur.read()
22.85
```

La température lue dépend de la pièce et de la carte. Les flèches haut et bas rappellent les lignes déjà tapées. Avec le choix **Simulateur**, la même ligne parle à la carte simulée (voir [Taper une commande](./console.md#taper-une-commande)).

La console convient pour essayer une instruction. Pour plusieurs lignes, écrire un programme.

## 3. Lancer le programme sur la carte

Cliquer sur **Essayer** : le programme de l'étape 1 tourne maintenant sur la carte, et la console affiche les mêmes lignes. Si la carte n'a pas MicroPython, ou une version ancienne, l'éditeur propose de l'installer ; l'installation efface les fichiers de la carte (voir [Installer ou mettre à jour MicroPython](./carte.md#installer-ou-mettre-à-jour-micropython)).

**Rien n'est enregistré sur la carte** : après un redémarrage, le programme a disparu. Pour qu'il reste, voir l'[étape 6](#6-installer-le-programme-pour-quil-démarre-seul).

Le projet, lui, est enregistré dans le navigateur à chaque modification. Pour le garder ailleurs, voir [Enregistrer dans un fichier](./projets.md#enregistrer-dans-un-fichier).

## 4. Mesurer la température, l'humidité et la pression

Le programme suivant est celui du [premier essai](../../demarrer/premier-essai.md) : il lit les capteurs de la carte chaque seconde, avec la [couche `steami`](../../explorer/environnement/index.md). L'ouvrir dans STeaMi Python, puis cliquer sur **Essayer** :

```python file=.external/micropython-steami-sample/examples/environnement/meteo/main.py title="main.py"

```

Ce programme ne s'arrête jamais (`while True`). Pour l'arrêter, cliquer sur **Arrêter**, le carré à côté d'**Essayer**. Un nouvel **Essayer** arrête aussi le programme en cours avant de lancer le suivant.

Dans le simulateur, les curseurs **Température**, **Humidité** et **Pression**, sous la carte, changent les mesures :

![L'exemple météo dans le simulateur : la console affiche une ligne par seconde, 21.5 °C, 45 %, 1013.0 hPa et 2 m, et les trois curseurs sont sous la carte simulée](/img/software/steami-python/premiers-pas-mesures.webp)

## 5. Tracer une courbe

L'onglet **Courbes** trace les nombres que le programme affiche :

```python run title="main.py"
from time import sleep

from steami import Humidity, Temperature

temperature = Temperature()
humidite = Humidity()
temperature.begin()
humidite.begin()

while True:
    print("temp:", temperature.read(), "hum:", humidite.read())
    sleep(0.5)
```

Ouvrir le programme, cliquer sur **Essayer**, puis ouvrir l'onglet **Courbes**. Souffler sur la carte, ou bouger les curseurs du simulateur : les deux courbes suivent.

![L'onglet Courbes : deux graphiques, temp et hum, montent puis redescendent avec les curseurs Température et Humidité](/img/software/steami-python/premiers-pas-courbes.webp)

L'onglet ne trace que les lignes faites de nombres, avec ou sans nom. Les lignes de l'étape 4, qui contiennent des unités, restent dans la console (voir [Ce que le programme doit afficher](./courbes.md#ce-que-le-programme-doit-afficher)).

## 6. Installer le programme pour qu'il démarre seul

Au démarrage, la carte lance le fichier `main.py` qu'elle contient. **Envoyer** l'y enregistre :

1. rouvrir le projet de l'étape 4 : cliquer sur **Ouvrir**, l'icône de dossier de la barre du haut, puis sur le projet ;
2. avec la carte connectée, cliquer sur **Envoyer**. Si la carte contient déjà un autre `main.py`, l'éditeur demande avant de le remplacer.

La carte redémarre et lance le programme ; la console affiche ses mesures. Elle le lancera aussi débranchée de l'ordinateur, sur batterie ou sur un chargeur USB, mais sans console pour les afficher : pour une carte autonome, afficher les mesures sur l'écran (voir [Écran](../../explorer/ecran/index.md)).

Pour que la carte ne lance plus rien au démarrage, cliquer sur **Arrêter**, puis, dans la section **Sur la carte · /flash** du panneau **Fichiers**, sur **Lire les fichiers**. Le menu **…** de `main.py` propose **Supprimer** :

<img src="/img/software/steami-python/fichiers-carte.webp" alt="Le panneau Fichiers avec, sous le projet, la section Sur la carte : boot.py, capteurs.py, main.py et mesures.csv, et pour chacun un menu « … » qui propose Télécharger et Supprimer" width="218" />

## Ce qu'il faut retenir

| Pour…                                   | Faire                                                                    |
| --------------------------------------- | ------------------------------------------------------------------------ |
| essayer sans carte                      | choisir **Simulateur**, puis **Essayer**                                 |
| essayer une instruction                 | la taper dans la console, après `>>>`                                    |
| lancer un programme sur la carte        | choisir **Carte**, puis **Essayer** ; rien n'est enregistré sur la carte |
| arrêter un programme                    | **Arrêter**                                                              |
| voir des mesures en courbe              | **Essayer**, puis l'onglet **Courbes**                                   |
| installer un programme qui démarre seul | **Envoyer**                                                              |
| libérer la carte pour un autre outil    | cliquer sur l'état de la carte, puis sur **Déconnecter**                 |

## Étapes suivantes

- [Projets et fichiers](./projets.md) : un projet en plusieurs fichiers, à enregistrer ou à partager par lien ;
- [Le simulateur](./simulateur/index.md) : les boutons, les capteurs, le connecteur, la radio, sans carte ;
- [Les exemples](./exemples.md) : un programme prêt à lancer pour chaque composant ;
- [Dépannage](./depannage.md) si la carte ou le simulateur ne répond pas.
