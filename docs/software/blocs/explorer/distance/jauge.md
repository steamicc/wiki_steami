---
title: "Une jauge de distance à l'écran"
sidebar_position: 4
description: "Une jauge ronde qui se remplit quand un objet s'approche."
---

# Une jauge de distance à l'écran

![Loin d'un grand anneau, le personnage le voit presque vide ; tout près, l'anneau est presque plein](/img/software/explorer/distance-jauge-banniere.webp)

Une jauge ronde montre la proximité d'un objet : presque vide à 1 m, pleine quand il touche le capteur.

![Écran rond de la carte : RADAR, une jauge jaune et 450 mm au centre](/img/software/blocs/ecrans/radar.webp)

<Blocs sample="vl53l1x/radar-screen" alt="Programme en blocs : définir dessiner avec distance : effacer l'écran ; si distance < 0 ou distance > 1000 afficher le titre RADAR, la valeur ---- mm et le sous-titre Hors de portée ; sinon afficher la jauge 1000 - distance de 0 à 1000, rouge si distance < 300, jaune si distance < 600, verte autrement, puis le titre et la distance en mm ; actualiser l'écran ; répéter indéfiniment : dessiner la distance du VL53L1X, attendre 50 millisecondes" />

## Essayer

[![Quatre écrans : à plus de 1 m, pas de jauge et Hors de portée ; à 80 cm, jauge peu remplie et verte ; à 45 cm, à moitié remplie et jaune ; à 15 cm, presque pleine et rouge](/img/diagrams/distance-jauge-blocs.svg)](pathname:///img/diagrams/distance-jauge-blocs.svg)

1. Poser la carte à plat, écran vers le haut. Le capteur est juste à droite de l'écran. Sans rien à moins de 1 m, l'écran affiche `----` et `Hors de portée`, sans jauge.
2. Placer une main à environ 80 cm au-dessus : la distance s'affiche et la jauge commence à se remplir, en vert.
3. Descendre la main sous 60 cm : la jauge s'allonge et passe au jaune.
4. Descendre sous 30 cm : la jauge passe au rouge.

## Comment ça marche

La jauge affiche **1000 − distance** : plus l'objet est proche, plus ce nombre est grand. Elle est dessinée avant le titre et la valeur, qui se placent par-dessus.

Le cas « rien devant » est traité en premier. La distance vaut alors -1, et la jauge n'aurait pas de sens.

**En faire un projet** : [Radar de recul](/docs/software/blocs/projets/instruments/parking-sensor).
