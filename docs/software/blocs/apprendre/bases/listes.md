---
title: Les listes
sidebar_position: 9
description: 'Parcourir les planètes.'
---

<!-- cspell:ignore planetes -->

# Les listes

Une **liste** garde plusieurs valeurs dans l'ordre. Chacune a un numéro, son **rang**, qui commence à 0 : Mercure a le rang 0, Vénus le rang 1. La croix fait avancer ou reculer le rang.

![Écran rond de la carte : Planètes, puis Terre au centre et 3 sur 8 en bas](/img/software/micropython/bases/listes.webp)

<Blocs sample="bases/listes" alt="Programme en blocs : au démarrage, affecter à planetes la liste de Mercure à Neptune ; rang part de 0 ; répéter indéfiniment : le bouton Droite ajoute 1 à rang et le bouton Gauche retire 1, avec le reste de la division par la longueur de la liste ; affecter à planete l'élément de rang rang, l'afficher au centre avec le titre Planètes et, en sous-titre, rang + 1 sur la longueur de la liste ; attendre 50 millisecondes" altMakecode="Programme en blocs : au démarrage, définir planetes au tableau de Mercure à Neptune ; quand le bouton droite est appuyé, ajouter 1 à rang, et quand le bouton gauche est appuyé, retirer 1, avec le reste de la division par la longueur du tableau ; répéter indéfiniment : définir planete à la valeur de rang rang, l'afficher au centre avec le titre Planètes et, en sous-titre, rang + 1 sur la longueur du tableau ; attendre 50 millisecondes" />

<Vittascience>

**longueur de planetes** donne le nombre d'éléments, 8. Le **reste de la division** par cette longueur ramène à 0 après Neptune, et à la dernière planète quand on recule depuis la première : le parcours tourne en rond.

</Vittascience>

<MakeCode>

Les blocs des listes sont dans **Tableaux**, sous **Avancé**. **longueur du tableau** donne le nombre d'éléments, 8. **reste de … / 8** ramène à 0 après Neptune : le parcours tourne en rond. Pour reculer, le programme ajoute d'abord 8, afin que le nombre ne soit jamais négatif : depuis Mercure, 0 - 1 + 8 donne 7, le rang de Neptune.

**planetes reçoit la valeur de rang** est le bloc qui lit un élément de la liste, celui du rang choisi. `rang` part de 0 : aucun bloc ne le dit, car une variable de nombre vaut 0 au début du programme.

</MakeCode>

Le sous-titre affiche **rang + 1**, car on compte d'habitude à partir de 1.

**Défi** : ajouter une neuvième entrée à la liste, « Pluton ». Que faut-il changer d'autre dans le programme ?

<details>
<summary>Une solution</summary>

Cliquer sur le **+** du bloc <Selon vittascience="liste avec les éléments" makecode="tableau de" />, puis placer un texte « Pluton » dans le nouvel emplacement. Rien d'autre à changer : le programme demande la longueur à la liste au lieu d'écrire 8.

</details>

**La suite** : [Calculer avec une liste](/docs/software/blocs/apprendre/bases/listes-calculs)
