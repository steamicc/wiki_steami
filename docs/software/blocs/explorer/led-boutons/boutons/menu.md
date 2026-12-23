---
title: 'Naviguer dans un menu'
sidebar_position: 5
description: "Choisir une mesure avec la croix et l'afficher."
---

# Naviguer dans un menu

Haut et bas parcourent un menu de trois mesures, droite affiche celle qui est choisie, gauche revient au menu.

![Écran rond de la carte : MENU, puis Batterie, Pression et Humidité, la ligne Pression en surbrillance](/img/software/blocs/ecrans/menu.webp)

<Blocs sample="mcp23009e/menu-navigation" alt="Programme en blocs : au démarrage, affecter à choix la valeur 0 et dessiner le menu ; définir dessiner_menu avec choix : effacer l'écran, afficher le titre MENU, le menu Batterie, Pression, Humidité avec l'élément choix sélectionné et le sous-titre Droite : voir ; définir dessiner_mesure avec choix : afficher la charge, la pression ou l'humidité, et le sous-titre Gauche : retour ; répéter indéfiniment : affecter à bouton l'appui attendu ; UP recule le choix, DOWN l'avance, RIGHT dessine la mesure, LEFT redessine le menu" />

`choix` vaut 0, 1 ou 2. Pour descendre, le programme ajoute 1 ; pour monter, il ajoute **2**. **reste de … ÷ 3** ramène toujours le résultat entre 0 et 2 : avancer de deux crans sur trois revient à reculer d'un, et le menu tourne en rond.

**attendre un appui et renvoyer le bouton** arrête le programme jusqu'à un appui, puis donne le nom du bouton : UP, DOWN, LEFT ou RIGHT pour la croix.

**Différence avec MicroPython** : le programme en texte affiche des valeurs écrites d'avance. Voir la page [en MicroPython](/docs/software/micropython/explorer/led-boutons/boutons/menu).

**En faire un projet** : [Une station météo](/docs/software/blocs/projets/instruments/weather-station).
