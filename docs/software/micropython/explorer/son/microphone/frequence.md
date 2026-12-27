---
title: La fréquence dominante
sidebar_position: 4
description: "La hauteur d'un son : un sifflement, une note."
---

<!-- cspell:ignore activites projets -->

# La fréquence dominante

![Un gros tuba produit une onde large ; une petite flûte, une onde serrée](/img/software/explorer/microphone-frequence-banniere.webp)

Ce programme écrit dans la console, environ quatre fois par seconde, la fréquence du son le plus fort, par exemple `440 Hz`, ou `son trop faible`.

```python file=.external/micropython-steami-sample/examples/microphone/frequence/main.py

```

**Dossier** : <LienSample id="microphone/frequence" />.

## Essayer

[![Un son grave de 500 Hz fait 5 vagues en 10 millisecondes, un son aigu de 1000 Hz en fait 10 ; un son trop faible, sous 50 dB, n'a pas de fréquence à lire](/img/diagrams/son-frequence.svg)](pathname:///img/diagrams/son-frequence.svg)

1. Lancer le programme sans faire de bruit. Dans une pièce assez calme, la console écrit `son trop faible`. Sinon, le bruit de fond donne des nombres qui sautent.
2. Siffler une note et la tenir : la valeur reste à peu près la même, par exemple `1200 Hz`.
3. Siffler plus aigu, puis plus grave : la valeur monte, puis descend.
4. Avec un générateur de sons sur un téléphone ou un ordinateur, jouer un son de 500 Hz, puis de 1000 Hz : la console écrit environ `500 Hz`, puis `1000 Hz`.
5. Parler : la valeur saute d'une ligne à l'autre.

## Comment ça marche

`frequency()` enregistre 512 nouveaux échantillons, soit 32 ms de son, et renvoie leur fréquence la plus forte, en hertz. L'appel bloque le programme 35 ms environ. Il renvoie `nan` sans microphone, au volume 0, ou quand le niveau de ces échantillons, en dB SPL, décalage compris, reste sous 50 dB SPL : `frequency(40)` abaisse ce seuil. Le calcul se fait sur la pile, comme sous Arduino : il n'emprunte plus de mémoire au programme, sauf s'il est appelé très profond, par exemple dans une fonction récursive, où il emprunte environ 5 Ko le temps de l'appel.

Mesuré sur une V1c, sans étalonnage : des sons purs de 500 Hz à 4 kHz ont été reconnus à 0,3 Hz près. Une voix ou un bruit n'a pas de fréquence unique : la valeur saute alors d'une composante à l'autre.
