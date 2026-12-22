---
title: Faire clignoter la LED
sidebar_position: 1
description: 'Un premier programme : allumer, attendre, éteindre, recommencer.'
---

<!-- cspell:ignore Novmicro -->

# Faire clignoter la LED

Le voyant d'un chargeur, le point rouge d'un téléviseur en veille, le clignotant d'une trottinette : ces signaux sont le plus souvent des **LED**. La STeaMi en a une sur sa face avant. Elle est **RVB** : elle sait briller en rouge, en vert et en bleu, séparément ou ensemble.

Faire clignoter une LED est souvent le premier programme écrit sur une carte. Il contient déjà l'essentiel : commander un composant, attendre, recommencer.

**Matériel** : la carte seule, aucun montage. **Durée** : environ 15 minutes.

## Le programme

La LED bleue s'allume une demi-seconde, s'éteint une demi-seconde, et ainsi de suite.

<Blocs sample="inovmicro/i01-led" alt="La variable delai reçoit la valeur 500. Puis, dans une boucle sans fin, la LED bleue s'allume, le programme attend delai millisecondes, la LED s'éteint et le programme attend encore delai millisecondes." />

![La carte STeaMi V1c vue de face, sa LED allumée en bleu](/img/software/fiches/led-bleue.webp)

## Comment ça marche

- **La variable `delai`** garde la durée de chaque état, en millisecondes. Elle ne se règle qu'à un endroit.
- **Répéter tant que vrai** recommence sans fin les blocs qu'il contient, puisque « vrai » ne change jamais.
- **[LED] allumer la LED**, **attendre**, **[LED] éteindre la LED**, **attendre** : la seconde attente est aussi utile que la première. Sans elle, la LED se rallume trop vite pour que l'œil la voie s'éteindre.
- **Essayer** et **dans tous les cas** entourent la boucle : si le programme est arrêté, **[LED] éteindre toutes les LED** évite de laisser la LED allumée.

## À essayer

1. Donner à `delai` la valeur 100, puis 2000.
2. Changer la couleur dans les deux blocs **[LED]** de la boucle.

**Défi** : programmer un feu de circulation, avec le vert et le rouge pendant quelques secondes et l'orange pour la transition. L'orange s'approche en allumant le rouge et le vert ensemble.

## Les trois couleurs à la suite

Ce programme passe du rouge au vert puis au bleu, et écrit la couleur dans la console. Le grand bloc **Répéter indéfiniment** y remplace **répéter tant que vrai** : lui aussi recommence sans fin.

<Blocs sample="io/clignoter-led" alt="Programme en blocs : répéter indéfiniment allumer la LED rouge, écrire Rouge dans la console, attendre 500 millisecondes, éteindre la LED rouge, puis la même chose en vert avec Vert, puis en bleu avec Bleu" />

## Pour comprendre

- [Diode électroluminescente](https://fr.wikipedia.org/wiki/Diode_%C3%A9lectroluminescente) : comment une LED produit de la lumière.
- [Shuji Nakamura](https://fr.wikipedia.org/wiki/Shuji_Nakamura), prix Nobel de physique 2014 : sans sa LED bleue, pas d'ampoule à LED blanche.

_D'après la fiche [Faire clignoter une LED](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i01-led) du Wiki@LAB, qui propose aussi un déroulé pour la classe. Projet I-Novmicro #2, adapté de Let's STEAM, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
