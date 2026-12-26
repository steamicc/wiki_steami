---
title: 'Enregistrer le champ magnétique'
sidebar_position: 3
description: 'Une ligne par seconde, sur les trois axes.'
---

# Enregistrer le champ magnétique

![Un personnage agite un aimant devant un grand chronomètre ; un autre trace la courbe sur un rouleau de papier](/img/software/explorer/boussole-journal-banniere.webp)

Le champ magnétique change près d'un aimant, d'un moteur ou d'une poutre en fer. La carte l'enregistre chaque seconde : marcher dans une pièce, puis regarder où il a changé.

<Blocs sample="lis2mdl/field-logger" confirmation="Renomme le fichier du disque USB de la carte en CHAMP.CSV et y ajoute une ligne chaque seconde, à chaque démarrage du programme. Les lignes déjà écrites restent." alt="Programme en blocs : au démarrage, nommer le fichier CHAMP extension CSV et, s'il est vide, écrire les titres des colonnes ; tant que le nommage a réussi, écrire une ligne avec les secondes écoulées, le champ sur les axes x, y et z et son intensité, séparés par des points-virgules, puis attendre 1 seconde" />

## Essayer

[![Approcher un aimant de la carte, puis l'éloigner ; la carte note une ligne chaque seconde ; dans un tableur, la courbe de l'intensité monte pendant que l'aimant est proche](/img/diagrams/boussole-journal.svg)](pathname:///img/diagrams/boussole-journal.svg)

1. Poser la carte et lancer le programme : la console écrit une ligne chaque seconde, avec les secondes, le champ sur x, y et z, puis l'intensité.
2. Sans bouger la carte, en approcher un aimant pendant quelques secondes, puis l'éloigner : l'intensité, le dernier nombre de la ligne, change nettement, puis revient à sa valeur de départ.
3. Débrancher la carte, et aussi la batterie si elle est branchée, puis rebrancher (voir [Fichier du disque USB](/docs/software/blocs/explorer/fichiers/disque-usb)). Ouvrir `CHAMP.CSV` avec un tableur et tracer l'intensité en fonction des secondes.

## Comment ça marche

Le fichier `CHAMP.CSV` commence par exemple ainsi :

```text
secondes;x_uT;y_uT;z_uT;intensite_uT
0;12.3;-4.5;38.1;40.3
1;12.4;-4.4;38.0;40.2
```

Quand la boussole est calibrée, l'**intensité** ne dépend pas de la façon de tenir la carte, à la différence des trois axes. C'est la colonne à tracer en premier.

La carte n'a qu'un seul fichier. Le programme le renomme et ajoute ses lignes à la suite de celles qui s'y trouvent déjà.

**Défi** : arrêter l'enregistrement au bout d'une minute.

<details>
<summary>Une solution</summary>

Avant l'attente, ajouter un **si** : si **secondes ≥ 60**, affecter à `pret` la valeur **faux**.

</details>
