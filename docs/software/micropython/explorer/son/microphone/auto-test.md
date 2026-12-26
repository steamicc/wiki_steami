---
title: Auto-test du buzzer
sidebar_position: 8
description: "La carte joue trois sons et vérifie qu'elle les entend."
---

<!-- cspell:ignore activites projets -->

# Auto-test du buzzer

![Un personnage souffle dans une trompette, la main à l'oreille pour s'entendre ; trois coches vertes sur un tableau](/img/software/explorer/microphone-auto-test-banniere.webp)

La carte écoute son propre buzzer. Le programme joue 2000, 3000 et 4000 Hz avec `steami.tone()` et, pour chaque son, mesure la fréquence la plus forte entendue par le microphone, placé à côté du buzzer. Un son réussit quand la fréquence mesurée est à 1 % près de celle jouée (`TOLERANCE`). Les sons restent entre 2000 et 4000 Hz, la plage utile du buzzer, un petit transducteur électromagnétique qui résonne vers 3 kHz. Quand la fréquence mesurée est un multiple de celle jouée, le programme dit quelle harmonique il a entendue.

**Matériel** : une carte, V1a, V1b ou V1c.

![Écran rond de 240 pixels d'une V1c après le test : TEST BUZZER en haut, OK en grands caractères verts, puis 3/3 sons et RESET : refaire en gris](/img/software/micropython/activites/buzzer-self-test-v1c.webp)

Le croquis Arduino passe la tolérance à 2 % : avec le cœur STM32duino, l'horloge du microphone vient de l'oscillateur interne, moins précis que le quartz.

```python file=.external/micropython-steami-sample/examples/activites/buzzer-self-test/main.py

```

**Dossier** : <LienSample id="activites/buzzer-self-test" />.

## Essayer

[![Le buzzer joue 2000 Hz ; le microphone entend 2000 Hz ou presque : OK ; il entend 4000 Hz : ÉCHEC, harmonique x2 ; il entend moins de 50 dB SPL : ÉCHEC, trop faible](/img/diagrams/son-auto-test.svg)](pathname:///img/diagrams/son-auto-test.svg)

1. Faire silence, puis lancer le programme : la console écrit le niveau de fond de la pièce, en dB SPL, une estimation sans étalonnage.
2. Écouter les trois bips, de plus en plus aigus. L'écran montre la fréquence jouée, et la console écrit une ligne par son : la fréquence entendue, le niveau et le verdict.
3. Lire le bilan sur l'écran : OK en vert ou ÉCHEC en rouge, avec le nombre de sons reconnus sur 3.
4. Appuyer sur RESET pour refaire le test, cette fois en faisant du bruit près de la carte : un bruit fort peut fausser une mesure et faire échouer un son.

**En Arduino** : [Auto-test du buzzer](/docs/software/arduino/explorer/son/microphone/auto-test).
