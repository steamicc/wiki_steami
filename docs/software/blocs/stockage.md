---
title: Stockage
sidebar_position: 9
description: Enregistrer des mesures dans le fichier du disque USB de la carte STeaMi avec les blocs, et les ouvrir sur l'ordinateur.
---

# Stockage : le fichier du disque USB

## Les fichiers de la carte (/flash)

Le site enregistre le programme dans le fichier `main.py` de la carte. Le panneau **Fichiers** du site montre les fichiers de la carte : voir [Outils du site](./outils/#les-fichiers-de-la-carte).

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

La zone de configuration garde les réglages de la carte, comme la calibration de la boussole (voir [Boussole](./capteurs/boussole#enregistrer-la-calibration)). Ni l'installation de MicroPython ni l'effacement des fichiers ne la touchent. Elle n'a pas d'autre bloc.

## Voir aussi

- La même page [en MicroPython](../micropython/stockage) et [en Arduino](../arduino/stockage).
- [Stockage en MicroPython](../micropython/stockage) : les fichiers de la carte, `UsbFile`, la zone de configuration et les calibrations.
