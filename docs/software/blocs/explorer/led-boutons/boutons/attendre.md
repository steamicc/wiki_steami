---
title: Attendre un appui
sidebar_position: 1
description: "Arrêter le programme jusqu'à ce qu'un bouton soit pressé."
---

<!-- cspell:ignore activites projets -->

# Attendre un appui

Le bloc **attendre un appui pendant … ms et renvoyer le bouton** arrête le programme jusqu'au prochain appui sur l'un des sept boutons, et donne le nom de ce bouton : A, B, MENU, UP, DOWN, LEFT ou RIGHT. Les appuis faits avant ne comptent pas.

Il attend au plus le nombre de millisecondes indiqué, puis donne **nul** (None en MicroPython) si aucun bouton n'a été appuyé. Le bloc **attendre l'appui sur un bouton**, lui, attend sans fin et ne donne rien. Ce programme écrit le nom de chaque bouton appuyé, et s'arrête sur MENU ou après 10 secondes sans appui :

<Blocs sample="io/attendre-un-appui" alt="Programme en blocs : au démarrage, écrire Appuyer sur un bouton (MENU pour finir) dans la console ; répéter indéfiniment, affecter à nom la valeur attendre un appui pendant 10000 ms et renvoyer le bouton, si nom = nul alors écrire Aucun appui depuis 10 s : fin et quitter la boucle, écrire Bouton suivi du nom dans la console, si nom = MENU alors quitter la boucle" />
