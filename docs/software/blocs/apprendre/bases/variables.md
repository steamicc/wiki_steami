---
title: Les variables
sidebar_position: 1
description: 'Compter des appuis et retenir le résultat.'
---

# Les variables

Un programme retient des valeurs : un score, un état allumé ou éteint, un nom. Une **variable** garde une valeur sous un nom choisi par le programmeur.

Ici, la variable `compte` retient un nombre : A ajoute 1, B retire 1 et MENU remet à zéro.

![Écran rond de la carte : le titre Compteur, le nombre 2 en grand, puis A +1 et B -1](/img/software/micropython/bases/variables.webp)

<Blocs sample="bases/variables" alt="Programme en blocs : compte part de 0 ; répéter indéfiniment : si le bouton A a été appuyé, ajouter 1 à compte ; si le bouton B a été appuyé, affecter à compte la valeur compte moins 1 ; si le bouton Menu a été appuyé, affecter à compte la valeur 0 ; effacer l'écran, afficher le titre Compteur, la valeur compte et le sous-titre A +1 B -1, attendre 50 millisecondes" />

<Vittascience>

**affecter à compte la valeur 0** est dans **Au démarrage** : il n'est exécuté qu'une fois. Placé dans **Répéter indéfiniment**, il remettrait le compteur à zéro à chaque tour.

</Vittascience>

<MakeCode>

Une variable de nombre vaut 0 au début du programme, sans bloc pour le dire. Pour partir d'une autre valeur, placer **définir compte à 10** dans **au démarrage** : il n'est exécuté qu'une fois. Placé dans **répéter indéfiniment**, il remettrait le compteur à 10 à chaque tour.

</MakeCode>

Pour retirer 1, le programme donne à `compte` sa propre valeur moins 1. L'ancienne valeur est lue, le calcul est fait, puis le résultat prend sa place.

<MakeCode>

Le bloc **modifier compte de 1** fait la même chose en plus court : 1 ajoute, -1 retire.

</MakeCode>

**Défi** : empêcher le compteur de passer sous zéro.

<details>
<summary>Une solution</summary>

Le bouton B ne doit agir que si `compte` est encore supérieur à 0. Dans la condition du bouton B, placer un bloc **et**, avec **le bouton B a été appuyé** d'un côté et **compte > 0** de l'autre.

</details>

**La suite** : [Vrai ou faux](/docs/software/blocs/apprendre/bases/booleens)
