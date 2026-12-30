---
title: Faire clignoter la LED
sidebar_position: 1
description: 'Un premier programme : allumer, attendre, éteindre, recommencer.'
---

<!-- cspell:ignore Novmicro DELAI -->

# Faire clignoter la LED

Le voyant d'un chargeur, le point rouge d'un téléviseur en veille, le clignotant d'une trottinette : ces signaux sont le plus souvent des **LED**. La STeaMi en a une sur sa face avant. Elle est **RVB** : elle sait briller en rouge, en vert et en bleu, séparément ou ensemble.

Faire clignoter une LED est souvent le premier programme écrit sur une carte. Il contient déjà l'essentiel : commander un composant, attendre, recommencer.

**Matériel** : la carte seule, aucun montage. **Durée** : environ 15 minutes.

## Le programme

La LED s'allume en rouge, puis en vert, puis en bleu, une demi-seconde chaque fois. Le programme écrit aussi la couleur dans la console, puis il recommence.

<Blocs sample="io/clignoter-led" alt="Programme en blocs : répéter indéfiniment allumer la LED rouge, écrire Rouge dans la console, attendre 500 millisecondes, éteindre la LED rouge, puis la même chose en vert avec Vert, puis en bleu avec Bleu" />

![Le bas de la carte simulée, sa LED allumée en bleu](/img/software/fiches/led-bleue.webp)

## Comment ça marche

Un nouveau projet contient toujours deux grands blocs :

- **Au démarrage** contient ce qui se fait une seule fois. Ici, il est vide ou absent : il n'y a rien à préparer.
- **Répéter indéfiniment** contient ce qui recommence sans fin.

Dans **Répéter indéfiniment**, chaque couleur demande quatre blocs :

<Vittascience>

- **[LED] allumer la LED** allume la couleur choisie dans son menu.
- **écrire dans la console** affiche le nom de la couleur sous les blocs.
- **attendre** laisse le temps de la voir : 500 millisecondes font une demi-seconde.
- **[LED] éteindre la LED** l'éteint, avant de passer à la suivante. Sans ce bloc, les couleurs se mélangeraient.

</Vittascience>

<MakeCode>

- **mettre la LED … à ON** (LED) allume la couleur choisie dans son menu.
- **envoyer le texte** (Données) écrit le nom de la couleur dans la console. Pour la lire, cliquer sur **Afficher données**, sous la carte simulée.
- **pause 500 ms** (Boucles) laisse le temps de voir la couleur : 500 millisecondes font une demi-seconde.
- **mettre la LED … à OFF** l'éteint, avant de passer à la suivante. Sans ce bloc, les couleurs se mélangeraient.

</MakeCode>

## À essayer

1. Mettre 100 dans les trois pauses, puis 2000.
2. Enlever le bloc qui éteint la LED rouge : le rouge reste allumé et se mélange aux deux autres couleurs.

**Défi** : programmer un feu de circulation, avec le vert et le rouge pendant quelques secondes et l'orange pour la transition. L'orange s'approche en allumant le rouge et le vert ensemble.

## Régler la vitesse avec une variable

Pour changer la vitesse, il faut corriger trois nombres. Une **variable** évite cela : c'est une boîte qui porte un nom et garde une valeur. Dans ce deuxième programme, la LED bleue clignote, et la variable `DELAI` garde la durée de chaque attente. Il suffit de la changer à un seul endroit.

<Blocs sample="inovmicro/i01-led" alt="La variable DELAI reçoit la valeur 500. Puis, dans une boucle sans fin, la LED bleue s'allume, le programme attend DELAI millisecondes, la LED s'éteint et le programme attend encore DELAI millisecondes." />

<Vittascience>

Les mots changent un peu, l'idée reste la même :

- **La variable `DELAI`** reçoit 500 au début. Les deux blocs **attendre** la lisent.
- **Répéter tant que vrai** recommence sans fin, comme **Répéter indéfiniment** : « vrai » ne change jamais.
- **Essayer** contient le programme. **Dans tous les cas** contient ce qu'il faut faire à la fin, même si le programme est arrêté au milieu : **[LED] éteindre toutes les LED**. La LED ne reste donc jamais allumée.

</Vittascience>

<MakeCode>

- **La variable `DELAI`** reçoit 500 dans **au démarrage**, avec le bloc **définir DELAI à 500** (Variables). Les deux pauses la lisent.
- **répéter indéfiniment** recommence sans fin, comme dans le premier programme.

</MakeCode>

La seconde attente est aussi utile que la première : sans elle, la LED se rallume trop vite pour que l'œil la voie s'éteindre.

À essayer : donner à `DELAI` la valeur 100, puis 2000, et changer la couleur dans les deux blocs de la LED, dans la boucle.

## Pour comprendre

- [Diode électroluminescente](https://fr.wikipedia.org/wiki/Diode_%C3%A9lectroluminescente) : comment une LED produit de la lumière.
- [Shuji Nakamura](https://fr.wikipedia.org/wiki/Shuji_Nakamura), prix Nobel de physique 2014 : sans sa LED bleue, pas d'ampoule à LED blanche.

**Pour la classe, avec MakeCode** : la fiche [Faire clignoter une LED](https://wiki.labaixbidouille.com/ressources/lets-steam/r1as01-led) du projet Let's STEAM. Elle contient des notes pour l'enseignant, les corrigés et une version à imprimer.

_D'après la fiche [Faire clignoter une LED](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i01-led) du Wiki@LAB, qui propose aussi un déroulé pour la classe. Projet I-Novmicro #2, adapté de Let's STEAM, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._

**La suite** : [Lire les boutons](/docs/software/blocs/apprendre/premiers-programmes/boutons)
