---
title: "Enregistrer l'humidité et la température"
sidebar_position: 4
description: 'Une ligne toutes les cinq secondes, à ouvrir dans un tableur.'
---

# Enregistrer l'humidité et la température

La carte mesure l'air toutes les cinq secondes et garde chaque mesure dans le fichier du disque USB, pour en tracer la courbe plus tard.

<Blocs sample="wsen-hids/data-logger" confirmation="Renomme le fichier du disque USB de la carte en MESURES.CSV et y ajoute une ligne toutes les cinq secondes, à chaque démarrage du programme. Les lignes déjà écrites restent." alt="Programme en blocs : au démarrage, nommer le fichier MESURES extension CSV et, s'il est vide, écrire les titres des colonnes ; tant que le nommage a réussi, écrire une ligne avec les secondes écoulées, l'humidité et la température arrondies, séparées par des points-virgules, puis attendre 5 secondes" />

Le fichier `MESURES.CSV` commence par exemple ainsi :

```text
secondes;humidite_pct;temperature_C
0;45.1;23.5
5;45.2;23.5
```

Chaque ligne s'écrit aussi dans la console. Les points-virgules séparent les colonnes dans un tableur réglé en français. À l'ouverture, lui indiquer que le séparateur décimal est le point.

La carte n'a qu'un seul fichier. Le programme le renomme et ajoute ses lignes à la suite de celles qui s'y trouvent déjà. Pour le voir sur l'ordinateur, débrancher la carte, et aussi la batterie si elle est branchée, puis rebrancher : voir [Fichier du disque USB](/docs/software/blocs/explorer/fichiers/disque-usb).

**Défi** : ajouter la pression à chaque ligne.

<details>
<summary>Une solution</summary>

Ajouter deux morceaux au texte de `ligne` : un point-virgule et la pression arrondie. Compléter aussi la ligne des titres avec « ;pression_hPa ».

</details>
