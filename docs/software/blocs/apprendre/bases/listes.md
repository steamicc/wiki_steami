---
title: Les listes
sidebar_position: 9
description: 'Parcourir les planètes.'
---

<!-- cspell:ignore planetes -->

# Les listes

Une **liste** garde plusieurs valeurs dans l'ordre. Chacune a un numéro, son **rang**, qui commence à 0 : Mercure a le rang 0, Vénus le rang 1. La croix fait avancer ou reculer le rang.

![Écran rond de la carte : Planètes, puis Terre au centre et 3 sur 8 en bas](/img/software/micropython/bases/listes.webp)

<Blocs sample="bases/listes" alt="Programme en blocs : au démarrage, affecter à planetes la liste de Mercure à Neptune et à rang la valeur 0 ; répéter indéfiniment : le bouton Droite ajoute 1 à rang et le bouton Gauche retire 1, avec le reste de la division par la longueur de la liste ; affecter à planete l'élément de rang rang, l'afficher au centre avec le titre Planètes et, en sous-titre, rang + 1 sur la longueur de la liste ; attendre 50 millisecondes" />

**longueur de planetes** donne le nombre d'éléments, 8. **reste de … ÷ 8** ramène à 0 après Neptune, et à la dernière planète quand on recule depuis la première : le parcours tourne en rond.

Le sous-titre affiche **rang + 1**, car on compte d'habitude à partir de 1.

**Défi** : ajouter une neuvième entrée à la liste, « Pluton ». Que faut-il changer d'autre dans le programme ?

<details>
<summary>Une solution</summary>

Cliquer sur le **+** du bloc **liste avec les éléments**, puis placer un texte « Pluton » dans le nouvel emplacement. Rien d'autre à changer : le programme demande la longueur à la liste au lieu d'écrire 8.

</details>

**La suite** : [Calculer avec une liste](/docs/software/blocs/apprendre/bases/listes-calculs)
