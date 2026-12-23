---
title: "Une jauge de distance à l'écran"
sidebar_position: 4
description: "Une jauge ronde qui se remplit quand un objet s'approche."
---

# Une jauge de distance à l'écran

Une jauge ronde montre la proximité d'un objet : presque vide à 1 m, pleine quand il touche le capteur. Elle est verte de loin, jaune sous 60 cm et rouge sous 30 cm.

![Écran rond de la carte : RADAR, une jauge jaune et 450 mm au centre](/img/software/blocs/ecrans/radar.webp)

<Blocs sample="vl53l1x/radar-screen" alt="Programme en blocs : définir dessiner avec distance : effacer l'écran ; si distance < 0 ou distance > 1000 afficher le titre RADAR, la valeur ---- mm et le sous-titre Hors de portée ; sinon afficher la jauge 1000 - distance de 0 à 1000, rouge si distance < 300, jaune si distance < 600, verte autrement, puis le titre et la distance en mm ; actualiser l'écran ; répéter indéfiniment : dessiner la distance du VL53L1X, attendre 50 millisecondes" />

La jauge affiche **1000 − distance** : plus l'objet est proche, plus ce nombre est grand. Elle est dessinée avant le titre et la valeur, qui se placent par-dessus.

Le cas « rien devant » est traité en premier. La distance vaut alors -1, et la jauge n'aurait pas de sens.

**En faire un projet** : [Radar de recul](/docs/software/blocs/projets/instruments/parking-sensor).
