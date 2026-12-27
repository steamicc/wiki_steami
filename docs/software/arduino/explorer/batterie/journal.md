---
title: Un journal de la batterie
sidebar_position: 5
description: 'Une mesure par minute dans un fichier, pour tracer la décharge.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Un journal de la batterie

![Cinq batteries de moins en moins pleines ; un personnage note chaque niveau](/img/software/explorer/batterie-journal-banniere.webp)

Ce croquis note l'état de la batterie chaque minute dans un fichier du disque USB, pour voir combien de temps dure une charge.

**Matériel** : la carte et sa batterie.

Il **modifie la carte** : il nomme le fichier du lecteur **STEAMI** **BATTERY.CSV** et y ajoute des lignes. Rien n'est effacé.

Si l'exemple ne peut pas travailler, il écrit un message et s'arrête : `BQ27441 absent : vérifier le câblage.` sans batterie, avant de toucher au fichier ; `Pont DAPLink introuvable.` si le DAPLink ne répond pas sur le bus I²C ; `Nommage du fichier impossible.` si le nommage du fichier échoue. Si l'ajout d'une ligne échoue, la console écrit `Écriture impossible (flash pleine ?).` à la place de `Enregistré : …`, et l'exemple continue.

```cpp file=.external/arduino-steami-sample/examples/bq27441/battery-logger/battery-logger.ino

```

<EssayerExemple
  id="bq27441/battery-logger"
  source="sample"
  confirmation="Renomme le fichier du disque USB de la carte en BATTERY.CSV et y ajoute une ligne toutes les minutes dans la mémoire flash externe, à chaque démarrage du programme. Les lignes déjà écrites restent."
/>

## Essayer

[![Câble USB débranché, la carte ajoute chaque minute une ligne au fichier. Débrancher ensuite la batterie, puis brancher l'USB seul : l'ordinateur lit le fichier et trace la charge qui baisse](/img/diagrams/batterie-journal.svg)](pathname:///img/diagrams/batterie-journal.svg)

1. Batterie et câble USB branchés, téléverser le croquis et ouvrir le moniteur série : il écrit `Journal dans BATTERY.CSV, une ligne par minute.`, puis tout de suite une première ligne, par exemple `Enregistré : 0,3987,82,120,512` : les secondes depuis le démarrage, la tension (mV), la charge (%), le courant moyen (mA) et la capacité restante (mAh).
2. Attendre une minute : une deuxième ligne s'écrit, avec 60 secondes environ. Tant que l'USB est branché, la batterie se recharge et le courant est positif ou nul : cet essai vérifie seulement que le relevé fonctionne.
3. Pour suivre la décharge, débrancher le câble USB et laisser la carte tourner sur sa batterie, par exemple une heure ou deux. Le moniteur série s'arrête avec le câble ; le relevé continue dans le fichier, avec un courant négatif.
4. Pour lire le fichier, débrancher la batterie, puis brancher le câble USB seul : le lecteur **STEAMI** montre **BATTERY.CSV** à jour. L'ouvrir avec un tableur et tracer la charge en fonction des secondes (voir l'encadré plus bas). À la fin, téléverser un autre croquis : sinon chaque démarrage avec la batterie ajoute des lignes.

## Comment ça marche

L'exemple utilise deux composants du [bus I²C interne](/docs/software/arduino/explorer/broches/i2c#le-bus-ic-interne) : la jauge, à l'adresse `0x55`, et le DAPLink, à l'adresse `0x3B`, que pilote le pilote `SteamiDaplinkBridge`. Le pilote du fichier, `SteamiDaplinkFlash`, passe par ce pont (voir [Exemples DAPLINK_FLASH](/docs/software/arduino/reference/exemples/daplink-flash#le-driver-en-bref)). `flash.begin()` vérifie que le DAPLink répond avec son identifiant. `setup()` prépare ensuite le fichier en trois temps :

1. **L'effacement, s'il est demandé.** Avec `ERASE_ON_START` à `false`, la valeur du code, rien n'est effacé. À `true`, `clearFlash()` vide le fichier à chaque démarrage, en gardant son nom ; d'après le commentaire du code, effacer une mémoire pleine prend une vingtaine de secondes. En cas d'échec, l'exemple écrit `Effacement du fichier impossible.` et s'arrête.
2. **Le nom.** `setFilename("BATTERY", "CSV")` nomme le fichier **BATTERY.CSV** à chaque démarrage, même s'il avait déjà un autre nom, sans effacer son contenu. Contrairement à [data_logger](/docs/software/arduino/reference/exemples/daplink-flash#data_logger), qui garde un nom existant, l'exemple renomme donc le fichier : si un autre programme y avait déjà écrit, ses lignes restent en tête du fichier, sous le nouveau nom, et les lignes de batterie les suivent directement, sans ligne d'en-tête (voir le point suivant).
3. **L'en-tête.** `read()` lit un seul octet du fichier. Le fichier se termine au premier octet `0xFF`, celui d'une mémoire effacée : 0 octet lu signifie un fichier vide. Dans ce cas seulement, l'exemple écrit la ligne d'en-tête `seconds,voltage_mv,charge_percent,current_ma,remaining_mah`, les noms des cinq colonnes du fichier CSV.

Ensuite, `loop()` fabrique une ligne avec `snprintf()` : `millis() / 1000` pour les secondes, puis les quatre lectures de la jauge, `voltageMv()`, `stateOfCharge()`, `currentAverage()` et `capacityRemaining()`. `%d` garde le signe du courant. `writeLine()` ajoute la ligne et un retour à la ligne ; comme data_logger, l'exemple compare le nombre d'octets écrits à la longueur de la ligne plus un : s'ils sont égaux, il écrit `Enregistré : …`, sinon `Écriture impossible (flash pleine ?).`. Puis `delay(60000)` attend une minute (`LOG_PERIOD_MS`). Chaque tour prend aussi le temps des lectures et de l'écriture : l'intervalle entre deux lignes est un peu plus long qu'une minute, et la colonne des secondes le montre.

À chaque démarrage (téléversement, bouton Reset, mise sous tension), les nouvelles lignes s'ajoutent à la suite et le compteur de secondes repart de 0, sans nouvel en-tête : dans le fichier, une nouvelle série se reconnaît à ce retour à 0. Une ligne compte environ 25 octets : une journée de relevé prend environ 36 Ko, et les 8 Mo de la mémoire suffisent pour plus de sept mois.

**Avec un ancien firmware DAPLink** : comme pour data_logger, la lecture du fichier demande un firmware DAPLink de mars 2026 ou plus récent. Avec un firmware plus ancien, `read()` renvoie 0 : l'exemple croit le fichier vide et réécrit l'en-tête à chaque démarrage. La page [Interface USB (DAPLink)](/docs/software/preparer/mettre-a-jour-daplink#mise-à-jour-du-firmware) indique comment mettre le firmware à jour.

:::info Le fichier du relevé sur le lecteur STEAMI

**Comment le lire.** Le lecteur **STEAMI** montre le fichier tel qu'il était au démarrage du DAPLink, et la batterie garde le DAPLink alimenté : rebrancher le câble USB ne suffit pas pour voir les nouvelles lignes. À la fin de l'essai, débrancher la batterie, et le câble USB s'il est branché, puis brancher le câble USB seul : le DAPLink redémarre et le lecteur montre **BATTERY.CSV** à jour. L'exemple redémarre lui aussi, mais sans batterie la jauge ne répond pas : il s'arrête sur `BQ27441 absent : vérifier le câblage.` avant de toucher au fichier. Pour reprendre le relevé, rebrancher la batterie, puis appuyer sur le bouton Reset. Le fichier s'ouvre avec un éditeur de texte ou un tableur ; selon les réglages régionaux, le tableur peut demander de préciser que le séparateur des colonnes est la virgule.

**Ce qu'il contient.** Du texte, une mesure par ligne, les cinq valeurs séparées par des virgules :

```text
seconds,voltage_mv,charge_percent,current_ma,remaining_mah
0,3987,82,-48,512
60,3984,82,-47,511
```

La première ligne est l'en-tête, écrite quand le fichier était vide. Chaque ligne suivante donne le nombre de secondes depuis le démarrage du programme, la tension en millivolts, l'état de charge en %, le courant moyen en milliampères (négatif pendant la décharge) et la capacité restante en mAh. Les valeurs de cet extrait sont celles du commentaire de l'exemple. Dans un tableur, la tension ou l'état de charge tracés en fonction des secondes donnent la courbe de décharge de la batterie.

:::

**Voir aussi** : [Batterie](/docs/software/arduino/explorer/batterie).
