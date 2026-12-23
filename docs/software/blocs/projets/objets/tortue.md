---
title: 'Une tortue qui dessine'
sidebar_position: 5
description: 'Avancer, tourner, recommencer : des figures en quelques blocs.'
---

# Une tortue qui dessine

Une tortue avance et tourne en laissant un trait, comme dans le langage Logo. A passe au dessin suivant : un carré, une étoile, une spirale, une rosace.

![Écran rond de la carte : une rosace de carrés rouges](/img/software/blocs/ecrans/tortue.webp)

<Blocs sample="projets/tortue" alt="Programme en blocs : au démarrage, affecter à x et y la valeur 64, à angle et numero la valeur 0 ; répéter indéfiniment : effacer l'écran, dessiner la figure numero, attendre un appui sur A et passer au numéro suivant ; définir aller avec nouveau_x et nouveau_y ; définir avancer avec longueur et couleur : tracer une ligne depuis x, y dans la direction de angle ; définir tourner avec degres ; définir carre, etoile, spirale et rosace avec ces trois ordres" />

Trois variables décrivent la tortue : `x`, `y` et `angle`. Chaque ordre part de là où le précédent s'est arrêté.

Pour l'étoile, la tortue tourne de 144 degrés, cinq fois : 720 degrés, soit deux tours complets.

**Défi** : dessiner une maison, un carré surmonté d'un toit.

<details>
<summary>Une solution</summary>

Définir une fonction **maison** : aller en 42, 56, puis quatre fois avancer de 44 et tourner de 90. Pour le toit : tourner de −60, avancer de 44, tourner de 120, avancer de 44. Ajouter un cas pour `numero` = 4, et remplacer 4 par 5 dans le reste de la division.

</details>

**Différence avec MicroPython** : en texte, une **classe** `Tortue` range ensemble la position, la direction et les ordres. Voir la page [en MicroPython](/docs/software/micropython/projets/objets/tortue).

**Pour comprendre** : [Dessiner](/docs/software/blocs/explorer/ecran/dessiner).
