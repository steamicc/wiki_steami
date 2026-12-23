---
title: 'Enregistrer le champ magnétique'
sidebar_position: 3
description: 'Une ligne par seconde, sur les trois axes.'
---

# Enregistrer le champ magnétique

Le champ magnétique change près d'un aimant, d'un moteur ou d'une poutre en fer. La carte l'enregistre chaque seconde : marcher dans une pièce, puis regarder où il a changé.

<Blocs sample="lis2mdl/field-logger" confirmation="Renomme le fichier du disque USB de la carte en CHAMP.CSV et y ajoute une ligne chaque seconde, à chaque démarrage du programme. Les lignes déjà écrites restent." alt="Programme en blocs : au démarrage, nommer le fichier CHAMP extension CSV et, s'il est vide, écrire les titres des colonnes ; tant que le nommage a réussi, écrire une ligne avec les secondes écoulées, le champ sur les axes x, y et z et son intensité, séparés par des points-virgules, puis attendre 1 seconde" />

Le fichier `CHAMP.CSV` commence par exemple ainsi :

```text
secondes;x_uT;y_uT;z_uT;intensite_uT
0;12.3;-4.5;38.1;40.3
1;12.4;-4.4;38.0;40.2
```

L'**intensité** ne dépend pas de la façon de tenir la carte, à la différence des trois axes. C'est la colonne à tracer en premier.

La carte n'a qu'un seul fichier. Le programme le renomme et ajoute ses lignes à la suite de celles qui s'y trouvent déjà. Pour le voir sur l'ordinateur, débrancher la carte, et aussi la batterie si elle est branchée, puis rebrancher : voir [Fichier du disque USB](/docs/software/blocs/explorer/fichiers/disque-usb).

**Défi** : arrêter l'enregistrement au bout d'une minute.

<details>
<summary>Une solution</summary>

Avant l'attente, ajouter un **si** : si **secondes ≥ 60**, affecter à `pret` la valeur **faux**.

</details>
