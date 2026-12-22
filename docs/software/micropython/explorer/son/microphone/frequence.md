---
title: La fréquence dominante
sidebar_position: 2
description: "La hauteur d'un son : un sifflement, une note."
---

<!-- cspell:ignore activites projets -->

# La fréquence dominante

Ce programme écrit dans la console, cinq fois par seconde, la fréquence du son le plus fort, par exemple `440 Hz`, ou `son trop faible`. Siffler ou jouer une note près de la carte pour voir la valeur changer.

```python file=.external/micropython-steami-sample/examples/microphone/frequence/main.py

```

**Dossier** : <LienSample id="microphone/frequence" />.

`frequency()` enregistre 512 nouveaux échantillons, soit 32 ms de son, et renvoie leur fréquence la plus forte, en hertz. L'appel bloque le programme 35 ms environ. Il renvoie `nan` sans microphone, au volume 0, ou quand le niveau de ces échantillons, en dB SPL, décalage compris, reste sous 50 dB SPL : `frequency(40)` abaisse ce seuil. Le calcul se fait sur la pile, comme sous Arduino : il n'emprunte plus de mémoire au programme, sauf s'il est appelé très profond, par exemple dans une fonction récursive, où il emprunte environ 5 Ko le temps de l'appel.

Mesuré sur une V1c, sans étalonnage : des sons purs de 500 Hz à 4 kHz ont été reconnus à 0,3 Hz près. Une voix ou un bruit n'a pas de fréquence unique : la valeur saute alors d'une composante à l'autre.
