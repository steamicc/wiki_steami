---
title: 'Mesurer une vitesse sans contact'
sidebar_position: 4
description: 'Deux distances et une durée donnent une vitesse.'
---

<!-- cspell:ignore duree -->

# Mesurer une vitesse sans contact

Poser la carte écran vers le haut et approcher la main. La carte chronomètre son passage entre deux lignes invisibles, à 60 cm puis à 20 cm. Si l'écran affiche « Reculer », un objet est déjà devant le capteur : dégager la voie.

![Écran rond de la carte : Vitesse, 0.08 m/s](/img/software/blocs/ecrans/vitesse.webp)

<Blocs sample="projets/vitesse" alt="Programme en blocs : répéter indéfiniment : attendre_libre, dire Approcher, attendre 600, noter l'heure dans debut, attendre 200, affecter à duree les millisecondes écoulées ; si duree < 350, dire Trop vite, sinon affecter à vitesse 400 ÷ duree arrondi avec 2 décimales, l'écrire dans la console et l'afficher en m/s ; attendre 3 secondes ; définir dire avec texte ; définir attendre avec ligne : mesurer la distance, et recommencer tant que distance < 0 ou distance > ligne ; définir attendre_libre : dire Reculer si un objet est à moins de 600, et attendre qu'il parte" />

La vitesse est la distance divisée par la durée. Entre les deux lignes, la main parcourt 400 mm. Des millimètres divisés par des millisecondes donnent directement des mètres par seconde.

Le capteur ne fait que cinq mesures par seconde : la valeur est approchée, surtout au-delà de 0,5 m/s, et un passage en moins de 0,35 seconde est refusé, avec le message « Trop vite ».

La fonction `attendre` sert deux fois, avec deux lignes différentes. Avant chaque mesure, `attendre_libre` attend que plus rien ne soit devant le capteur : sans elle, un objet déjà proche donnerait une vitesse absurde.

**Défi** : afficher la vitesse en km/h.

<details>
<summary>Une solution</summary>

Un mètre par seconde vaut 3,6 km/h. Remplacer **400** par **1440** dans le calcul de `vitesse`, et l'unité « m/s » par « km/h ».

</details>

**Différence avec MicroPython** : le programme en texte garde aussi le record et vérifie que la main ne repart pas. Voir la page [en MicroPython](/docs/software/micropython/projets/instruments/vitesse).

**Pour comprendre** : [Mesurer la distance](/docs/software/blocs/explorer/distance/mesurer).
