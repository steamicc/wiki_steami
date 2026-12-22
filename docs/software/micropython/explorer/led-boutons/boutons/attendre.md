---
title: Attendre un appui
sidebar_position: 1
description: "Arrêter le programme jusqu'à ce qu'un bouton soit pressé."
---

<!-- cspell:ignore activites projets -->

# Attendre un appui

`wait_for_press()` attend un nouvel appui sur l'un des sept boutons et renvoie son nom. Les appuis faits avant l'appel sont oubliés, et un bouton déjà enfoncé doit d'abord être relâché. Ce programme s'arrête après 10 secondes sans appui, ou sur MENU :

```python file=.external/micropython-steami-sample/examples/io/attendre-un-appui/main.py

```

**Dossier** : <LienSample id="io/attendre-un-appui" />.
