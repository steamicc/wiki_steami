---
title: 'Enregistrer le niveau sonore'
sidebar_position: 7
description: 'Le niveau moyen et le plus fort, toutes les dix secondes.'
---

# Enregistrer le niveau sonore

Quand la classe est-elle la plus bruyante ? Toutes les dix secondes environ, la carte écrit dans le fichier du disque USB le niveau moyen et le plus fort.

<Blocs sample="imp34dt05/sound-logger" confirmation="Renomme le fichier du disque USB de la carte en SONS.CSV et y ajoute une ligne toutes les dix secondes environ, à chaque démarrage du programme. Les lignes déjà écrites restent." alt="Programme en blocs : au démarrage, nommer le fichier SONS extension CSV et, s'il est vide, écrire les titres des colonnes ; tant que le nommage a réussi, répéter 100 fois : affecter à niveau le niveau sonore, l'ajouter à somme, garder le plus grand dans maximum, attendre 100 millisecondes ; ensuite écrire une ligne avec les secondes, la moyenne et le maximum" />

Le fichier `SONS.CSV` commence par exemple ainsi :

```text
secondes;moyenne_dB;maximum_dB
0;48.2;61.5
12;52.7;70.3
```

Seuls des nombres sont enregistrés, pas le son : personne ne peut réécouter une conversation. Les niveaux sont des estimations, sans étalonnage.

La carte n'a qu'un seul fichier. Le programme le renomme et ajoute ses lignes à la suite de celles qui s'y trouvent déjà. Pour le voir sur l'ordinateur, débrancher la carte, et aussi la batterie si elle est branchée, puis rebrancher : voir [Fichier du disque USB](/docs/software/blocs/explorer/fichiers/disque-usb).

**Défi** : allumer la LED bleue pendant l'écriture d'une ligne.

<details>
<summary>Une solution</summary>

Placer le bloc qui écrit la ligne entre **allumer la LED bleue** et **éteindre la LED bleue**.

</details>

**Différence avec MicroPython** : en texte, la moyenne porte sur l'énergie du son, comme dans un sonomètre. Voir la page [en MicroPython](/docs/software/micropython/explorer/son/microphone/journal).
