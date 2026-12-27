---
title: Enregistrer le niveau sonore
sidebar_position: 7
description: "Le bruit d'une salle, une ligne toutes les 10 secondes dans un fichier."
---

<!-- cspell:ignore activites projets dbfs -->

# Enregistrer le niveau sonore

![Deux personnages bavardent à une table ; un troisième dessine des barres sur un rouleau de papier](/img/software/explorer/microphone-journal-banniere.webp)

Ce programme mesure le bruit d'une salle et en garde une ligne toutes les 10 secondes. Il **modifie la carte** : il écrit dans la flash externe du DAPLink, le [fichier du disque USB](/docs/software/micropython/explorer/fichiers/disque-usb), et en efface le contenu si le bouton A est tenu enfoncé au démarrage. Le bouton **Essayer sur la carte** demande d'abord une confirmation.

**Matériel** : la carte seule.

```python file=.external/micropython-steami-sample/examples/imp34dt05/sound-logger/main.py confirm="Écrit dans le fichier du disque USB de la carte (flash externe du DAPLink) : le nomme SOUND.CSV s'il n'a pas encore de nom, puis y ajoute une ligne toutes les 10 secondes. Bouton A tenu enfoncé au démarrage : efface d'abord tout le contenu du fichier."

```

**Dossier** : <LienSample id="imp34dt05/sound-logger" />.

## Essayer

[![Pendant dix secondes, le microphone écoute. Le niveau moyen et le plus fort forment une ligne du fichier, avec les secondes. Débrancher puis rebrancher la carte pour lire le fichier sur l'ordinateur](/img/diagrams/son-journal.svg)](pathname:///img/diagrams/son-journal.svg)

1. Lancer le programme : la console écrit le nom du fichier, par exemple `Fichier : SOUND.CSV`, puis `Journal du niveau sonore toutes les 10 s.`
2. Attendre 10 secondes sans bruit. La LED bleue s'allume le temps d'écrire une ligne dans le fichier, et la console écrit la même ligne, par exemple `10,52.7,58.3,310` : les secondes, le niveau moyen, le niveau le plus fort et le plus fort échantillon.
3. Parler, puis taper une fois dans les mains : dans la ligne suivante, le niveau le plus fort monte plus que le niveau moyen.
4. Arrêter le programme, puis débrancher le câble USB, et aussi la batterie si elle est branchée, et rebrancher : le fichier apparaît sur le disque USB de la carte. Un tableur l'ouvre comme un fichier CSV et peut tracer la courbe du niveau.
5. Pour repartir d'un fichier vide, tenir le bouton A enfoncé pendant le lancement, jusqu'au message `Bouton A tenu : effacement du fichier...`. **Tout le contenu du fichier est effacé** : copier d'abord sur l'ordinateur les lignes à garder.

## Comment ça marche

Le programme vérifie d'abord que le pont I²C du DAPLink répond, sur le [bus I²C interne](/docs/software/micropython/explorer/broches/i2c#bus-interne-i2c1) ; sinon, il écrit `Pont DAPLink introuvable.` et s'arrête. La puce DAPLink ne garde qu'un fichier, partagé avec les autres exemples qui enregistrent des mesures :

- un fichier qui n'a jamais été nommé n'a pas de nom lisible, et `get_filename()` lève alors une erreur : le programme le nomme `SOUND.CSV` avec `set_filename()`. Un fichier qui a déjà un nom le garde, même s'il a été donné par un autre exemple : les lignes du niveau sonore s'ajoutent alors à son contenu ;
- bouton A enfoncé au démarrage, `clear_flash()` efface tout le contenu du fichier ; le nom reste ;
- un fichier vide, dont le premier octet vaut `0xFF`, reçoit d'abord la ligne d'en-tête `seconds,leq_db_spl,max_db_spl,peak`. Sinon, les nouvelles lignes s'ajoutent à la suite des anciennes.

Le programme démarre ensuite le microphone avec une fenêtre d'une seconde, et accumule 10 fenêtres (`PERIODE_JOURNAL_S`) avant d'écrire une ligne. Chaque ligne donne :

- `seconds` : le temps écoulé depuis le lancement du programme, en secondes ;
- `leq_db_spl` : le **niveau équivalent** de la période, celui que calcule un sonomètre. Le programme fait la moyenne des carrés des valeurs efficaces des fenêtres, l'énergie du son, puis en prend la racine : la moyenne des valeurs en dB serait plus basse, car un bruit fort et bref compte plus en énergie qu'en dB ;
- `max_db_spl` : le niveau de la fenêtre d'une seconde la plus forte de la période ;
- `peak` : le plus fort échantillon de la période, de 0 à 32 768 ; vers 32 767, le signal sature.

Pour convertir ces valeurs efficaces en dB SPL, `en_db_spl()` passe par `rms_to_dbfs()`, puis ajoute l'écart entre les dB SPL et les dBFS de la dernière fenêtre : cet écart ne dépend que du volume et du décalage du pilote. Les niveaux sont des estimations non étalonnées (voir [Le pilote en bref](/docs/software/micropython/reference/exemples/imp34dt05#le-driver-en-bref)).

`write_line()` ajoute la ligne à la fin du fichier ; d'après le commentaire de l'exemple, l'écriture prend environ 6 ms par octet, pendant lesquelles le microphone continue de mesurer. Si l'écriture échoue, par exemple parce que la flash est pleine, la console écrit `Écriture impossible (flash pleine ?).` Le programme ne s'arrête pas de lui-même : après **Arrêter**, les lignes déjà écrites restent dans le fichier, et la période en cours, pas encore écrite, est perdue.

**Voir aussi** : [Le niveau sonore](/docs/software/micropython/explorer/son/microphone/niveau).
