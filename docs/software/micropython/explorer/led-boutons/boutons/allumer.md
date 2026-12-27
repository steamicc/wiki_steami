---
title: Allumer une LED par bouton
sidebar_position: 7
description: 'Chaque appui sur A, B ou MENU allume ou éteint une couleur de la LED.'
---

# Allumer une LED par bouton

![Un personnage appuie sur un bouton rouge, un autre sur un vert, et leurs lampes s'allument ; la troisième reste éteinte](/img/software/explorer/boutons-allumer-banniere.webp)

Un appui allume une couleur de la LED, le suivant l'éteint : A pour la rouge, B pour la verte, MENU pour la bleue.

```python file=.external/micropython-steami-sample/examples/io/leds-boutons/main.py

```

**Dossier** : <LienSample id="io/leds-boutons" />.

## Essayer

[![Le bouton A commande la LED rouge, B la verte, MENU la bleue : un appui allume, le suivant éteint. A puis B : du jaune](/img/diagrams/commandes-allumer.svg)](pathname:///img/diagrams/commandes-allumer.svg)

1. Appuyer sur le bouton A : la LED s'allume en rouge, et la console écrit `A_BUTTON pressed`.
2. Appuyer sur le bouton B : la verte s'ajoute à la rouge, et la LED devient jaune.
3. Appuyer sur MENU : les trois couleurs ensemble donnent du blanc.
4. Appuyer sur le bouton A et le garder enfoncé : la rouge s'éteint, une seule fois. Il reste du cyan, le vert et le bleu.
5. Arrêter le programme : la LED s'éteint.

## Comment ça marche

`was_pressed()` rend vrai une seule fois par appui, même si le bouton reste enfoncé. Un appui qui tombe entre deux tours de boucle n'est pas perdu : A, B et MENU sont suivis par interruption.
