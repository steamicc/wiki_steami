---
title: Les couleurs
sidebar_position: 2
description: "Choisir la couleur d'un dessin ou d'un texte."
---

# Les couleurs

<ChoixEditeur />

<Vittascience>

Les blocs de l'écran qui dessinent ont une entrée **couleur** : texte, titre, sous-titre, valeur, jauge, barre, graphique, menu, boussole, horloge, visage, ligne, cercle, rectangle, triangle, arc et point. Quand elle est cachée, le bouton **+** du bloc la montre. Sans couleur, chaque bloc garde sa couleur habituelle : blanc pour un texte ou une forme, gris pour un titre, jaune pour un visage.

</Vittascience>

<MakeCode>

Les blocs qui dessinent ont une entrée **couleur**. Elle est toujours visible dans les formes : ligne, cercle, rectangle, triangle, arc et point. Dans les autres (texte, titre, sous-titre, valeur, jauge, barre, graphique, menu, boussole, horloge et visage), le **+** la montre. Sans elle, chaque bloc garde sa couleur habituelle : blanc pour un texte, gris pour un titre, jaune pour un visage.

</MakeCode>

![Écran rond de 240 pixels d'une V1c : neuf bandes, de haut en bas blanc, gris clair, gris, gris foncé, rouge, vert, bleu, jaune et orange](/img/software/micropython/jumelles/ecran-couleurs-v1c.webp)

L'entrée **couleur** porte un nuancier : un clic dessus choisit la couleur. Le bloc **couleur rouge … vert … bleu …** donne une couleur quelconque, chaque composante de 0 à 255, à brancher dans cette entrée ou à ranger dans une variable.

<Vittascience>

Sur l'écran de la V1c, la couleur s'affiche telle quelle, ou comme la plus proche de sa palette de 16 couleurs (voir [Les couleurs en MicroPython](../../../../micropython/explorer/ecran/dessiner/couleurs.md)). Sur l'écran en niveaux de gris de la V1a et de la V1b, chaque couleur devient un gris d'après sa luminosité : le jaune donne un gris clair, le bleu un gris foncé. Le même programme tourne ainsi sur les trois releases.

</Vittascience>

<MakeCode>

Sur l'écran de la V1c, la couleur s'affiche telle quelle. Sur l'écran en niveaux de gris de la V1a et de la V1b, chaque couleur devient un gris d'après sa luminosité : le jaune donne un gris clair, le bleu un gris foncé. Le même programme tourne ainsi sur les trois releases.

</MakeCode>

<Vittascience>

Deux blocs s'appellent **remplir l'écran en …** : l'un peint tout l'écran de la couleur choisie, l'autre propose seulement blanc ou noir. **contrôler le pixel …** allume (blanc) ou éteint (noir) un point, **allumer le point …** le met dans une couleur.

</Vittascience>

<MakeCode>

**remplir l'écran en …** peint tout l'écran de la couleur choisie : le placer avant les dessins, à la place de **effacer l'écran**, pour un fond de couleur. **allumer le point …** met un seul point dans une couleur.

</MakeCode>
