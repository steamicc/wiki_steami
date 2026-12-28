---
title: Mesurer la distance
sidebar_position: 1
description: "La distance de l'objet le plus proche, en millimètres ou en centimètres."
---

<!-- cspell:ignore activites projets -->

# Mesurer la distance

![Un personnage éclaire un mur avec une lampe ; la lumière fait l'aller-retour pendant qu'un autre tient un mètre ruban](/img/software/explorer/distance-mesurer-banniere.webp)

Ce programme affiche la distance de l'objet le plus proche sur l'écran et l'écrit dans la console, plusieurs fois par seconde :

<Blocs sample="distance/mesure" alt="Programme en blocs : répéter indéfiniment effacer l'écran, afficher le titre Distance, afficher la valeur distance en mm, écrire la distance dans la console, attendre 200 millisecondes" />

## Essayer

[![Carte à plat et main au-dessus du capteur : à 25 cm, 250 mm ; à 10 cm, 100 mm ; rien à portée, -1, pas de mesure](/img/diagrams/distance-mesurer.svg)](pathname:///img/diagrams/distance-mesurer.svg)

1. Poser la carte à plat, écran vers le haut. Le capteur est juste à droite de l'écran. Placer une main à environ 25 cm au-dessus : l'écran affiche environ 250 mm.
2. Descendre la main à environ 10 cm : la valeur baisse, vers 100 mm.
3. Garder la main immobile et regarder la console : les mesures varient de quelques millimètres d'une ligne à l'autre.
4. Retirer la main : le capteur mesure alors l'objet suivant, par exemple le plafond. Si rien n'est à portée, la mesure n'est pas valable : le bloc <Selon vittascience="[VL53L1X] distance" makecode="distance (mm)" /> renvoie -1.

Avec un objet à 128 mm du capteur, l'écran affiche :

![Écran rond de 240 pixels d'une V1c : Distance en titre, 128 mm au centre](/img/software/blocs/distance-mesure-v1c.webp)

Avec un objet à environ 16 cm, la console écrit par exemple :

```text
159
160
161
```
