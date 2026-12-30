---
title: 'Un badge animé'
sidebar_position: 1
description: 'Son nom, entouré de points qui tournent.'
---

# Un badge animé

Porter son nom sur soi, avec des points de couleur qui tournent autour.

**Matériel** : la carte, alimentée par sa batterie.

## Essayer

[![Douze points forment un cercle, numérotés de 0 à 11. À chaque image, trois sont allumés : 0, 4 et 8, puis 1, 5 et 9, puis 2, 6 et 10. Les points semblent tourner](/img/diagrams/projet-badge.svg)](pathname:///img/diagrams/projet-badge.svg)

1. Dans le programme, remplacer « Camille » par son prénom, huit lettres au plus.
2. Envoyer le programme à la carte : le nom s'affiche.
3. Appuyer sur le **bouton A** pour changer de couleur, et sur le **bouton B** pour ajouter ou retirer un visage.
4. Poser la carte écran vers le bas : le dessin s'efface. Il revient quand on la retourne.

## À l'écran

<video src="/img/software/blocs/projets/badge-video.webm" poster="/img/software/blocs/projets/badge-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : des points tournent autour du nom ; le bouton A change la couleur, le bouton B montre un visage, et l'écran s'éteint quand la carte est retournée"></video>

Le nom au centre et douze points tout autour, dont trois en couleur.

## Le programme

<Blocs sample="projets/badge" alt="Programme en blocs : au démarrage, affecter à nom Camille et à couleurs une liste de quatre couleurs, calculer avec cosinus et sinus la place de douze points ; répéter indéfiniment : A passe à la couleur suivante, B change visage en son contraire ; si l'écran est vers le bas, effacer l'écran, sinon dessiner et ajouter 1 à image ; attendre 120 millisecondes ; définir dessiner avec couleur, visage et image : le nom, seul ou avec un visage, puis les douze points, dont un sur quatre en couleur" altMakecode="Programme en blocs : au démarrage, définir nom à Camille et couleurs à un tableau de quatre couleurs, calculer avec cosinus et sinus la place de douze points ; quand le bouton A est appuyé, passer à la couleur suivante ; quand le bouton B est appuyé, changer visage en son contraire ; répéter indéfiniment : si l'écran est vers le bas, effacer l'écran, sinon dessiner et modifier image de 1 ; attendre 120 millisecondes ; fonction dessiner avec couleur, visage et image : le nom, seul ou avec un visage, puis les douze points, dont un sur quatre en couleur" />

## Comprendre le programme

- **Les points tournent-ils vraiment ?** Non, aucun ne bouge. Le programme en allume trois, puis leurs trois voisins : l'œil croit voir un mouvement, comme avec une guirlande.
- **Comment choisir les trois points ?** Chacun a un numéro `i`, de 0 à 11. Il est allumé si **i − image** est divisible par 4. `image` augmente de 1 à chaque dessin : le motif avance d'un cran.
- **Pourquoi calculer les places une seule fois ?** Elles ne changent pas. Le programme les calcule au démarrage et les garde dans les listes `places_x` et `places_y`.

**Défi** : ajouter sa classe ou son métier sous le nom.

<details>
<summary>Une solution</summary>

Dans **dessiner**, sous le bloc qui écrit le nom en grand, ajouter <Selon vittascience="[Écran] afficher le sous-titre" makecode="afficher le sous-titre" /> avec le texte « 4e B ».

</details>

**Différence avec MicroPython** : le programme en texte propose cinq couleurs. Voir la page [en MicroPython](/docs/software/micropython/projets/objets/badge).

**Pour comprendre** : [Orientation](/docs/software/blocs/explorer/mouvement/orientation).
