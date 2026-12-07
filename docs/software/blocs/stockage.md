---
title: Stockage
sidebar_position: 9
description: Enregistrer des mesures dans le fichier du disque USB de la carte STeaMi avec les blocs, et les ouvrir sur l'ordinateur.
---

# Stockage : le fichier du disque USB

## Les fichiers de la carte (/flash)

Le site enregistre le programme dans le fichier `main.py` de la carte, exécuté à chaque démarrage.

### Lister les fichiers et la place libre

Le panneau **Fichiers** du site liste les fichiers de la carte et la place occupée : voir [Utiliser Vittascience](./outils/#les-fichiers-de-la-carte).

### Écrire un fichier

Aucun bloc n'écrit dans les fichiers de la carte. Pour garder des mesures, utiliser le [fichier du disque USB](#le-fichier-du-disque-usb), lisible directement sur l'ordinateur, ou voir [Écrire un fichier](../micropython/stockage#écrire-un-fichier) en MicroPython.

### Relire un fichier

Le panneau **Fichiers** ouvre un fichier de la carte d'un double clic, pour le lire ou le modifier.

## Le fichier du disque USB

Quand la carte est branchée, l'ordinateur voit un lecteur **STEAMI**. Un programme peut y écrire un fichier de mesures, à ouvrir ensuite dans un tableur. Les blocs sont dans **Communication › Enregistrement de données** :

| Bloc                                               | Ce qu'il fait                                                                                              |
| -------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| **nommer le fichier USB … extension …**            | choisit le nom du fichier : 8 caractères au plus, extension de 3 caractères (par exemple `MESURES`, `CSV`) |
| **ajouter une ligne au fichier USB**               | écrit un texte à la fin du fichier, suivi d'un retour à la ligne                                           |
| **effacer le fichier USB**                         | vide le fichier                                                                                            |
| **effacer le fichier USB et vérifier le résultat** | vide le fichier et renvoie vrai si l'effacement a réussi                                                   |

### Écrire avec `UsbFile`

Ce programme vide le fichier, puis y ajoute la température toutes les deux secondes :

![Programme en blocs : au démarrage, nommer le fichier USB MESURES extension CSV, effacer le fichier USB ; répéter indéfiniment, ajouter une ligne au fichier USB température (°C), écrire la température dans la console, attendre 2 secondes](/img/software/blocs/stockage-usb.png)

```python run confirm="Efface puis écrit le fichier du disque USB"
import machine
from steami import UsbFile
from steami import Temperature
import utime

steami_usbfile = UsbFile()
steami_temperature = Temperature()

steami_usbfile.set_name('MESURES', 'CSV')
steami_usbfile.clear()

while True:
  steami_usbfile.write_line(str(steami_temperature.read()))
  print(str(steami_temperature.read()))
  utime.sleep(2)
```

### Lire le fichier

Le lecteur STEAMI ne montre le nouveau contenu, et le nom choisi par **nommer le fichier USB**, qu'après un redémarrage de la carte : débrancher puis rebrancher le câble. Éjecter puis remonter le lecteur ne suffit pas : il garde l'ancien nom et l'ancienne taille, et le fichier lu est coupé.

Après le redémarrage, le fichier `MESURES.CSV` contient une température par ligne :

```text
25.11
25.12
25.13
```

Pour écrire plusieurs valeurs par ligne, au format CSV d'un tableur, assembler un texte avec **créer le texte** (Texte › Créer), les valeurs séparées par des virgules.

## La zone de configuration

La zone de configuration garde les réglages de la carte : son code de révision, son nom et les calibrations des capteurs. Elle se trouve dans le second microcontrôleur de la carte : ni l'installation de MicroPython ni l'effacement des fichiers ne la touchent.

### Lire la configuration

Aucun bloc ne lit la zone de configuration : voir [Lire la configuration](../micropython/stockage#lire-la-configuration) en MicroPython.

### Modifier la configuration

Seuls les blocs d'étalonnage de la boussole et du magnétomètre écrivent dans la zone, avec le choix **enregistrer sur la carte** (voir [Boussole](./capteurs/boussole#enregistrer-la-calibration)). Les autres modifications se font en MicroPython : voir [Modifier la configuration](../micropython/stockage#modifier-la-configuration).

## Les calibrations des capteurs

### Une calibration appliquée sans rien faire

Les calibrations enregistrées dans la zone (température, accéléromètre, boussole, microphone) sont appliquées d'elles-mêmes : les blocs des capteurs donnent des mesures corrigées, sans rien à ajouter au programme. Les outils qui mesurent et enregistrent ces calibrations sont décrits dans [Les calibrations des capteurs](../micropython/stockage#les-calibrations-des-capteurs). L'activité [Calibrer les capteurs](./activites/calibration) explique la démarche, capteur par capteur.

## Voir aussi

- La même page [en MicroPython](../micropython/stockage) et [en Arduino](../arduino/stockage).
- [Stockage en MicroPython](../micropython/stockage) : les fichiers de la carte, `UsbFile`, la zone de configuration et les calibrations.
