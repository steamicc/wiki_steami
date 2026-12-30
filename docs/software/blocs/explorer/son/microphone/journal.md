---
title: 'Enregistrer le niveau sonore'
sidebar_position: 7
description: 'Le niveau moyen et le plus fort, toutes les dix secondes.'
---

# Enregistrer le niveau sonore

![Deux personnages bavardent à une table ; un troisième dessine des barres sur un rouleau de papier](/img/software/explorer/microphone-journal-banniere.webp)

Quand la classe est-elle la plus bruyante ? Toutes les dix secondes environ, la carte écrit dans le fichier du disque USB le niveau moyen et le plus fort.

<Blocs sample="imp34dt05/sound-logger" confirmation="Renomme le fichier du disque USB de la carte en SONS.CSV et y ajoute une ligne toutes les dix secondes environ, à chaque démarrage du programme. Les lignes déjà écrites restent." alt="Programme en blocs : au démarrage, nommer le fichier SONS extension CSV et, s'il est vide, écrire les titres des colonnes ; tant que le nommage a réussi, répéter 100 fois : affecter à niveau le niveau sonore, l'ajouter à somme, garder le plus grand dans maximum, attendre 100 millisecondes ; ensuite écrire une ligne avec les secondes, la moyenne et le maximum" />

## Essayer

[![Pendant dix secondes, le microphone écoute. Le niveau moyen et le plus fort forment une ligne du fichier, avec les secondes. Débrancher puis rebrancher la carte pour lire le fichier sur l'ordinateur](/img/diagrams/son-journal-blocs.svg)](pathname:///img/diagrams/son-journal-blocs.svg)

1. Lancer le programme et attendre une dizaine de secondes sans bruit : la console écrit une ligne, par exemple `0;47.6;61.5` : les secondes au début de la mesure, le niveau moyen et le plus fort. La même ligne s'ajoute au fichier `SONS.CSV`.
2. Parler, puis taper une fois dans les mains : dans la ligne suivante, le plus fort monte plus que la moyenne.
3. Relancer le programme, par exemple avec le bouton RESET de la carte : les secondes repartent de 0. Les anciennes lignes restent dans le fichier.
4. Débrancher la carte, et aussi la batterie si elle est branchée, puis rebrancher : le fichier est à jour sur l'ordinateur (voir [Fichier du disque USB](/docs/software/blocs/explorer/fichiers/disque-usb)). L'ouvrir avec un tableur.

## Comment ça marche

Le fichier `SONS.CSV` commence par exemple ainsi :

```text
secondes;moyenne_dB;maximum_dB
0;47.6;61.5
12;52.7;70.3
```

Seuls des nombres sont enregistrés, pas le son : personne ne peut réécouter une conversation. Les niveaux sont des estimations, sans étalonnage.

La carte n'a qu'un seul fichier. Le programme le renomme et ajoute ses lignes à la suite de celles qui s'y trouvent déjà.

**Défi** : allumer la LED bleue pendant l'écriture d'une ligne.

<details>
<summary>Une solution</summary>

Placer le bloc qui écrit la ligne entre deux blocs : le premier allume la LED bleue, le second l'éteint.

</details>

**Différence avec MicroPython** : en texte, la moyenne porte sur l'énergie du son, comme dans un sonomètre. Voir la page [en MicroPython](/docs/software/micropython/explorer/son/microphone/journal).
