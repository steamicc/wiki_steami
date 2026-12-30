---
title: 'Naviguer dans un menu'
sidebar_position: 5
description: "Choisir une mesure avec la croix et l'afficher."
---

# Naviguer dans un menu

![Un personnage montre une ligne éclairée sur un grand menu ; un autre note la commande](/img/software/explorer/boutons-menu-banniere.webp)

Haut et bas parcourent un menu de trois mesures, droite affiche celle qui est choisie, gauche revient au menu.

![Écran rond de la carte : MENU, puis Batterie, Pression et Humidité, la ligne Pression en surbrillance](/img/software/blocs/ecrans/menu.webp)

<Blocs sample="mcp23009e/menu-navigation" alt="Programme en blocs : au démarrage, affecter à choix la valeur 0 et dessiner le menu ; définir dessiner_menu avec choix : effacer l'écran, afficher le titre MENU, le menu Batterie, Pression, Humidité avec l'élément choix sélectionné et le sous-titre Droite : voir ; définir dessiner_mesure avec choix : afficher la charge, la pression ou l'humidité, et le sous-titre Gauche : retour ; répéter indéfiniment : attendre un appui et ranger le bouton dans la variable bouton ; haut recule le choix, bas l'avance, droite dessine la mesure, gauche redessine le menu" />

## Essayer

[![Bas et haut passent de Batterie à Pression et inversement, droite ouvre Pression et montre par exemple 1013 hPa, gauche revient au menu](/img/diagrams/commandes-menu-blocs.svg)](pathname:///img/diagrams/commandes-menu-blocs.svg)

1. Lancer le programme : `Batterie` est choisie, et le bas de l'écran rappelle « Droite : voir ».
2. Appuyer sur la flèche du bas : le choix passe à `Pression`.
3. Appuyer deux fois sur la flèche du haut : le choix revient à `Batterie`, puis passe à `Humidité`. Le menu tourne en rond.
4. Appuyer sur la flèche de droite : l'écran affiche l'humidité mesurée, en %. Un nouvel appui sur droite refait la mesure.
5. Appuyer sur la flèche de gauche : le menu revient, sur la même ligne. Haut et bas y reviennent aussi, sur la ligne voisine.

## Comment ça marche

`choix` vaut 0, 1 ou 2. Pour descendre, le programme ajoute 1 ; pour monter, il ajoute **2**. <Selon vittascience="reste de … ÷ 3" makecode="reste de … / 3" /> ramène toujours le résultat entre 0 et 2 : avancer de deux crans sur trois revient à reculer d'un, et le menu tourne en rond.

<Vittascience>

<Selon vittascience="attendre un appui pendant … ms et renvoyer le bouton" makecode="prochain bouton appuyé" /> arrête le programme jusqu'à un appui, puis donne le nom du bouton : UP, DOWN, LEFT ou RIGHT pour la croix.

</Vittascience>

<MakeCode>

**prochain bouton appuyé** arrête le programme jusqu'à un appui, puis donne le bouton. Le programme le compare avec **bouton haut**, **bouton bas**, **bouton droite** et **bouton gauche**.

</MakeCode>

**Différence avec MicroPython** : le programme en texte affiche des valeurs écrites d'avance. Voir la page [en MicroPython](/docs/software/micropython/explorer/led-boutons/boutons/menu).

**En faire un projet** : [Une station météo](/docs/software/blocs/projets/instruments/weather-station).
