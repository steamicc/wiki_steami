---
title: 'Le jeu de la vie'
sidebar_position: 3
description: 'Deux règles simples, des formes imprévues.'
---

# Le jeu de la vie

Une grille de cellules, vivantes ou mortes, imaginée par le mathématicien John Conway. Une cellule vivante survit avec deux ou trois voisines vivantes ; une cellule morte naît avec exactement trois. A sème une nouvelle grille, B met en pause.

![Écran rond de la carte : des groupes de cellules vertes sur une grille noire](/img/software/blocs/ecrans/vie.webp)

<Blocs sample="projets/jeu-de-la-vie" alt="Programme en blocs : au démarrage, affecter à numero 0 et à pause faux, puis semer ; répéter indéfiniment : A sème et remet numero à 0, B change pause en son contraire ; si pause est faux, ajouter 1 à numero et calculer une génération ; définir semer : remplir la liste vivantes de 144 valeurs, 1 trois fois sur dix, sinon 0 ; définir generation : pour chaque case, additionner ses huit voisines, puis ajouter 1 à suivantes et dessiner un carré si la case vit, sinon ajouter 0 ; à la fin, affecter suivantes à vivantes" />

La grille de 12 cases sur 12 tient dans une seule liste. La voisine de droite est à **case + 1**, celle du dessous à **case + 12**. Le **reste de la division par 144** relie la fin de la liste à son début.

Les deux règles tiennent en une condition : les voisines font 3, ou les voisines **et la case elle-même** font 3.

Les nouvelles cellules vont dans une autre liste, `suivantes` : toute la grille change ainsi d'un coup. Le simulateur calcule une génération en trois secondes environ.

**Défi** : faire apparaître un **planeur**, cinq cellules qui se déplacent en diagonale, avec le bouton du haut.

<details>
<summary>Une solution</summary>

Ajouter un **si** pour le bouton haut : affecter à `vivantes` une liste de 144 fois 0, puis pour chaque nombre de la liste 53, 66, 76, 77, 78, mettre cette case à 1. Remettre `numero` à 0.

</details>

**Différence avec MicroPython** : en texte, la grille compte 24 cases sur 24. Voir la page [en MicroPython](/docs/software/micropython/projets/modeles/jeu-de-la-vie).

**Pour comprendre** : [Calculer avec une liste](/docs/software/blocs/apprendre/bases/listes-calculs).
