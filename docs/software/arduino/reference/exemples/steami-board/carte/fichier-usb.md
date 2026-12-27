---
title: 'Exemple UsbFile : fichier du disque USB'
sidebar_position: 2
sidebar_label: 'Fichier du disque USB'
description: 'Exemple UsbFile de la bibliothèque STeaMi pour Arduino : écrire une minute de températures dans le fichier du disque USB, lisible dans un tableur.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemple UsbFile : fichier du disque USB

Exemple **UsbFile** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : écrire toutes les 5 secondes, pendant une minute, une ligne (secondes écoulées et température) dans le fichier `TEMP.CSV` du disque USB de la carte, pour relire ensuite les mesures dans un tableur.

Cet exemple **modifie la carte** : à chaque démarrage, il nomme le fichier du disque USB `TEMP.CSV`, en efface tout le contenu, puis y écrit l'en-tête et douze lignes.

## Ce qu'on observe

`Erasing TEMP.CSV...`, puis toutes les 5 secondes, pendant une minute, la ligne ajoutée au fichier du disque USB : les secondes écoulées depuis le démarrage, puis la température, séparées par une virgule, par exemple `7,23.45`. Après douze lignes, la console écrit `Done: unplug and replug the board, then open TEMP.CSV.`, et le programme ne fait plus rien.

[![Le fichier est effacé, puis une ligne s'ajoute toutes les 5 secondes pendant une minute. Après débranchement et rebranchement, le lecteur STEAMI montre TEMP.CSV.](/img/diagrams/exemple-fichier-usb-arduino.svg)](pathname:///img/diagrams/exemple-fichier-usb-arduino.svg)

Débrancher alors la carte, et aussi la batterie si elle est branchée, puis la rebrancher : le disque USB montre `TEMP.CSV`, à ouvrir dans un tableur. Si le pont du DAPLink ne répond pas, la console écrit `The DAPLink bridge does not answer: nothing written.`

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/UsbFile/UsbFile.ino

```

<EssayerExemple
  id="STEAMI_BOARD/UsbFile"
  confirmation="Renomme le fichier du disque USB de la carte en TEMP.CSV, efface tout son contenu, puis y écrit 13 lignes dans la mémoire flash externe, à chaque démarrage du programme."
/>

## Comment ça marche

`SteamiUsbFile` écrit dans le fichier que le DAPLink garde dans sa flash externe et montre sur le disque USB, sur les trois releases. Il n'y a qu'un fichier : l'exemple efface ce que les autres programmes y ont écrit.

- `file.begin()` vérifie que le pont I²C du DAPLink répond.
- `setName("TEMP", "CSV")` renomme le fichier, sans toucher à son contenu.
- `clear()` efface le contenu, attend la fin de l'effacement et vérifie que le fichier est vide : de 0,4 s pour un petit fichier à 20 s pour un fichier plein. S'il renvoie `false`, ou si l'en-tête ne s'écrit pas, la console écrit `The file could not be erased or written.`
- `writeLine(line)` ajoute une ligne et renvoie `false` quand elle n'a pas été écrite en entier, par exemple quand le fichier est plein.

`written` compte les lignes écrites, et vaut `-1` quand le fichier n'est pas prêt : `loop()` ne fait alors rien. `dtostrf()` écrit la température avec deux décimales, que `snprintf()` ne sait pas écrire avec le cœur STM32. L'écriture prend environ 6 ms par octet. Le disque montre le fichier tel qu'il était au démarrage du DAPLink : le bouton Reset ne suffit pas pour voir les nouvelles lignes. Voir [Le fichier du disque USB](../../../../explorer/fichiers/disque-usb/index.md).

## En MicroPython

Le même exemple s'appelle [usb_file](../../../../../micropython/reference/exemples/steami-board/carte/fichier-usb.md) dans la couche `steami` de MicroPython : `UsbFile` à la place de `SteamiUsbFile`, mais il ajoute une ligne toutes les 10 secondes après le contenu existant, et n'efface le fichier que si le bouton A est maintenu au démarrage.
