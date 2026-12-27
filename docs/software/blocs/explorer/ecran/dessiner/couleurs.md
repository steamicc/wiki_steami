---
title: Les couleurs
sidebar_position: 2
description: "Choisir la couleur d'un dessin ou d'un texte."
---

# Les couleurs

Les blocs **[Écran] …** qui dessinent ont une entrée **couleur** : texte, titre, sous-titre, valeur, jauge, barre, graphique, menu, boussole, horloge, visage, ligne, cercle, rectangle, triangle, arc et pixel. Sans couleur, ils dessinent en blanc.

![Écran rond de 240 pixels d'une V1c : neuf bandes, de haut en bas blanc, gris clair, gris, gris foncé, rouge, vert, bleu, jaune et orange](/img/software/micropython/jumelles/ecran-couleurs-v1c.webp)

L'entrée **couleur** porte un nuancier : un clic dessus choisit la couleur. Le bloc **couleur rouge … vert … bleu …** donne une couleur quelconque, chaque composante de 0 à 255, à brancher dans cette entrée ou à ranger dans une variable.

Sur l'écran de la V1c, la couleur s'affiche telle quelle, ou comme la plus proche de sa palette de 16 couleurs (voir [Les couleurs en MicroPython](../../../../micropython/explorer/ecran/dessiner/couleurs.md)). Sur l'écran en niveaux de gris de la V1a et de la V1b, chaque couleur devient un gris d'après sa luminosité : le jaune donne un gris clair, le bleu un gris foncé. Le même programme tourne ainsi sur les trois releases.

**[Écran] remplir l'écran couleur …** peint tout l'écran de la couleur choisie, et **[Écran] définir le fond en …** choisit un fond blanc ou noir. **[Écran] contrôler le pixel …** allume (blanc) ou éteint (noir) un point, **[Écran] allumer le pixel …** le met dans une couleur.
