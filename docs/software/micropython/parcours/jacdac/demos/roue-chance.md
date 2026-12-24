---
title: Roue de la chance
sidebar_position: 4
description: "Démo Jacdac sur la carte STeaMi en MicroPython : arrêter une lumière qui tourne sur l'anneau de LED au moment où elle passe sur la cible."
---

<!-- cspell:ignore Jacdac jacdac Keycap randrange -->

# Roue de la chance

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac`, qui n'est pas dans le firmware. Le bouton **Essayer sur la carte** l'installe la première fois, en quelques secondes. Avec mpremote ou Thonny, l'[installer](../index.md#installer) d'abord.

:::

Une lumière blanche tourne sur l'anneau de LED, et une LED verte marque la cible. Il faut appuyer sur le bouton carré quand la lumière passe sur la cible : un point, une nouvelle cible, et la roue accélère. Un appui à côté coûte une vie, sur trois. L'écran affiche le score et les vies. À la fin de la partie, un appui en relance une.

<video src="/img/software/jacdac/roue-chance.webm" poster="/img/software/jacdac/roue-chance.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules : une lumière blanche tourne sur l'anneau ; un appui sur la LED verte marque un point, un appui à côté coûte une vie"></video>

## Matériel

- [anneau de LED](../anneau.md) (RGB Ring) ;
- [bouton carré](../boutons.md) (Keycap Button).

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-roue-chance/main.py

```

**Dossier** : <LienSample id="communication/jacdac-roue-chance" />.

## Comment ça marche

- La lumière avance d'une LED par tour de boucle. Le délai entre deux LED commence à 250 ms et perd 15 % à chaque point, sans descendre sous 50 ms.
- `was_pressed()` dit si le bouton a été appuyé pendant que la lumière était sur la LED courante : la bibliothèque garde l'appui en mémoire, même s'il a lieu pendant la pause.
- `random.randrange(8)` tire la nouvelle cible parmi les 8 LED.
- L'écran n'est redessiné qu'après un appui : il ne ralentit pas la roue.

:::tip[Sans Jacdac, il faudrait…]

Câbler un ruban de LED adressables, avec son alimentation et son signal de commande, et un bouton avec sa résistance de tirage. Les deux modules se branchent dans n'importe quel ordre.

:::

## Pour aller plus loin

- Mettre deux cibles en même temps, ou une cible rouge à éviter.
- Garder le meilleur score de la séance et l'afficher en fin de partie.
