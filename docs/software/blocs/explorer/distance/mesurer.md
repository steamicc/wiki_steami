---
title: Mesurer la distance
sidebar_position: 1
description: "La distance de l'objet le plus proche, en millimètres ou en centimètres."
---

<!-- cspell:ignore activites projets -->

# Mesurer la distance

Ce programme affiche la distance de l'objet le plus proche sur l'écran et l'écrit dans la console, cinq fois par seconde :

<Blocs sample="distance/mesure" alt="Programme en blocs : répéter indéfiniment effacer l'écran, afficher le titre Distance, afficher la valeur distance en mm, actualiser l'écran, écrire la distance dans la console, attendre 200 millisecondes" />

Avec un objet devant le capteur :

![Écran rond de 240 pixels d'une V1c : Distance en titre, 128 mm au centre](/img/software/blocs/distance-mesure-v1c.webp)

La console écrit la même mesure, qui varie de quelques millimètres d'une ligne à l'autre :

```text
159
160
161
```

Quand aucun objet n'est à portée, la mesure n'est pas valable : le bloc **[VL53L1X] distance** renvoie alors -1.
