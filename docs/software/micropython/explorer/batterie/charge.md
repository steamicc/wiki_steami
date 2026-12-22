---
title: Lire la charge, la tension et le courant
sidebar_position: 1
description: "Ce qu'il reste et ce que la carte consomme."
---

<!-- cspell:ignore activites projets -->

# Lire la charge, la tension et le courant

Ce programme écrit dans la console, toutes les 2 secondes, la charge, la tension et le courant de la batterie, avec `(en charge)` quand elle se recharge.

```python file=.external/micropython-steami-sample/examples/batterie/niveau/main.py

```

**Dossier** : <LienSample id="batterie/niveau" />.

`percent()` donne la charge en %, `voltage()` la tension en volts et `current()` le courant moyen en mA, positif pendant la charge et négatif pendant la décharge. `is_charging()` vaut `True` quand le courant est positif.

La jauge BQ27441 est alimentée par la batterie : sans batterie (carte alimentée par l'USB seul), elle ne répond pas, `begin()` renvoie `False` et le message `E10` demande de brancher une batterie. Les lectures renvoient alors `0`, `nan`, `0` et `False`. Brancher la batterie, puis relancer le programme.
