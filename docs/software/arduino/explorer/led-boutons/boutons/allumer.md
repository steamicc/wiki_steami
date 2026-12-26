---
title: Allumer une LED par bouton
sidebar_position: 7
description: 'Chaque appui sur A, B ou MENU allume ou éteint une couleur de la LED.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

# Allumer une LED par bouton

![Un personnage appuie sur un bouton rouge, un autre sur un vert, et leurs lampes s'allument ; la troisième reste éteinte](/img/software/explorer/boutons-allumer-banniere.webp)

Un appui allume une couleur de la LED, le suivant l'éteint : A pour la rouge, B pour la verte, MENU pour la bleue.

```cpp file=.external/arduino-steami-sample/examples/io/leds-boutons/leds-boutons.ino

```

<EssayerExemple id="io/leds-boutons" source="sample" />

## Essayer

[![Le bouton A commande la LED rouge, B la verte, MENU la bleue : un appui allume, le suivant éteint. A puis B : du jaune](/img/diagrams/commandes-allumer.svg)](pathname:///img/diagrams/commandes-allumer.svg)

1. Appuyer sur le bouton A : la LED s'allume en rouge, et le moniteur série écrit `A_BUTTON pressed`.
2. Appuyer sur le bouton B : la verte s'ajoute à la rouge, et la LED devient jaune.
3. Appuyer sur MENU : les trois couleurs ensemble donnent du blanc.
4. Appuyer sur le bouton A et le garder enfoncé : la rouge s'éteint, une seule fois. Il reste du cyan, le vert et le bleu. Si la rouge se rallume aussitôt, le contact a rebondi (voir plus bas).

## Comment ça marche

Le croquis lit les broches des boutons avec `digitalRead()`, sans la classe `SteamiButtons`. Il garde l'état précédent de chaque bouton et n'agit que quand la lecture passe de `HIGH` à `LOW`, au moment de l'appui : tenir un bouton enfoncé ne change la LED qu'une fois. Il n'a pas d'anti-rebond : un contact qui rebondit peut compter deux fois. Pour l'éviter, utiliser `wasPressed()` (voir [Boutons et D-PAD](/docs/software/arduino/explorer/led-boutons/boutons)).
