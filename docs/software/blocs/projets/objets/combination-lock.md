---
title: 'Une serrure à combinaison'
sidebar_position: 9
description: 'Un code secret à composer avec la croix.'
---

# Une serrure à combinaison

Fabriquer une serrure qui s'ouvre avec un code secret : cinq directions à faire dans le bon ordre.

**Matériel** : la carte seule.

## Essayer

[![Le code est haut, haut, bas, gauche, droite. Cinq appuis justes ouvrent la serrure. À la première erreur, il faut tout recommencer](/img/diagrams/projet-serrure.svg)](pathname:///img/diagrams/projet-serrure.svg)

1. Faire le code avec la croix : **haut, haut, bas, gauche, droite**.
2. La LED s'allume en vert : la serrure est ouverte.
3. Recommencer en se trompant : dès la première erreur, il faut tout reprendre au début.

## À l'écran

<video src="/img/software/blocs/projets/combination-lock-video.webm" poster="/img/software/blocs/projets/combination-lock-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : une direction fausse remet le code au début ; les cinq bonnes directions affichent OUVERT, et la LED verte s'allume"></video>

Le nombre de directions justes, par exemple « 4 sur 5 ».

## Le programme

<Blocs sample="mcp23009e/combination-lock" alt="Programme en blocs : au démarrage, affecter à secret la liste haut, haut, bas, gauche, droite et à rang la valeur 0, afficher Serrure et Fermée ; définir afficher avec titre et texte ; répéter indéfiniment : affecter à bouton l'appui attendu et à attendu l'élément de rang rang dans secret ; s'ils sont égaux, ajouter 1 à rang, jouer une note et afficher l'avancée, sinon remettre rang à 0, jouer un son grave et afficher FAUX ; si rang = longueur de secret, écrire OUVERT, allumer la LED verte, attendre 2 secondes, l'éteindre et refermer" />

## Comprendre le programme

- **À quoi sert `rang` ?** Il compte les directions justes. C'est aussi la place de la prochaine direction dans la liste, puisque les listes commencent à 0.
- **Comment sait-il que le code est complet ?** Il compare `rang` à la **longueur de la liste**, et non à 5 : un code plus long marche sans rien changer d'autre.
- **Est-ce une vraie serrure ?** Non : le code est écrit en clair dans le programme. Qui peut le lire peut ouvrir.

**Défi** : choisir son propre code, avec six touches.

<details>
<summary>Une solution</summary>

<Vittascience>

Cliquer sur le **+** de **liste avec les éléments** et écrire dans chaque emplacement UP, DOWN, LEFT ou RIGHT. A, B et MENU marchent aussi.

</Vittascience>

<MakeCode>

Cliquer sur le **+** de **tableau de** et placer dans chaque emplacement un bloc **bouton haut**, dont le menu donne les autres directions. A, B et MENU marchent aussi.

</MakeCode>

</details>

**Différence avec MicroPython** : le programme en texte écrit la saisie dans la console. Voir la page [en MicroPython](/docs/software/micropython/projets/objets/combination-lock).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/blocs/explorer/led-boutons/boutons).
