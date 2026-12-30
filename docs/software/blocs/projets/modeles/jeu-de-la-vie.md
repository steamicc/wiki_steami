---
title: 'Le jeu de la vie'
sidebar_position: 3
description: 'Deux règles simples, des formes imprévues.'
---

# Le jeu de la vie

Faire naître des formes surprenantes à partir de deux règles très simples. Ce « jeu » sans joueur a été imaginé par le mathématicien John Conway : une grille de cases vides ou vivantes évolue toute seule.

**Matériel** : la carte seule.

## Essayer

[![Une case vivante survit avec 2 ou 3 voisines vivantes. Une case vide prend vie avec exactement 3 voisines. Une case vivante meurt avec 0 ou 1 voisine, et avec 4 voisines ou plus](/img/diagrams/projet-jeu-de-la-vie.svg)](pathname:///img/diagrams/projet-jeu-de-la-vie.svg)

Chaque case a huit voisines, diagonales comprises. À chaque étape, appelée **génération**, la carte applique à toutes les cases les règles du schéma.

1. Démarrer le programme : trois cases sur dix environ sont vivantes, au hasard.
2. Observer : certaines formes s'éteignent, d'autres restent immobiles, d'autres clignotent.
3. Appuyer sur le **bouton B** pour mettre en pause et regarder une forme de près, puis de nouveau pour continuer.
4. Appuyer sur le **bouton A** pour recommencer avec une nouvelle grille.

## À l'écran

<video src="/img/software/blocs/projets/jeu-de-la-vie-video.webm" poster="/img/software/blocs/projets/jeu-de-la-vie-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : des cellules vertes naissent et disparaissent d'un tour à l'autre ; le bouton A tire une nouvelle grille"></video>

Chaque carré vert est une case vivante. En bas, « Tour 12 » veut dire que douze générations ont été calculées.

## Le programme

<Blocs sample="projets/jeu-de-la-vie" alt="Programme en blocs : au démarrage, affecter à numero 0 et à pause faux, puis semer ; répéter indéfiniment : A sème et remet numero à 0, B change pause en son contraire ; si pause est faux, ajouter 1 à numero et calculer une génération ; définir semer : remplir la liste vivantes de 144 valeurs, 1 trois fois sur dix, sinon 0 ; définir generation : pour chaque case, additionner ses huit voisines, puis ajouter 1 à suivantes et dessiner un carré si la case vit, sinon ajouter 0 ; à la fin, affecter suivantes à vivantes" altMakecode="Programme en blocs : au démarrage, numero vaut 0 et pause vaut faux, puis semer ; quand le bouton A est appuyé, semer et définir numero à 0 ; quand le bouton B est appuyé, changer pause en son contraire ; répéter indéfiniment : si pause est faux, calculer une génération et modifier numero de 1 ; fonction semer : remplir le tableau vivantes de 144 valeurs, 1 trois fois sur dix, sinon 0 ; fonction generation : pour chaque case, additionner ses huit voisines, puis ajouter 1 à suivantes si la case vit, sinon 0, et dessiner un carré pour chaque case vivante ; à la fin, définir vivantes à suivantes" />

## Comprendre le programme

- **Une grille dans une liste** : les 12 lignes de 12 cases se suivent dans une seule liste de 144 valeurs. La voisine de droite est à **case + 1**, celle du dessous à **case + 12**.
- **Une grille sans bord** : le **reste de la division par 144** relie la fin de la liste à son début.
- **Les règles en une condition** : une case vit à la génération suivante si ses voisines font 3, ou si ses voisines **et elle-même** font 3.
- **Tout change d'un coup** : les nouvelles cases vont dans une autre liste, `suivantes`. Changer une case trop tôt fausserait le compte de ses voisines.

<Vittascience>

Le simulateur calcule une génération en trois secondes environ.

</Vittascience>

**Défi** : faire apparaître un **planeur**, cinq cellules qui se déplacent en diagonale, avec le bouton du haut.

<details>
<summary>Une solution</summary>

Ajouter un bloc <Selon vittascience="si le bouton haut a été appuyé" makecode="quand le bouton haut est appuyé" /> : donner à `vivantes` une liste de 144 fois 0, puis pour chaque nombre de la liste 53, 66, 76, 77, 78, mettre cette case à 1. Remettre `numero` à 0.

</details>

**Différence avec MicroPython** : en texte, la grille compte 24 cases sur 24. Voir la page [en MicroPython](/docs/software/micropython/projets/modeles/jeu-de-la-vie).

**Pour comprendre** : [Calculer avec une liste](/docs/software/blocs/apprendre/bases/listes-calculs).
