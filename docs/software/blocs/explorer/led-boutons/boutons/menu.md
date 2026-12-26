---
title: 'Naviguer dans un menu'
sidebar_position: 5
description: "Choisir une mesure avec la croix et l'afficher."
---

# Naviguer dans un menu

![Un personnage montre une ligne éclairée sur un grand menu ; un autre note la commande](/img/software/explorer/boutons-menu-banniere.webp)

Haut et bas parcourent un menu de trois mesures, droite affiche celle qui est choisie, gauche revient au menu.

![Écran rond de la carte : MENU, puis Batterie, Pression et Humidité, la ligne Pression en surbrillance](/img/software/blocs/ecrans/menu.webp)

<Blocs sample="mcp23009e/menu-navigation" alt="Programme en blocs : au démarrage, affecter à choix la valeur 0 et dessiner le menu ; définir dessiner_menu avec choix : effacer l'écran, afficher le titre MENU, le menu Batterie, Pression, Humidité avec l'élément choix sélectionné et le sous-titre Droite : voir ; définir dessiner_mesure avec choix : afficher la charge, la pression ou l'humidité, et le sous-titre Gauche : retour ; répéter indéfiniment : affecter à bouton l'appui attendu ; UP recule le choix, DOWN l'avance, RIGHT dessine la mesure, LEFT redessine le menu" />

## Essayer

[![Bas et haut passent de Batterie à Pression et inversement, droite ouvre Pression et montre par exemple 1013 hPa, gauche revient au menu](/img/diagrams/commandes-menu-blocs.svg)](pathname:///img/diagrams/commandes-menu-blocs.svg)

1. Lancer le programme : `Batterie` est choisie, et le bas de l'écran rappelle « Droite : voir ».
2. Appuyer sur la flèche du bas : le choix passe à `Pression`.
3. Appuyer deux fois sur la flèche du haut : le choix revient à `Batterie`, puis passe à `Humidité`. Le menu tourne en rond.
4. Appuyer sur la flèche de droite : l'écran affiche l'humidité mesurée, en %. Appuyer encore sur droite la mesure de nouveau.
5. Appuyer sur la flèche de gauche : le menu revient, sur la même ligne. Haut et bas y reviennent aussi, sur la ligne voisine.

## Comment ça marche

`choix` vaut 0, 1 ou 2. Pour descendre, le programme ajoute 1 ; pour monter, il ajoute **2**. **reste de … ÷ 3** ramène toujours le résultat entre 0 et 2 : avancer de deux crans sur trois revient à reculer d'un, et le menu tourne en rond.

**attendre un appui et renvoyer le bouton** arrête le programme jusqu'à un appui, puis donne le nom du bouton : UP, DOWN, LEFT ou RIGHT pour la croix.

**Différence avec MicroPython** : le programme en texte affiche des valeurs écrites d'avance. Voir la page [en MicroPython](/docs/software/micropython/explorer/led-boutons/boutons/menu).

**En faire un projet** : [Une station météo](/docs/software/blocs/projets/instruments/weather-station).
