---
title: Attendre un appui
sidebar_position: 1
description: "Arrêter le programme jusqu'à ce qu'un bouton soit pressé."
---

<!-- cspell:ignore activites projets -->

# Attendre un appui

![Un train attend devant une barrière baissée ; un personnage va appuyer sur le bouton rouge](/img/software/explorer/boutons-attendre-banniere.webp)

`wait_for_press()` attend un nouvel appui sur l'un des sept boutons et renvoie son nom. Les appuis faits avant l'appel sont oubliés, et un bouton déjà enfoncé doit d'abord être relâché. Ce programme s'arrête après 10 secondes sans appui, ou sur MENU :

```python file=.external/micropython-steami-sample/examples/io/attendre-un-appui/main.py

```

**Dossier** : <LienSample id="io/attendre-un-appui" />.

## Essayer

[![Un appui sur l'un des sept boutons : le programme écrit son nom et attend de nouveau. MENU, ou 10 secondes sans appui : il s'arrête](/img/diagrams/commandes-attendre.svg)](pathname:///img/diagrams/commandes-attendre.svg)

1. Lancer le programme : la console écrit `Appuyer sur un bouton (MENU pour finir)`, puis plus rien. Le programme attend.
2. Appuyer sur le bouton A, puis sur la flèche du haut : `Bouton A` s'écrit, puis `Bouton UP`.
3. Garder un bouton enfoncé : son nom ne s'écrit qu'une fois. Il faut le relâcher pour qu'il compte de nouveau.
4. Appuyer sur MENU : `Bouton MENU` s'écrit, et le programme s'arrête.
5. Relancer le programme, sans toucher aux boutons : au bout de 10 secondes, `Aucun appui depuis 10 s : fin` s'écrit.
