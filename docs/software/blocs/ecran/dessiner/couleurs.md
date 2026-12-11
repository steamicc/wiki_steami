---
title: Les couleurs
sidebar_position: 2
---

# Les couleurs

Les blocs de dessin ont une entrée **couleur** : **afficher le texte**, **écrire le texte** (en pixels de l'écran ou à une position nommée), **tracer une ligne**, **tracer un cercle**, **tracer un rectangle**, **dessiner un triangle**, **dessiner la valeur** et **dessiner une jauge**. Sans couleur, ils dessinent en blanc.

Deux blocs donnent une couleur, à brancher dans cette entrée ou à ranger dans une variable :

- **couleur …** : une des couleurs nommées, blanc, gris clair, gris, gris foncé, noir, rouge, vert, bleu ou jaune ;
- **couleur rouge … vert … bleu …** : une couleur quelconque, chaque composante de 0 à 255.

Sur l'écran de la V1c, la couleur s'affiche telle quelle, ou comme la plus proche de sa palette de 16 couleurs (voir [Les couleurs en MicroPython](../../../micropython/ecran/dessiner/couleurs.md)). Sur l'écran en niveaux de gris de la V1a et de la V1b, chaque couleur devient un gris d'après sa luminosité : le jaune donne un gris clair, le bleu un gris foncé. Le même programme tourne ainsi sur les trois releases.

**remplir l'écran** choisit un fond blanc ou noir, et **mettre le pixel** allume (blanc) ou éteint (noir) un point. Pour un fond de couleur, tracer un rectangle plein de la taille de l'écran.
