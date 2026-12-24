---
title: Essai du simulateur
description: 'Page de travail : trois programmes à lancer dans une carte simulée.'
unlisted: true
---

# Essai du simulateur

Page de travail, absente des menus et de la recherche. Elle sert à essayer le bouton **Simuler** : il lance le programme dans une carte simulée, sans carte et sans quitter la page.

Au premier clic, la page se recharge une fois.

## Lire les boutons

Tenir A allume la LED en rouge, tenir B l'allume en bleu. Elle s'éteint quand le bouton est relâché.

```python file=.external/micropython-steami-sample/examples/inovmicro/i03-boutons/main.py simuler consigne="Garder le doigt sur A (LED rouge) ou sur B (LED bleue), puis relâcher."

```

## Thermomètre

L'écran montre une jauge, la température et un message de confort. Ils suivent le curseur **Température**.

```python file=.external/micropython-steami-sample/examples/inovmicro/i11-thermometre/main.py simuler consigne="Faire glisser Température : la jauge et le message changent."

```

## Dino Steam

Le personnage court vers des cactus, de plus en plus vite. Il faut sauter avant chacun.

```python file=.external/micropython-steami-sample/examples/activites/dino-steam/main.py simuler consigne="MENU pour jouer, puis A (petit saut) ou B (grand saut) avant chaque cactus. Perdu ? MENU pour rejouer."

```
