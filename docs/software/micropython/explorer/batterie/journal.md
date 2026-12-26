---
title: Un journal de la batterie
sidebar_position: 5
description: 'Une mesure par minute dans un fichier, pour tracer la décharge.'
---

<!-- cspell:ignore activites projets -->

# Un journal de la batterie

![Cinq batteries de moins en moins pleines ; un personnage note chaque niveau](/img/software/explorer/batterie-journal-banniere.webp)

Ce programme note l'état de la batterie chaque minute dans un fichier du disque USB, pour voir combien de temps dure une charge.

**Matériel** : la carte et sa batterie.

Il **modifie la carte** : il nomme le fichier du lecteur **STEAMI** **BATTERY.CSV** et y ajoute des lignes. Rien n'est effacé.

Si l'exemple ne peut pas travailler, il écrit un message et s'arrête : `BQ27441 absent : vérifier le câblage.` sans batterie, avant de toucher au fichier ; `Pont DAPLink introuvable.` si le DAPLink ne répond pas sur le bus I²C ; `Nommage du fichier impossible.` si le nommage du fichier échoue. Si l'ajout d'une ligne échoue, la console écrit `Écriture impossible (flash pleine ?).` à la place de `Enregistré : …`, et l'exemple continue. Si la jauge ne répond plus en cours de route, il écrit `Lecture du BQ27441 impossible.`, saute cette ligne et réessaie une minute plus tard.

```python file=.external/micropython-steami-sample/examples/bq27441/battery-logger/main.py confirm="Renomme le fichier du disque USB de la carte en BATTERY.CSV et y ajoute une ligne toutes les minutes dans la mémoire flash externe. Les lignes déjà écrites restent."

```

**Dossier** : <LienSample id="bq27441/battery-logger" />.

## Essayer

[![Câble USB débranché, la carte ajoute chaque minute une ligne au fichier. Débrancher ensuite la batterie, puis brancher l'USB seul : l'ordinateur lit le fichier et trace la charge qui baisse](/img/diagrams/batterie-journal.svg)](pathname:///img/diagrams/batterie-journal.svg)

1. Batterie et câble USB branchés, lancer le programme : la console écrit `Journal dans BATTERY.CSV, une ligne par minute.`, puis tout de suite une première ligne, par exemple `Enregistré : 0,3987,82,120,512` : les secondes depuis le début du relevé, la tension (mV), la charge (%), le courant moyen (mA) et la capacité restante (mAh).
2. Attendre une minute : une deuxième ligne s'écrit, avec 60 secondes environ. Tant que l'USB est branché, la batterie se recharge et le courant est positif ou nul : cet essai vérifie seulement que le relevé fonctionne.
3. Pour suivre la décharge, enregistrer le programme sur la carte en `main.py`, débrancher le câble USB et laisser la carte tourner sur sa batterie, par exemple une heure ou deux : le courant est alors négatif.
4. Pour lire le fichier, débrancher la batterie, puis brancher le câble USB seul : le lecteur **STEAMI** montre **BATTERY.CSV** à jour. L'ouvrir avec un tableur et tracer la charge en fonction des secondes (voir l'encadré plus bas). À la fin, supprimer `main.py` : sinon chaque démarrage avec la batterie ajoute des lignes.

## Comment ça marche

L'exemple utilise deux composants du bus I²C interne, celui de `Steami.i2c()` : la jauge, à l'adresse `0x55`, et le DAPLink, à l'adresse `0x3B`, que pilote le pilote `DaplinkBridge`. Le pilote du fichier, `DaplinkFlash`, passe par ce pont (voir [Fichier du disque USB](/docs/software/micropython/explorer/fichiers/disque-usb)). Le programme vérifie d'abord que le DAPLink répond avec son identifiant, `device_id()` égal à `DAPLINK_BRIDGE_WHO_AM_I_VAL` (`0x4C`). Il prépare ensuite le fichier en trois temps :

1. **L'effacement, s'il est demandé.** Avec `EFFACER_AU_DEMARRAGE` à `False`, la valeur du code, rien n'est effacé. À `True`, `clear_flash()` vide le fichier à chaque lancement, en gardant son nom ; d'après le commentaire du code, effacer une mémoire pleine prend une vingtaine de secondes. `clear_flash()` n'attend pas la fin de l'effacement : `read_sector(0)` l'attend, et le programme vérifie que le premier octet vaut `0xFF`, celui d'une mémoire effacée. Sinon, il écrit `Effacement du fichier impossible.` et s'arrête.
2. **Le nom.** `set_filename("BATTERY", "CSV")` nomme le fichier **BATTERY.CSV** à chaque lancement, même s'il avait déjà un autre nom, sans effacer son contenu. Si un autre programme y avait déjà écrit, ses lignes restent en tête du fichier, sous le nouveau nom, et les lignes de batterie les suivent directement, sans ligne d'en-tête (voir le point suivant).
3. **L'en-tête.** `read_sector(0)` lit les 256 premiers octets du fichier. Le fichier se termine au premier octet `0xFF` : si le tout premier octet vaut `0xFF`, le fichier est vide. Dans ce cas, ou si la lecture échoue, l'exemple écrit la ligne d'en-tête `seconds,voltage_mv,charge_percent,current_ma,remaining_mah`, les noms des cinq colonnes du fichier CSV.

Ensuite, la boucle fabrique une ligne avec `format()` : les secondes écoulées depuis le début du relevé, `ticks_diff(ticks_ms(), debut_ms) // 1000`, puis les quatre lectures de la jauge, `voltage_mv()`, `state_of_charge()`, `current_average()` et `capacity_remaining()`. `write_line()` ajoute la ligne et un retour à la ligne ; elle lève une erreur `OSError` si le DAPLink signale une erreur d'écriture, et l'exemple écrit alors `Écriture impossible (flash pleine ?).` au lieu de `Enregistré : …`. Puis `sleep_ms(60000)` attend une minute (`PERIODE_MS`). Chaque tour prend aussi le temps des lectures et de l'écriture : l'intervalle entre deux lignes est un peu plus long qu'une minute, et la colonne des secondes le montre.

À chaque lancement (bouton, mise sous tension avec `main.py`), les nouvelles lignes s'ajoutent à la suite et le compteur de secondes repart de 0, sans nouvel en-tête : dans le fichier, une nouvelle série se reconnaît à ce retour à 0. D'après le commentaire du code, une ligne compte environ 25 octets : une journée de relevé prend environ 36 Ko de la mémoire de 8 Mo.

**Avec un ancien firmware DAPLink** : la lecture du fichier demande un firmware DAPLink de mars 2026 ou plus récent (voir [Lire le fichier](/docs/software/micropython/explorer/fichiers/disque-usb#lire-le-fichier)). Avec un firmware plus ancien, le fichier paraît vide au programme : l'exemple réécrit l'en-tête à chaque lancement. La page [Interface USB (DAPLink)](/docs/software/preparer/mettre-a-jour-daplink#mise-à-jour-du-firmware) indique comment mettre le firmware à jour.

:::info Le fichier du relevé sur le lecteur STEAMI

**Comment le lire.** Le lecteur **STEAMI** montre le fichier tel qu'il était au démarrage du DAPLink, et la batterie garde le DAPLink alimenté : rebrancher le câble USB ne suffit pas pour voir les nouvelles lignes. À la fin de l'essai, débrancher la batterie, et le câble USB s'il est branché, puis brancher le câble USB seul : le DAPLink redémarre et le lecteur montre **BATTERY.CSV** à jour. Si l'exemple est enregistré en `main.py`, il redémarre lui aussi, mais sans batterie la jauge ne répond pas : il s'arrête sur `BQ27441 absent : vérifier le câblage.` avant de toucher au fichier. Pour reprendre le relevé, rebrancher la batterie, puis appuyer sur le bouton Reset. Le fichier s'ouvre avec un éditeur de texte ou un tableur ; selon les réglages régionaux, le tableur peut demander de préciser que le séparateur des colonnes est la virgule.

**Ce qu'il contient.** Du texte, une mesure par ligne, les cinq valeurs séparées par des virgules :

```text
seconds,voltage_mv,charge_percent,current_ma,remaining_mah
0,3987,82,-48,512
60,3984,82,-47,511
```

La première ligne est l'en-tête, écrite quand le fichier était vide. Chaque ligne suivante donne le nombre de secondes depuis le début du relevé, la tension en millivolts, l'état de charge en %, le courant moyen en milliampères (négatif pendant la décharge) et la capacité restante en mAh. Les valeurs de cet extrait sont celles du commentaire de l'exemple. Dans un tableur, la tension ou l'état de charge tracés en fonction des secondes donnent la courbe de décharge de la batterie.

:::

Le bouton **Essayer sur la carte** de cet exemple demande une confirmation avant de lancer le programme, parce qu'il modifie le fichier du lecteur **STEAMI** (voir [Programmes qui modifient la carte](/docs/software/micropython/outils/essayer-sur-la-carte#programmes-qui-modifient-la-carte)). Le croquis Arduino équivalent est sur la page [Un journal de la batterie](/docs/software/arduino/explorer/batterie/journal).

**Voir aussi** : [Batterie](/docs/software/micropython/explorer/batterie).
