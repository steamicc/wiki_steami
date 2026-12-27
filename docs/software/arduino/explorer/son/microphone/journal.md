---
title: Enregistrer le niveau sonore
sidebar_position: 7
description: "Le bruit d'une salle, une ligne toutes les 10 secondes dans un fichier."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets Dbfs -->

# Enregistrer le niveau sonore

![Deux personnages bavardent à une table ; un troisième dessine des barres sur un rouleau de papier](/img/software/explorer/microphone-journal-banniere.webp)

Ce croquis mesure le bruit d'une salle et en garde une ligne toutes les 10 secondes. Il **modifie la carte** : il écrit dans la flash externe du DAPLink, le [fichier du disque USB](/docs/software/arduino/explorer/fichiers/disque-usb), et en efface le contenu si le bouton A est tenu enfoncé au démarrage.

**Matériel** : la carte seule.

```cpp file=.external/arduino-steami-sample/examples/imp34dt05/sound-logger/sound-logger.ino

```

<EssayerExemple
  id="imp34dt05/sound-logger"
  source="sample"
  confirmation="Nomme le fichier du disque USB de la carte SOUND.CSV s'il n'a pas encore de nom, y écrit une ligne de titres s'il est vide, puis y ajoute une ligne toutes les 10 secondes dans la mémoire flash externe, à chaque démarrage du programme. Bouton A tenu enfoncé au démarrage : efface d'abord tout le contenu du fichier. Sinon, les lignes déjà écrites restent."
/>

## Essayer

[![Pendant dix secondes, le microphone écoute. Le niveau moyen et le plus fort forment une ligne du fichier, avec les secondes. Débrancher puis rebrancher la carte pour lire le fichier sur l'ordinateur](/img/diagrams/son-journal.svg)](pathname:///img/diagrams/son-journal.svg)

1. Ouvrir le moniteur série : il écrit le nom du fichier, par exemple `Fichier : SOUND.CSV`, puis `Journal du niveau sonore toutes les 10 s.`
2. Attendre 10 secondes sans bruit. La LED RGB s'allume en bleu le temps d'écrire une ligne dans le fichier, et le moniteur série écrit la même ligne, par exemple `10,52.7,58.3,310` : les secondes, le niveau moyen et le niveau le plus fort en dB SPL, et le plus fort échantillon.
3. Parler, puis taper une fois dans les mains : dans la ligne suivante, le niveau le plus fort monte plus que le niveau moyen.
4. Débrancher le câble USB, et aussi la batterie si elle est branchée, puis rebrancher : le disque USB montre les nouvelles lignes. Le bouton **Reset** ne suffit pas. Ouvrir le fichier avec un tableur, qui peut tracer la courbe du niveau.
5. Pour repartir d'un fichier vide, tenir le bouton A enfoncé, appuyer sur **Reset**, et garder le bouton A enfoncé jusqu'au message `Bouton A tenu : effacement du fichier...`. **Tout le contenu du fichier est effacé** : copier d'abord sur l'ordinateur les lignes à garder.

## Comment ça marche

Le programme crée trois pilotes : celui du microphone, le pont vers le DAPLink, `SteamiDaplinkBridge`, sur le [bus I²C interne](/docs/software/arduino/explorer/broches/i2c#le-bus-ic-interne), et le pilote du fichier, `SteamiDaplinkFlash`, qui passe par ce pont (voir [Exemples DAPLINK_FLASH](/docs/software/arduino/reference/exemples/daplink-flash)). Si le DAPLink ne répond pas, il écrit `Pont DAPLink introuvable.` et s'arrête, avant de démarrer le microphone.

`setup()` prépare ensuite le fichier en trois temps :

1. **Le nom.** `getFilename()` demande le nom actuel. Un fichier qui a déjà un nom le garde, même s'il a été donné par un autre programme : les lignes du niveau sonore s'ajoutent alors à son contenu, sous ce nom. Sinon, `setFilename("SOUND", "CSV")` le nomme **SOUND.CSV**. Si le nommage échoue, le programme écrit `Nommage du fichier impossible.` et s'arrête.
2. **L'effacement.** Le programme lit ensuite le bouton A, une seule fois : s'il est enfoncé, `clearFlash()` efface tout le contenu du fichier, et le nom reste. Il faut donc tenir le bouton dès le démarrage, jusqu'au message `Bouton A tenu : effacement du fichier...`. L'effacement prend de moins d'une seconde à une vingtaine de secondes selon la taille du fichier. S'il échoue, le programme écrit `Effacement du fichier impossible.` et s'arrête.
3. **L'en-tête.** `read()` lit le premier octet du fichier. S'il n'y en a aucun, le fichier est vide et reçoit d'abord la ligne de titres `seconds,leq_db_spl,max_db_spl,peak`. Sinon, les nouvelles lignes s'ajoutent à la suite des anciennes, sans nouvel en-tête.

Le programme démarre enfin le microphone avec une fenêtre d'une seconde (`WINDOW_MS`). Dans `loop()`, chaque fenêtre terminée ajoute le carré de sa valeur efficace à une somme, et met à jour la plus forte valeur efficace et le plus fort échantillon de la période. Après 10 fenêtres (`LOG_PERIOD_S`), le programme écrit une ligne, puis repart de zéro pour la période suivante. Chaque ligne donne :

- `seconds` : le temps écoulé depuis le démarrage du programme, en secondes entières, d'après `millis()` ;
- `leq_db_spl` : le **niveau équivalent** de la période, celui que calcule un sonomètre. Le programme fait la moyenne des carrés des valeurs efficaces des fenêtres, l'énergie du son, puis en prend la racine : la moyenne des valeurs en dB serait plus basse, car un bruit fort et bref compte plus en énergie qu'en dB ;
- `max_db_spl` : le niveau de la fenêtre d'une seconde la plus forte de la période ;
- `peak` : le plus fort échantillon de la période, de 0 à 32 768 ; vers 32 767, le signal sature.

Pour convertir ces valeurs efficaces en dB SPL, `toDbSpl()` passe par `rmsToDbfs()`, puis ajoute l'écart entre les dB SPL et les dBFS de la dernière fenêtre : cet écart ne dépend que du volume et du décalage réglé par `setLevelOffset()`. Les niveaux sont des estimations non étalonnées (voir [Le pilote en bref](/docs/software/arduino/reference/exemples/imp34dt05#le-driver-en-bref)) : un pilote créé dans le programme ne reçoit pas la calibration `mi` enregistrée dans la carte (voir [Avec le pilote IMP34DT05](/docs/software/arduino/explorer/son/microphone/pilote)).

Les nombres décimaux sont écrits par `dtostrf()`, puis la ligne est assemblée par `snprintf()` : avec la bibliothèque C utilisée par défaut (Newlib Nano), `snprintf()` n'écrit pas les nombres décimaux. La LED bleue reste allumée pendant `writeLine()`, qui ajoute la ligne à la fin du fichier. D'après le commentaire de l'exemple, l'écriture prend environ 6 ms par octet ; le microphone continue de mesurer pendant ce temps, dans son interruption. Si le nombre d'octets écrits ne vaut pas la longueur de la ligne plus un (le retour à la ligne), le programme écrit `Écriture impossible (flash pleine ?).` au lieu de la ligne.

Le fichier se lit comme celui de [data_logger](/docs/software/arduino/reference/exemples/daplink-flash#data_logger) : le disque USB le montre tel qu'il était au démarrage du DAPLink. Le rebranchement redémarre aussi l'exemple, qui reprend l'enregistrement : le compteur de secondes repart de 0, sans nouvel en-tête. Avec un ancien firmware DAPLink, qui ne sait pas relire le fichier, `read()` ne lit rien et la ligne de titres est réécrite à chaque démarrage (voir [data_logger](/docs/software/arduino/reference/exemples/daplink-flash#data_logger)). La page [Fichier du disque USB](/docs/software/arduino/explorer/fichiers/disque-usb) donne les règles de ce fichier.

**Voir aussi** : [Le niveau sonore](/docs/software/arduino/explorer/son/microphone/niveau).
