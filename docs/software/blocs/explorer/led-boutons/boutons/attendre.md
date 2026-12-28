---
title: Attendre un appui
sidebar_position: 1
description: "Arrêter le programme jusqu'à ce qu'un bouton soit pressé."
---

<!-- cspell:ignore activites projets -->

# Attendre un appui

![Un train attend devant une barrière baissée ; un personnage va appuyer sur le bouton rouge](/img/software/explorer/boutons-attendre-banniere.webp)

<Vittascience>

Le bloc **attendre un appui pendant … ms et renvoyer le bouton** arrête le programme jusqu'au prochain appui sur l'un des sept boutons, et donne le nom de ce bouton : A, B, MENU, UP, DOWN, LEFT ou RIGHT. Les appuis faits avant ne comptent pas.

Il attend au plus le nombre de millisecondes indiqué, puis donne **nul** (None en MicroPython) si aucun bouton n'a été appuyé. Le bloc **attendre l'appui sur un bouton**, lui, attend sans fin et ne donne rien. Ce programme écrit le nom de chaque bouton appuyé, et s'arrête sur MENU ou après 10 secondes sans appui :

</Vittascience>

<MakeCode>

Le bloc **bouton appuyé avant … ms** arrête le programme jusqu'au prochain appui sur l'un des sept boutons, et donne ce bouton. Les appuis faits avant ne comptent pas.

Il attend au plus le nombre de millisecondes indiqué, puis donne **0** si aucun bouton n'a été appuyé. **prochain bouton appuyé**, lui, attend sans fin et donne aussi le bouton ; **attendre l'appui sur un bouton** attend sans fin et ne donne rien.

Pour savoir de quel bouton il s'agit, comparer la réponse avec le bloc **bouton …**. Pour l'écrire, utiliser **nom de …**, qui donne A, B, MENU, UP, DOWN, LEFT ou RIGHT.

Ce programme écrit le nom de chaque bouton appuyé, et s'arrête sur MENU ou après 10 secondes sans appui :

</MakeCode>

<Blocs sample="io/attendre-un-appui" alt="Programme en blocs : au démarrage, écrire Appuyer sur un bouton (MENU pour finir) dans la console ; répéter indéfiniment, ranger dans nom le bouton appuyé en moins de 10000 ms, si aucun ne l'a été écrire Aucun appui depuis 10 s : fin et quitter la boucle, écrire Bouton suivi de nom dans la console, si nom est le bouton MENU quitter la boucle" />

## Essayer

[![Un appui sur l'un des sept boutons : le programme écrit son nom et attend de nouveau. MENU, ou 10 secondes sans appui : il s'arrête](/img/diagrams/commandes-attendre.svg)](pathname:///img/diagrams/commandes-attendre.svg)

<Vittascience>

1. Lancer le programme : la console écrit `Appuyer sur un bouton (MENU pour finir)`, puis plus rien. Le programme attend.
2. Appuyer sur le bouton A, puis sur la flèche du haut : `Bouton A` s'écrit, puis `Bouton UP`.
3. Garder un bouton enfoncé : son nom ne s'écrit qu'une fois. Il faut le relâcher pour qu'il compte de nouveau.
4. Appuyer sur MENU : `Bouton MENU` s'écrit, et le programme s'arrête.
5. Relancer le programme, sans toucher aux boutons : au bout de 10 secondes, `Aucun appui depuis 10 s : fin` s'écrit.

</Vittascience>

<MakeCode>

1. Lancer le programme : la console écrit `Appuyer sur un bouton (MENU pour finir)`, puis plus rien. Le programme attend.
2. Appuyer sur le bouton A, puis sur la flèche du haut : `Bouton A` s'écrit, puis `Bouton UP`.
3. Garder un bouton enfoncé : son nom ne s'écrit qu'une fois. Il faut le relâcher pour qu'il compte de nouveau.
4. Appuyer sur MENU : `Bouton MENU` s'écrit, et le programme s'arrête.
5. Relancer le programme, sans toucher aux boutons : au bout de 10 secondes, `Aucun appui depuis 10 s : fin` s'écrit.

</MakeCode>
