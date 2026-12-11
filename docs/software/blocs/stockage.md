---
title: Stockage
sidebar_position: 9
description: Enregistrer des mesures dans le fichier du disque USB de la carte STeaMi avec les blocs, et lire ou écrire le nom de la carte et ses étalonnages dans la zone de configuration.
---

# Stockage : le fichier du disque USB

## Les fichiers de la carte (/flash)

Le site enregistre le programme dans le fichier `main.py` de la carte, exécuté à chaque démarrage.

### Lister les fichiers et la place libre

Le panneau **Fichiers** du site liste les fichiers de la carte et la place occupée : voir [Utiliser Vittascience](./outils/index.md#les-fichiers-de-la-carte).

### Écrire un fichier

Aucun bloc n'écrit dans les fichiers de la carte. Pour garder des mesures, utiliser le [fichier du disque USB](#le-fichier-du-disque-usb), lisible directement sur l'ordinateur, ou voir [Écrire un fichier](../micropython/stockage.md#écrire-un-fichier) en MicroPython.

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

<Blocs sample="stockage/usb" confirmation="Efface puis écrit le fichier du disque USB" alt="Programme en blocs : au démarrage, nommer le fichier USB MESURES extension CSV, effacer le fichier USB ; répéter indéfiniment, ajouter une ligne au fichier USB température (°C), écrire la température dans la console, attendre 2 secondes" />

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

Les blocs de la zone sont dans **Entrées/Sorties › STeaMi** :

| Bloc                                   | Ce qu'il fait                                                                                                                                                                  |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **nom de la carte STeaMi**             | renvoie le nom écrit dans la zone, ou un texte vide quand la zone n'a pas de nom ou que le DAPLink n'a pas de zone de configuration                                            |
| **écrire le nom de la carte STeaMi …** | écrit le nom dans la zone ; le reste de la zone (révision, étalonnages) est gardé                                                                                              |
| **étalonnage enregistré : … ?**        | vrai si la zone garde un étalonnage pour ce capteur : boussole et magnétomètre, accéléromètre, microphone, ou température du BME280, du WSEN-HIDS ou du WSEN-PADS ; faux sinon |

### Lire la configuration

Ce programme écrit dans la console le nom de la carte, puis, pour la boussole, l'accéléromètre et le microphone, si un étalonnage est enregistré. Il ne modifie rien :

<Blocs sample="stockage/lire-configuration" alt="Programme en blocs : au démarrage, écrire dans la console Nom : suivi du nom de la carte STeaMi, puis Boussole :, Accéléromètre : et Micro : suivis de étalonnage enregistré pour la boussole et le magnétomètre, l'accéléromètre et le microphone" />

Sur une carte sans nom ni étalonnage, la console affiche un nom vide et `False` trois fois. **étalonnage enregistré** dit seulement si la zone garde un étalonnage : les blocs des capteurs l'appliquent d'eux-mêmes (voir [Une calibration appliquée sans rien faire](#une-calibration-appliquée-sans-rien-faire)).

### Modifier la configuration

**écrire le nom de la carte STeaMi** écrit dans la zone de la puce DAPLink : le nom reste après un redémarrage, une mise à jour du programme et une réinstallation de MicroPython. L'écriture efface puis réécrit toute la zone et dure environ une seconde : le bloc se place au démarrage, jamais dans une boucle. Sans zone de configuration (ancien firmware DAPLink), le bloc arrête le programme avec une erreur : voir [Interface USB (DAPLink)](../reference/daplink.md) pour la mise à jour. Dans le simulateur, le bloc n'écrit rien sur une vraie carte.

Les blocs d'étalonnage de la boussole et du magnétomètre écrivent aussi dans la zone, avec le choix **enregistrer sur la carte** (voir [Boussole](./capteurs/boussole.md#enregistrer-la-calibration)). Les autres réglages, comme le code de révision, se modifient en MicroPython : voir [Modifier la configuration](../micropython/stockage.md#modifier-la-configuration).

## Les calibrations des capteurs

### Une calibration appliquée sans rien faire

Les calibrations enregistrées dans la zone (température, accéléromètre, boussole, microphone) sont appliquées d'elles-mêmes : les blocs des capteurs donnent des mesures corrigées, sans rien à ajouter au programme. Les outils qui mesurent et enregistrent ces calibrations sont décrits dans [Les calibrations des capteurs](../micropython/stockage.md#les-calibrations-des-capteurs). L'activité [Calibrer les capteurs](./activites/calibration.md) explique la démarche, capteur par capteur.

## Voir aussi

- La même page [en MicroPython](../micropython/stockage.md) et [en Arduino](../arduino/stockage.md).
- [Stockage en MicroPython](../micropython/stockage.md) : les fichiers de la carte, `UsbFile`, la zone de configuration et les calibrations.
