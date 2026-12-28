---
title: 'Enregistrer la batterie'
sidebar_position: 3
description: 'Une ligne par minute, pour tracer la durée d’une charge.'
---

# Enregistrer la batterie

![Cinq batteries de moins en moins pleines ; un personnage note chaque niveau](/img/software/explorer/batterie-journal-banniere.webp)

Combien de temps la batterie tient-elle ? Chaque minute, la carte ajoute une ligne au fichier du disque USB. L'ouvrir ensuite dans un tableur pour tracer la courbe.

<Blocs sample="bq27441/battery-logger" confirmation="Renomme le fichier du disque USB de la carte en BATTERIE.CSV et y ajoute une ligne chaque minute, à chaque démarrage du programme. Les lignes déjà écrites restent." alt="Programme en blocs : au démarrage, nommer le fichier BATTERIE extension CSV et, s'il est vide, écrire les titres des colonnes ; tant que le nommage a réussi, écrire une ligne avec les secondes écoulées, la tension, la charge et le courant, séparés par des points-virgules, puis attendre 60 secondes" />

## Essayer

[![Câble USB débranché, la carte ajoute chaque minute une ligne au fichier. Débrancher ensuite la batterie, puis brancher l'USB seul : l'ordinateur lit le fichier et trace la charge qui baisse](/img/diagrams/batterie-journal-blocs.svg)](pathname:///img/diagrams/batterie-journal-blocs.svg)

1. Batterie et câble USB branchés, envoyer le programme à la carte : la console écrit tout de suite une ligne, par exemple `0;3.987;82;120` : les secondes, la tension (V), la charge (%) et le courant (mA). La même ligne s'ajoute au fichier `BATTERIE.CSV`.
2. Attendre une minute : une deuxième ligne s'écrit, avec 60 secondes environ. Câble branché, la batterie se recharge : le courant est positif ou nul.
3. Débrancher le câble USB et laisser la carte sur sa batterie, par exemple une heure ou deux : le programme continue, et le courant est négatif.
4. Débrancher la batterie, puis brancher le câble USB seul : le fichier est à jour sur l'ordinateur (voir [Fichier du disque USB](/docs/software/blocs/explorer/fichiers/disque-usb)). L'ouvrir avec un tableur. À la fin, envoyer un autre programme : sinon chaque démarrage ajoute des lignes.

## Comment ça marche

Le fichier `BATTERIE.CSV` commence par exemple ainsi :

```text
secondes;tension_V;charge_pct;courant_mA
0;3.987;82;-48
60;3.986;82;-47
```

Le courant est négatif quand la batterie se décharge : garder le câble USB débranché pendant toute la mesure.

La carte n'a qu'un seul fichier. Le programme le renomme et ajoute ses lignes à la suite de celles qui s'y trouvent déjà.

**Défi** : arrêter l'enregistrement sous 20 % de charge.

<details>
<summary>Une solution</summary>

Dans la condition de la boucle **tant que**, ajouter un bloc **et** : `pret` **et** charge de la batterie ≥ 20.

</details>
