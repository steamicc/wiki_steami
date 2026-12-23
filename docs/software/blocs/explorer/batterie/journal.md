---
title: 'Enregistrer la batterie'
sidebar_position: 3
description: 'Une ligne par minute, pour tracer la durée d’une charge.'
---

# Enregistrer la batterie

Combien de temps la batterie tient-elle ? Chaque minute, la carte ajoute une ligne au fichier du disque USB. L'ouvrir ensuite dans un tableur pour tracer la courbe.

<Blocs sample="bq27441/battery-logger" confirmation="Renomme le fichier du disque USB de la carte en BATTERIE.CSV et y ajoute une ligne chaque minute, à chaque démarrage du programme. Les lignes déjà écrites restent." alt="Programme en blocs : au démarrage, nommer le fichier BATTERIE extension CSV et, s'il est vide, écrire les titres des colonnes ; tant que le nommage a réussi, écrire une ligne avec les secondes écoulées, la tension, la charge et le courant, séparés par des points-virgules, puis attendre 60 secondes" />

Le fichier `BATTERIE.CSV` commence par exemple ainsi :

```text
secondes;tension_V;charge_pct;courant_mA
0;3.98;82;-48
60;3.98;82;-47
```

Le courant est négatif quand la batterie se décharge. Laisser la carte sur sa batterie, câble USB débranché, pendant toute la mesure.

La carte n'a qu'un seul fichier. Le programme le renomme et ajoute ses lignes à la suite de celles qui s'y trouvent déjà. Pour le voir sur l'ordinateur, débrancher la carte, et aussi la batterie si elle est branchée, puis rebrancher : voir [Fichier du disque USB](/docs/software/blocs/explorer/fichiers/disque-usb).

**Défi** : arrêter l'enregistrement sous 20 % de charge.

<details>
<summary>Une solution</summary>

Dans la condition de la boucle **tant que**, ajouter **et** : `pret` **et** charge de la batterie ≥ 20.

</details>
