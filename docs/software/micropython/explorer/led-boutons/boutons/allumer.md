---
title: Allumer une LED par bouton
sidebar_position: 7
description: 'Chaque appui sur A, B ou MENU allume ou éteint une couleur de la LED.'
---

# Allumer une LED par bouton

Un appui allume une couleur de la LED, le suivant l'éteint : A pour la rouge, B pour la verte, MENU pour la bleue. La console écrit une ligne par appui, par exemple `A_BUTTON pressed`.

```python file=.external/micropython-steami-sample/examples/io/leds-boutons/main.py

```

`was_pressed()` rend vrai une seule fois par appui, même si le bouton reste enfoncé. Un appui qui tombe entre deux tours de boucle n'est pas perdu : A, B et MENU sont suivis par interruption.

**Dossier** : <LienSample id="io/leds-boutons" />.
