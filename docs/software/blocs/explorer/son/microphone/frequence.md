---
title: La fréquence dominante
sidebar_position: 2
description: "La hauteur d'un son : un sifflement, une note."
---

<!-- cspell:ignore activites projets -->

# La fréquence dominante

Ce programme écrit dans la console, chaque seconde, la fréquence du son le plus fort, en hertz. Siffler ou jouer une note près de la carte pour voir la valeur changer :

<Blocs sample="microphone/frequence" alt="Programme en blocs : répéter indéfiniment, écrire la fréquence du son à partir de 50 dB dans la console, attendre 1 seconde" />

Avec un son pur de 1000 Hz joué par le haut-parleur d'un ordinateur posé à côté, la console écrit :

```text
999.998
1000.07216
1000.2369
```

Quand le son est plus faible que le seuil, ici 50 dB, le bloc renvoie `nan` : il n'y a pas de fréquence à lire.
