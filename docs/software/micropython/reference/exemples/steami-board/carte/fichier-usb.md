---
title: 'Exemple usb_file.py : fichier du disque USB'
sidebar_position: 2
sidebar_label: 'Fichier du disque USB'
description: 'Exemple usb_file.py de la couche steami de MicroPython : ajouter une ligne de température toutes les 10 secondes au fichier du disque USB, lisible dans un tableur.'
---

<!-- cspell:ignore celsius colour dbfs isnan pullup -->

# Exemple usb_file.py : fichier du disque USB

Exemple `usb_file.py` de la couche `steami` ([micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami/examples)).

**Objectif** : ajouter toutes les 10 secondes une ligne (secondes écoulées et température) au fichier `TEMP.CSV` du disque USB de la carte, pour relire ensuite les mesures dans un tableur.

Cet exemple **modifie la carte** : il nomme le fichier du disque USB `TEMP.CSV` et y ajoute une ligne toutes les 10 secondes, après ce qu'il contient déjà ; bouton A maintenu au démarrage, il en efface d'abord tout le contenu.

## Ce qu'on observe

La console écrit toutes les 10 secondes la ligne ajoutée au fichier du disque USB : les secondes écoulées depuis le démarrage, puis la température, séparées par une virgule, par exemple `20,23.45`. Pour effacer d'abord le fichier, maintenir le bouton A enfoncé au lancement : la console écrit `Button A held: erasing the file (up to about 20 s).`, et le fichier recommence par l'en-tête `seconds,temperature_c`. Si l'effacement n'est pas confirmé, elle écrit `Erase failed: the file keeps its content.`, et les lignes s'ajoutent après l'ancien contenu.

[![Toutes les 10 secondes, la ligne ajoutée au fichier s'écrit aussi dans la console. Le bouton A maintenu au lancement efface d'abord le fichier. Après débranchement et rebranchement, le lecteur STEAMI montre TEMP.CSV.](/img/diagrams/exemple-fichier-usb.svg)](pathname:///img/diagrams/exemple-fichier-usb.svg)

Pour lire le fichier, débrancher la carte, et aussi la batterie si elle est branchée, puis la rebrancher : le lecteur **STEAMI** montre alors `TEMP.CSV`, à ouvrir dans un tableur.

## Le programme

```python file=.external/micropython-steami-lib/lib/steami/examples/usb_file.py confirm="Nomme le fichier du disque USB TEMP.CSV et y ajoute une ligne toutes les 10 secondes ; bouton A maintenu au démarrage, efface d'abord tout son contenu"

```

## Comment ça marche

`UsbFile` écrit dans le fichier que le DAPLink garde dans sa flash externe et montre sur le lecteur **STEAMI**, sur les trois releases. Il n'y a qu'un fichier : ce que les autres programmes y ont écrit reste, et les lignes de l'exemple s'ajoutent après.

- `usb_file.begin()` vérifie que le pont I²C du DAPLink répond ; sinon, l'exemple écrit `No USB file:` suivi de la raison, et s'arrête.
- `set_name("TEMP", "CSV")` renomme le fichier, sans toucher à son contenu.
- `Buttons().is_pressed("A")` lit le bouton A une seule fois, au démarrage. S'il est enfoncé, `clear()` efface le contenu, attend la fin de l'effacement et vérifie que le fichier est vide : de 0,4 s pour un petit fichier à 20 s pour un fichier plein. S'il renvoie `True`, `write_line()` écrit l'en-tête.
- `write_line(line)` ajoute une ligne et renvoie `True`, ou `False` quand l'écriture échoue, par exemple quand le fichier est plein : l'exemple écrit alors `Write failed (flash full?).`

L'écriture prend environ 6 ms par octet. `ticks_diff(ticks_ms(), start_ms) // 1000` compte les secondes écoulées depuis le démarrage. Le lecteur montre le fichier tel qu'il était au démarrage du DAPLink : le bouton Reset ne suffit pas pour voir les nouvelles lignes. Voir [Le fichier du disque USB](../../../../explorer/fichiers/disque-usb/index.md).

## En Arduino

Le même exemple s'appelle [UsbFile](../../../../../arduino/reference/exemples/steami-board/carte/fichier-usb.md) dans la bibliothèque Arduino : `SteamiUsbFile` à la place de `UsbFile`, mais le croquis efface le fichier à chaque démarrage et s'arrête après une minute, alors que la version MicroPython n'efface que bouton A maintenu au démarrage.
