---
title: "Enregistrer l'humidité et la température"
sidebar_position: 4
description: 'Une ligne toutes les cinq secondes, à ouvrir dans un tableur.'
---

# Enregistrer l'humidité et la température

![Un personnage note la température et l'humidité dans un grand cahier ; un autre tient un chronomètre](/img/software/explorer/environnement-journal-banniere.webp)

La carte mesure l'air toutes les cinq secondes et garde chaque mesure dans le fichier du disque USB, pour en tracer la courbe plus tard.

<Blocs sample="wsen-hids/data-logger" confirmation="Renomme le fichier du disque USB de la carte en MESURES.CSV et y ajoute une ligne toutes les cinq secondes, à chaque démarrage du programme. Les lignes déjà écrites restent." alt="Programme en blocs : au démarrage, nommer le fichier MESURES extension CSV et, s'il est vide, écrire les titres des colonnes ; tant que le nommage a réussi, écrire une ligne avec les secondes écoulées, l'humidité et la température arrondies, séparées par des points-virgules, puis attendre 5 secondes" />

## Essayer

[![Toutes les 5 secondes, la carte ajoute au fichier une ligne : secondes, humidité, température. Un nouveau lancement continue à la suite, depuis 0. Débrancher puis rebrancher pour lire le fichier sur l'ordinateur](/img/diagrams/environnement-journal.svg)](pathname:///img/diagrams/environnement-journal.svg)

1. Lancer le programme : la console écrit une ligne toutes les 5 secondes, par exemple `0;45.1;23.5` : les secondes, l'humidité en % et la température en °C. La même ligne s'ajoute au fichier `MESURES.CSV`.
2. Souffler de près sur la carte : l'humidité monte dans les lignes suivantes.
3. Relancer le programme, par exemple avec le bouton RESET de la carte : les secondes repartent de 0. Les anciennes lignes restent dans le fichier.
4. Débrancher la carte, et aussi la batterie si elle est branchée, puis rebrancher : le fichier est à jour sur l'ordinateur (voir [Fichier du disque USB](/docs/software/blocs/explorer/fichiers/disque-usb)). L'ouvrir avec un tableur.

## Comment ça marche

Le fichier `MESURES.CSV` commence par exemple ainsi :

```text
secondes;humidite_pct;temperature_C
0;45.1;23.5
5;45.2;23.5
```

Les points-virgules séparent les colonnes dans un tableur réglé en français. À l'ouverture, lui indiquer que le séparateur décimal est le point.

La carte n'a qu'un seul fichier. Le programme le renomme et ajoute ses lignes à la suite de celles qui s'y trouvent déjà.

**Défi** : ajouter la pression à chaque ligne.

<details>
<summary>Une solution</summary>

Ajouter deux morceaux au texte de `ligne` : un point-virgule et la pression arrondie. Compléter aussi la ligne des titres avec « ;pression_hPa ».

</details>
